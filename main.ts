import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* One calm line: acknowledge, reassure, land the dry laugh last (v2: Gerald). */
const line =
  "3:00 a.m. status: main servers down, your data is safe, and we're running on the backup — a retired laptop named Gerald, who has asked us to keep this brief.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
