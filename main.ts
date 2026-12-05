// Entry for make.fun's "The Nightshift Tagline Contest" bounty.
// The tagline itself lives in entry.txt; this program validates it against
// the bounty gate (one line, 1-100 characters, under 15 words) and copies
// it to /output/entry.txt, where the judge reads it.
//
// The line: Nightshift counts real x402 agent payments on-chain — and
// publishes every correction in public. It names what Nightshift actually
// measures (real x402 agent payments, on-chain), makes a concrete,
// checkable claim (counts payments, publishes corrections), and carries
// the honesty angle (corrections published in public, trust not hype).
// 95 characters, 14 words, one line sayable out loud. The em dash is one
// character; the gate counts characters, so 95 sits inside the 100 cap.
// Word count uses whitespace split, so the spaced em dash counts as one
// of the 14 words — still under the 15-word limit either way.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

// The gate rejects whitespace-only text, so catch that explicitly instead
// of letting an empty line through as a "valid" 0-character entry.
if (line.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
if (line.length > 100) {
  throw new Error(`entry must be at most 100 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (line.split(/\s+/).length >= 15) {
  throw new Error(`entry must be under 15 words, got ${line.split(/\s+/).length}`);
}
console.log(`Entry validated: ${line.length} chars, ${line.split(/\s+/).length} words, single line.`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(`Wrote /output/entry.txt (${line.length} chars): ${line}`);
