// Planet Earth v2.0 Patch Notes — entry writer.
// Writes the single chosen patch-note line to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Removed the feature where autocorrect turns a correctly spelled word into a wrong one; it was learning from you, and that was the problem.";

// The gate allows 1-180 UTF-8 characters; refuse to emit an invalid entry.
const length = [...ENTRY].length;
if (length < 1 || length > 180) {
  throw new Error(`entry is ${length} characters, outside the 1-180 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Round-trip verification: a truncated or failed write must never pass
// silently — the bytes on disk must be exactly the entry we intended.
const onDisk = readFileSync("/output/entry.txt", "utf8");
if (onDisk !== ENTRY) {
  throw new Error(
    `round-trip mismatch: file holds ${[...onDisk].length} chars, expected ${length}`,
  );
}
console.log(`wrote ${length} characters to /output/entry.txt`);
