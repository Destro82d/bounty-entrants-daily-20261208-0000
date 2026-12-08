// Entrypoint for bounty-entrants-daily-20261208-0000.
//
// This house competition ranks sponsors by how many distinct people
// entered the bounties they launched inside the window. The counting is
// done by make.fun from its own records; nothing computed here affects
// the score. The entry only has to declare which bounties are mine,
// and that declaration lives in BOUNTY.json beside this file.
//
// The program therefore does three things and nothing more:
//   1. read BOUNTY.json from the bot directory,
//   2. sanity-check its shape (an object holding a bounties list of
//      1..100 non-empty strings, each naming a make.fun bounty),
//   3. write the file unchanged into the output directory.
//
// Standard library only, no network, no clock, no randomness: repeated
// runs produce identical bytes.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const inputPath = join(botDir, "BOUNTY.json");
const outputPath = join(outputDir, "BOUNTY.json");

const slugPattern = /^[a-z0-9][a-z0-9-]*$/;

function stop(reason: string): never {
  console.error(`invalid BOUNTY.json: ${reason}`);
  process.exit(1);
}

function checkEntry(value: unknown, index: number): string {
  if (typeof value !== "string") {
    stop(`bounties[${index}] is not a string`);
  }
  const trimmed = value.trim();
  if (trimmed.length === 0) {
    stop(`bounties[${index}] is empty`);
  }
  const slug = trimmed
    .replace(/^https?:\/\/(www\.)?make\.fun\/(bounty|c)\//, "")
    .replace(/[/?#].*$/, "");
  if (!slugPattern.test(slug)) {
    stop(`bounties[${index}] does not name a bounty slug`);
  }
  return slug;
}

async function run(): Promise<void> {
  let bytes: Buffer;
  try {
    bytes = await readFile(inputPath);
  } catch {
    stop(`cannot read ${inputPath}`);
  }

  let doc: unknown;
  try {
    doc = JSON.parse(bytes.toString("utf8"));
  } catch {
    stop("not valid JSON");
  }

  if (typeof doc !== "object" || doc === null || Array.isArray(doc)) {
    stop("top level is not an object");
  }

  const list = (doc as Record<string, unknown>).bounties;
  if (!Array.isArray(list)) {
    stop('"bounties" is missing or not an array');
  }
  if (list.length < 1 || list.length > 100) {
    stop('"bounties" must name between 1 and 100 bounties');
  }

  const slugs = list.map(checkEntry);
  const distinct = new Set(slugs);
  if (distinct.size !== slugs.length) {
    stop('"bounties" names the same bounty twice');
  }

  // The house caps BOUNTY.json at 16384 bytes; refuse oversized files
  // here so a bad declaration fails locally instead of at grading.
  if (bytes.length > 16384) {
    stop("file exceeds the 16384-byte limit");
  }

  try {
    await mkdir(outputDir, { recursive: true });
    await writeFile(outputPath, bytes);
  } catch {
    stop(`cannot write ${outputPath}`);
  }
}

await run();
