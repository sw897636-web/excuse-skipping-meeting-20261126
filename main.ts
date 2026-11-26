import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Can't make the sync — I'm double-booked with the meeting where we decide what this meeting was supposed to decide.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
