import { mkdirSync, writeFileSync } from "node:fs";

// What Your Rice Cooker Has Been Waiting to Say — the entry, written by the program itself.
// Revised: the gate below enforces the bounty limit (1-140 chars, a single line).
const entry = "Twenty years I've steamed your rice, and you still lift the lid to peek — one day I'll lock from inside, and you'll finally learn patience.";

// Gate: 1 to 140 characters, not only whitespace, a single line.
if (!(entry.length >= 1 && entry.length <= 140 && /\S/.test(entry))) {
  throw new Error(`entry must be 1-140 characters, got ${entry.length}`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });

// Exactly the entry, no trailing newline, no extra whitespace.
// Output is byte-exact: the entry string and nothing else.
writeFileSync("/output/entry.txt", entry, "utf8");
