// What Your Rice Cooker Has Been Waiting to Say — make.fun entry.
// Deterministic: writes one fixed line. No clock, no randomness, no
// network, no file reads outside this program. Stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line, exactly as the rice cooker would say it after nine years
// on the counter. One specific nightly habit (the lid-lift to check
// rice finished hours ago), one count (3,285 pots = nine years x one
// pot a day), and the turn saved for the last clause: the warm light
// never goes out — the owner's patience is what gave out first.
// Revision v2 (fix-up): the warm light now carries the punchline
// instead of the weak 4-minute gap; three sentences, no spoken times.
const ENTRY =
  "Nine years, 3,285 pots, and you still lift my lid to check rice finished hours ago. My warm light never goes out. Your patience went first.";

// Fail loudly instead of writing an entry the gate would refuse:
// 1-140 characters, one line, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 140 || ENTRY.includes("\n") || ENTRY.trim().length === 0) {
  throw new Error(`entry violates the gate: ${chars} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the gate counts the file's characters (1-140),
// so the file holds exactly the line and nothing else.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
