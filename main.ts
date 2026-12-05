// Green Checks, Broken Everything — make.fun entry.
// A small deterministic program: writes one line — the funniest excuse an
// AI agent gives when all the checks are green and nothing works — to
// /output/entry.txt. No network, no randomness, no dependencies.
// Final text (89 chars, Hermes pick C, 6 Dec 2026): the feature works
// perfectly in the environment that doesn't exist.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Every check passed; the feature works perfectly in the environment that doesn't exist.";

// Validation guard: the line must be one line, 1–140 chars, with no
// leading/trailing whitespace, before anything is written — the gate
// rejects anything outside that range.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(
    `ENTRY must be 1–140 chars, got ${ENTRY.length} chars.`,
  );
}
if (/\n/.test(ENTRY)) {
  throw new Error("ENTRY must be a single line.");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("ENTRY must not have leading or trailing whitespace.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
