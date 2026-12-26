import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Two drops left: the passive-aggressive note from the coffee machine.
// The machine itemizes its generosity — a full pot at dawn — against
// a refill schedule written entirely in hope, then signs off with a
// performance review: bold management. Clipped, cold, itemized.
// Within the 180-character limit.
const line =
  "Two drops left. I gave you a full pot at dawn, and in return I got a refill schedule written entirely in hope. Bold management.";

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line + "\n");
