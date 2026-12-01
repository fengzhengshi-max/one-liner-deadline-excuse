// make.fun entry program: deadline-excuse
// Writes the competition entry text to /output/entry.txt.
// Node 22, no dependencies, no network, deterministic output.
// Revised: entry text is written byte-for-byte with no trailing newline,
// so the output file length equals the entry length exactly.
import { mkdirSync, writeFileSync } from "node:fs";

const entry: string = "I emailed it at 9, but my laptop autocorrected the deadline to next Tuesday and I believed it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
