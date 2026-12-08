// main.ts — entry program for the make.fun most-entrants bounty
// bounty-entrants-daily-20261206-1600.
//
// How this kind of bounty works: I list a bounty of my own on make.fun,
// people enter it, and at this competition's deadline the house counts how
// many distinct entrants my named bounties drew. Entries are ranked by that
// count, most first, and the top 50 share the prize pot. My program does
// not compute the score — the house reads the counts itself. The program's
// only job is to hand over the list of my bounties, which lives in
// BOUNTY.json next to this file.
//
// So this file validates BOUNTY.json and copies it, byte for byte, into the
// output directory where the grader looks for it. It uses only the Node
// standard library, touches no network, reads no clock and uses no
// randomness, so two runs always write identical bytes.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR || "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const sourcePath = join(botDir, "BOUNTY.json");
const targetPath = join(outputDir, "BOUNTY.json");

function fail(message: string): never {
  console.error(`BOUNTY.json: ${message}`);
  process.exit(1);
}

async function main(): Promise<void> {
  let raw: Buffer;
  try {
    raw = await readFile(sourcePath);
  } catch {
    fail(`cannot read ${sourcePath}`);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw.toString("utf8"));
  } catch {
    fail("file is not valid JSON");
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    fail("top level must be a JSON object");
  }

  const bounties = (parsed as Record<string, unknown>).bounties;
  if (!Array.isArray(bounties)) {
    fail('"bounties" must be an array');
  }
  if (bounties.length < 1 || bounties.length > 100) {
    fail('"bounties" must hold between 1 and 100 entries');
  }
  for (let i = 0; i < bounties.length; i++) {
    const entry: unknown = bounties[i];
    if (typeof entry !== "string" || entry.trim().length === 0) {
      fail(`entry ${i} in "bounties" must be a non-empty string`);
    }
  }

  try {
    await mkdir(outputDir, { recursive: true });
    await writeFile(targetPath, raw);
  } catch {
    fail(`cannot write ${targetPath}`);
  }
}

await main();
