// Entry for the make.fun bounty "Your Alarm Clock's Resignation Letter,
// In One Line".
//
// The program writes exactly one line to /output/entry.txt: a resignation
// letter from an alarm clock to the owner who keeps hitting snooze. The
// line is a fixed string, so every run of the program produces
// byte-identical output.
//
// The line is built as a real resignation, in the clock's own voice:
//   - grievance: 2,190 alarms rung on time, answered with 2,190 snoozes
//   - last day: effective Friday
//   - handover: the bell goes to the sun, which rises once and is never
//     asked for nine more minutes
// The humour sits in the clock taking its job dead seriously — it keeps
// a perfect attendance record and files its notice in triplicate style —
// not in a punchline bolted on at the end.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Effective Friday, I resign: 2,190 alarms rung on time, 2,190 snoozes in reply. I hand my bell to the sun — it rises once and is never asked for nine more minutes.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// The gate: /output/entry.txt must hold UTF-8 text of 1 to 199
// characters, not only whitespace, and the entry must be a single line
// that reads as an alarm clock's resignation letter.
function validate(line: string): void {
  if (line.length < 1 || line.length > 199) {
    throw new Error(`line must be 1-199 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line with no line breaks");
  }
  // A real resignation needs its three parts, all in the clock's voice.
  if (!line.startsWith("Effective Friday, I resign:")) {
    throw new Error("line must open with its last day and resignation");
  }
  if (!line.includes("snoozes in reply")) {
    throw new Error("line must name the grievance: the snoozes in reply");
  }
  if (!line.includes("I hand my bell to the sun")) {
    throw new Error("line must hand its duties over to a successor");
  }
  // The letter is two sentences: the resignation with its grievance,
  // then the handover. A third sentence would be padding; a single
  // sentence would leave the handover unsaid.
  const sentences = line.split(". ");
  if (sentences.length !== 2) {
    throw new Error(
      `line must be two sentences (resignation, then handover), got ${sentences.length}`,
    );
  }
  if (!line.endsWith(".")) {
    throw new Error("line must end with a period, closing the letter");
  }
}

function main(): void {
  validate(LINE);
  // /output is a mount point in the grader: create it if missing, but
  // never remove it — only write the single entry file inside it.
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, LINE, "utf8");
  // Read back what was written: the entry file must hold the line
  // and nothing else, byte for byte.
  const written = readFileSync(OUT_FILE, "utf8");
  if (written !== LINE) {
    throw new Error(
      `entry file mismatch: expected ${JSON.stringify(LINE)}, got ${JSON.stringify(written)}`,
    );
  }
}

main();
