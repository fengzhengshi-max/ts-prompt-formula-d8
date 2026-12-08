import { existsSync, mkdirSync, writeFileSync } from "node:fs";

// A reusable one-shot prompt formula: a developer pastes it to an AI
// coding agent and gets a clean, zero-bug TypeScript app back. It sets the
// role, names the hard constraints as non-negotiable, forces a
// self-verification loop with proof, and stays reusable through
// placeholders ([APP], [FEATURE], [STACK]) instead of one project's details.
// Second draft: the first draft said "run the build, lint and tests" without
// naming them, so the gates are now the literal commands — npm run build
// (tsc --noEmit), npm run lint, npm test — and a final self-review pass
// ("re-read your diff for type holes and dead code") was added, because a
// green build alone does not catch a type hole the compiler was told to
// ignore. Still comfortably inside the 1000-character gate.
const ENTRY =
  "You are a senior TypeScript engineer. Build [APP]: [FEATURE], using [STACK]. Hard rules, non-negotiable: strict TypeScript — no any, no as-casts, no ts-ignore, no non-null assertions; every error handled explicitly, no empty catch, no unhandled rejection; every public function gets unit tests including edge cases. Work in order: plan the files, build the smallest working slice, then run npm run build (tsc --noEmit), npm run lint and npm test, fixing until all three are green. Then re-read your diff for type holes and dead code. Before you call it done, prove it: paste the build, lint and test output, list every file changed, and give the exact commands to run [APP]. A failing gate is never reported as done.";

const MIN_CHARS = 1;
const MAX_CHARS = 1000;

function validateEntry(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main(): void {
  validateEntry(ENTRY);
  if (!existsSync("/output")) {
    mkdirSync("/output", { recursive: true });
  }
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
  console.log(ENTRY);
}

main();
