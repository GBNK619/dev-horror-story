// Entry contract: this program writes exactly one line — a one-sentence
// developer horror story — to entry.txt in MAKEFUN_OUTPUT_DIR, with no
// trailing newline. The line must stay byte-identical; do not edit it.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "The Friday deploy passed every test, then at 2 a.m. the database backup we had never once restored turned out to be empty.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const repoDir = dirname(fileURLToPath(import.meta.url));
void repoDir;

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
