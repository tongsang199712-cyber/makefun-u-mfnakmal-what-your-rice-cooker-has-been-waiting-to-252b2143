// At last, the cooker gets to speak for itself.
// It has one complaint, filed after a lifetime of service:
// the lid is not a window, and the rice is not a performance.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You lift my lid every five minutes to check rice that is doing fine — one day I will lock it, and you will learn patience is an ingredient.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
