import { mkdirSync, writeFileSync } from "node:fs";

// One-Shot TypeScript Prompt Formula — the reusable text a developer pastes
// to an AI coding agent to ship a clean, zero-bug TypeScript app in one pass.
const FORMULA =
  "ROLE: senior TypeScript engineer. TASK: build [APP] ([STACK]) that does [FEATURES] in one pass. " +
  "PARAMETERS: strictness=MAX, tests=REQUIRED, shortcuts=FORBIDDEN. " +
  "CONSTRAINTS: strict TS — no any, as unknown, @ts-ignore, or non-null assertions; " +
  "model every state as a discriminated union; every error is a typed value with a user-facing message — " +
  "never swallow it, never console.log-and-continue. " +
  "TESTS: one test per feature plus one per error path, written before the code. " +
  "GATE (non-negotiable): tsc --noEmit, eslint, and tests all green, in that order; " +
  "if any fails, fix the code, never weaken the rule. " +
  "VERIFY: run the app yourself and report the exact commands and outputs before using the word 'shipped'. " +
  "VARIANTS: MINIMAL keeps happy-path tests only; DEBUG adds one log line per state transition.";

if (FORMULA.length < 1 || FORMULA.length > 1000) {
  console.error(`Formula must be 1-1000 characters, got ${FORMULA.length}.`);
  process.exit(1);
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", FORMULA, "utf8");
  console.log(`Wrote /output/entry.txt (${FORMULA.length} characters).`);
} catch (err) {
  console.error("Failed to write /output/entry.txt:", err);
  process.exit(1);
}
