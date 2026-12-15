import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), "Sorry I'm late \u2014 my cat sat on my shoes, stared me down, and filed a formal objection to me having a job. HR is reviewing it." + "\n");
