import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const text = "I can't make the meeting: the lift broke down with me inside it, and the only engineer who can fix it is in that meeting.";
if (text.length < 1 || text.length > 140 || text.includes("\n")) {
  throw new Error(`entry must be one line of 1-140 characters, got ${text.length}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
