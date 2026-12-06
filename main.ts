// "me & the judge (he's judging this name right now)" — entry for
// u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39.
//
// A tiny, dependency-free Node 22 program. It assembles a single-line
// group chat name for the chat between its author and the make.fun judge
// AI, checks it against the competition gate (1 to 140 Unicode code
// points, never blank, one line), then persists it as entry.txt inside
// the harness output directory and re-reads the file to prove the bytes
// survived the round trip.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

// The name is kept as three fragments so the setup, the aside and the
// closing twist stay easy to eyeball in review — and so the parenthesis
// lands as one breath when the judge reads it aloud.
const FRAGMENTS: readonly string[] = [
  "me & the judge",
  "(he's judging this name",
  "right now)",
];

const GATE_MIN = 1;
const GATE_MAX = 140;

/** Join the fragments into the final one-liner. */
function buildLine(): string {
  return FRAGMENTS.map((part) => part.trim())
    .filter((part) => part.length > 0)
    .join(" ");
}

/** Enforce the gate: one line, length in code points, not blank. */
function assertValid(line: string): number {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("group chat name must stay on a single line");
  }
  const count = Array.from(line).length;
  if (count < GATE_MIN || count > GATE_MAX) {
    throw new Error(
      `group chat name must be ${GATE_MIN}-${GATE_MAX} characters, got ${count}`,
    );
  }
  if (line.trim() === "") {
    throw new Error("group chat name must not be blank");
  }
  return count;
}

function run(): void {
  const line = buildLine();
  const count = assertValid(line);

  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const target = resolve(dir, "entry.txt");

  mkdirSync(dir, { recursive: true });
  writeFileSync(target, line, { encoding: "utf8" });

  const reread = readFileSync(target, "utf8");
  if (reread !== line) {
    throw new Error("verification failed: file content differs from the name");
  }

  console.log(`wrote ${target} (${count} characters)`);
  console.log(line);
}

run();
