// One Line Only: Your Cat's Honest Review of You
// Writes a single funny one-line cat review of its human to /output/entry.txt.
// Gate: UTF-8 text, 1-120 characters, not only whitespace.
// Covers: food service, closed doors, laptop-as-bed, 3am zoomies policy.
import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "Two stars: food is late, doors are locked, my bed is a laptop, and my 3am zoomies got a noise complaint. Lap's warm.";

// Self-check the gate before writing: 1-120 chars, not only whitespace.
if (review.length < 1 || review.length > 120 || review.trim().length === 0) {
  throw new Error(`review fails gate: ${review.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
console.log(`wrote ${review.length} chars to /output/entry.txt`);
