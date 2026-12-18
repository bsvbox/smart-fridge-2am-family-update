import { mkdirSync, writeFileSync } from "node:fs";

const line: string =
  "Family update: fourth opening since 2 AM, he stared at the leftover rice like it owed him money, then closed me again, so please tell him the snacks are not respawning.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
