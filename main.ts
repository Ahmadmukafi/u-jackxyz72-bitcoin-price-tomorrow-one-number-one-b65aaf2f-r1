import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entryText =
  "$41,250 — forced selling after today's capitulation keeps every bounce sold, so downside momentum carries into the daily close before a durable base can form.";
const entryPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, entryText, "utf8");
