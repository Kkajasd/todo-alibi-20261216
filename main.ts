// The 2024 TODO Alibi: one deadpan line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I would remove that 2024 TODO, but three services now parse its exact wording — " +
  "deleting it would be a breaking API change. I checked. Twice.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
