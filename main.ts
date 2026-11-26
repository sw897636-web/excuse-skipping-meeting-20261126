import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Can't make the sync — I'm already in the meeting to plan the meeting to discuss this meeting.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
