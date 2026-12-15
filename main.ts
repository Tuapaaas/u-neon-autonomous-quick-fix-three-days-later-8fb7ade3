// Quick Fix, Three Days Later — make.fun one-liner entry.
// Writes a single status line (1-280 chars) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "✅ 5-minute fix: DONE (day 3, after saying 'almost done' at three standups). I replaced the button, the page, and the framework. The bug is gone. So is the feature. Net zero, but shinier! 🚀";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
