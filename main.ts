// One sentence that makes a stranger smile.
// Writes exactly one warm, witty sentence to /output/entry.txt.
// No dependencies, no network, no secrets — Node 22+ (type stripping).

import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one sentence, warm and a little bit clever.
// A compliment disguised as an observation — specific enough to feel
// personal, playful enough to land on a stranger without being creepy.
const LINE =
  "You have the exact energy of someone who waves back at dogs, and honestly, that's the highest compliment I know how to give.";

const MAX_CHARS = 280;

function fail(message: string): never {
  throw new Error(`entry invalid: ${message}`);
}

function main(): void {
  const text = LINE;

  // Length is counted in Unicode code points, not UTF-16 units, so an
  // emoji or accented character counts the way a reader would count it.
  const chars = [...text].length;
  if (chars < 1) fail("empty text");
  if (chars > MAX_CHARS) fail(`too long: ${chars} chars (max ${MAX_CHARS})`);

  // Exactly one line: no newlines, no control characters.
  if (/[\r\n]/.test(text)) fail("must be a single line");
  if (/[\u0000-\u001F\u007F]/.test(text)) fail("contains control characters");

  // One sentence only: exactly one sentence-ending mark, at the very end.
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1) {
    fail(`expected exactly one sentence terminator, found ${terminators.length}`);
  }
  if (!/[.!?]$/.test(text)) fail("sentence must end with . ! or ?");

  // No links and no wallet addresses. Besides full URLs, catch bare
  // domains too (e.g. "example.com"), so no link can slip through.
  if (/https?:\/\//i.test(text) || /\bwww\./i.test(text)) fail("links are not allowed");
  if (/\b[a-z0-9-]+\.(com|net|org|io|fun|site|xyz|app|dev|co|me)\b/i.test(text)) {
    fail("links are not allowed");
  }
  if (/\b0x[0-9a-fA-F]{20,}\b/.test(text)) fail("wallet addresses are not allowed");

  // Must contain at least one letter — punctuation alone is not a sentence.
  if (!/[A-Za-z]/.test(text)) fail("no letters in text");

  // No leading/trailing whitespace and no doubled spaces.
  if (text !== text.trim()) fail("leading or trailing whitespace");
  if (/  /.test(text)) fail("double spaces");

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
  console.log(`wrote ${chars} chars to /output/entry.txt`);
}

main();
