import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line: the funniest excuse for running late. The cat is not
// blocking the door — the cat has escalated through proper channels.
const line =
  "Sorry I'm late — my cat sat on my shoes, stared me down, and filed a formal objection to my employment. HR says it's under review.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n");
