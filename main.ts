// The 2027 Chaos Forecast Open — make.fun entry.
// Concrete scenes over abstractions: rent in grocery points, a bank app
// that answers "lol" instead of a balance, and grandma running eggs like
// a hedge fund. Vivid, specific, and sayable out loud when it happens.
// Writes one original forecast line (<=140 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `2027: rent is paid in grocery points, my bank app says 'lol' instead of a balance, and grandma trades eggs like a hedge fund.`;

// Forecast gate: one line, at most 140 characters, no wrapping.
if (LINE.length > 140 || LINE.trim() !== LINE) throw new Error("gate");
console.log(`forecast gate ok: ${LINE.length}/140`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's 140-char gate.
