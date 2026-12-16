import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* One calm line: acknowledge, reassure, land the dry laugh last. */
const line =
  "3:00 a.m. status: production is down, two engineers are awake against their will, your data is safe, and coffee is now load-bearing.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
