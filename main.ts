import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "You slapped my snooze so hard yesterday my hands are still filing a police report.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
