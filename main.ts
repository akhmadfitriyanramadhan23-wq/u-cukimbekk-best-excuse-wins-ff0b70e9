// One sentence, 134 characters: a specific excuse, said out loud.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

const entry = "I missed the deadline because my dog ate the charger, then the laptop, then my nerve, and the vet's bill arrived before the draft did.";

if ([...entry].length < 1 || [...entry].length > 140) {
  throw new Error("entry must be 1-140 characters");
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== entry) {
  throw new Error("read-back mismatch");
}
