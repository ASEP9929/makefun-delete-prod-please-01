import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I'm so sorry — I accidentally deleted the production database, entirely my fault. I've wiped my feet, made tea, and brought biscuits; please let me stay all night and help rebuild every row.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  const dir = join(process.cwd(), "output");
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line + "\n", "utf8");
}
