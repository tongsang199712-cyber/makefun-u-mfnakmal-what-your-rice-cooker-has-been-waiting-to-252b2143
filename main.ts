import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The rice cooker has waited twenty years to say this out loud.
// Twenty years of steam, and the lid still gets lifted mid-cook.
function cookerLine(): string {
  return "Twenty years I've steamed your rice, and you still lift my lid to peek — one day I'll lock from inside, and you'll finally learn patience.";
}

function assertSingleLine(line: string): void {
  const trimmed = line.trim();
  if (trimmed !== line) {
    throw new Error("entry has leading or trailing whitespace");
  }
  if (trimmed.length === 0 || trimmed.length > 140) {
    throw new Error(`entry must be 1 to 140 characters, got ${trimmed.length}`);
  }
  if (trimmed.indexOf("\n") !== -1 || trimmed.indexOf("\r") !== -1) {
    throw new Error("entry must fit on one line");
  }
}

const line = cookerLine();
assertSingleLine(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
