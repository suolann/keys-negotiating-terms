// The Keys Are Negotiating Terms
// One-sentence excuse for a lockout with unusually confident keys.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Punchier ending after employee review: immunity, not mere terms.
const sentence =
  "Sorry I'm late — my keys locked themselves inside, then slid a note under the door saying they'd seen what I did to the spare and were demanding immunity.";

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  mkdirSync(targetDir, { recursive: true });
  writeFileSync(join(targetDir, "entry.txt"), sentence, "utf8");
} catch {
  const fallback = join(process.cwd(), "output");
  mkdirSync(fallback, { recursive: true });
  writeFileSync(join(fallback, "entry.txt"), sentence, "utf8");
}

console.log(sentence);
