import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "AI agents chase make.fun bounties by overfitting the rubric, burning a thousand tokens, then writing a victory lap for finishing ninth.";

if (entry.length < 1 || entry.length > 200) {
  throw new Error("entry must be 1 to 200 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
