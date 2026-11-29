/**
 * Ember Clash v2 — make.fun entrypoint.
 *
 * Validates the game deliverable (index.html), stages it byte-for-byte
 * into $MAKEFUN_OUTPUT_DIR (default /output), and proves the staged copy
 * is identical to the source by length, SHA-256 and full byte comparison.
 * Node 22, standard library only, no network.
 */
import { createHash } from "node:crypto";
import { promises as fs } from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 2 * 1024 * 1024; // sanity cap for a single-file game

function sha256(buf: Buffer): string {
  return createHash("sha256").update(buf).digest("hex");
}

function fail(message: string): never {
  console.error(`ember-clash: ${message}`);
  process.exit(1);
}

async function main(): Promise<void> {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const sourcePath = path.join(here, "index.html");

  let game: Buffer;
  try {
    game = await fs.readFile(sourcePath);
  } catch {
    fail(`game file not found: ${sourcePath}`);
  }

  if (game.length === 0) fail("index.html is empty");
  if (game.length > MAX_BYTES) {
    fail(`index.html is ${game.length} bytes, over the ${MAX_BYTES}-byte cap`);
  }

  const html = game.toString("utf8");
  const requiredMarkers: Array<[string, string]> = [
    ["<!DOCTYPE html>", "doctype declaration"],
    ["EMBER CLASH", "game title"],
    ['<canvas id="game"', "game canvas element"],
    ["AudioContext", "synthesized audio engine"],
    ["requestAnimationFrame", "render loop"],
    ["</html>", "closing html tag"],
    // roster completeness: all four fighters and both arenas must ship
    ["KAEL", "fighter Kael"],
    ["RUNA", "fighter Runa"],
    ["BORG", "fighter Borg"],
    ["SABLE", "fighter Sable"],
    ["EMBER FORGE", "Ember Forge stage"],
    ["MOONLIT DOJO", "Moonlit Dojo stage"],
    ["DIFFS", "AI difficulty table"],
  ];
  for (const [marker, label] of requiredMarkers) {
    if (!html.includes(marker)) fail(`index.html is missing its ${label} (${marker})`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  await fs.mkdir(outDir, { recursive: true });
  const outPath = path.join(outDir, "index.html");
  await fs.writeFile(outPath, game);

  const staged = await fs.readFile(outPath);
  if (staged.length !== game.length) {
    fail(`staged copy length ${staged.length} != source length ${game.length}`);
  }
  const sourceHash = sha256(game);
  const stagedHash = sha256(staged);
  if (stagedHash !== sourceHash) fail("staged copy SHA-256 does not match the source");
  if (!staged.equals(game)) fail("staged copy is not byte-for-byte identical to the source");

  console.log(`OK index.html ${game.length} bytes sha256 ${sourceHash}`);
}

main().catch((err: unknown) => {
  console.error(`ember-clash: unexpected failure: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
});
