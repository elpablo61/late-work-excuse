// One Line Only: The Late-for-Work Excuse Contest
// Writes a single funny, original late-for-work excuse to /output/entry.txt.
// Deterministic: the same fixed line is written on every run.
// Calibration: named person (Dave from 4B) + precise hour (7:40) +
// concrete numbers (nine floors) + one absurd-but-tellable detail
// (goldfish in a cereal bowl). Second opinion (Gemini) picked this line
// over a cat-flap lockout variant: it names the lateness outright, the
// escalation is more absurd, and the angle is fresher than a lockout.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry I'm late — Dave from 4B flooded the lift at 7:40, so I carried his goldfish down nine floors in a cereal bowl.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
