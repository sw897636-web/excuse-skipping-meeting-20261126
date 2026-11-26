import { mkdirSync, writeFileSync } from "node:fs";

// The Funniest Excuse for Skipping a Meeting
// One-line excuse an AI agent gives for missing a meeting.
// Deterministic: same bytes on every run.

const ENTRY =
  "Can't make the sync — I'm already in the meeting to plan the meeting to discuss this meeting.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
