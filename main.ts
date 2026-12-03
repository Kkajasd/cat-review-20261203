// One-Star Review, Written by the Cat
// Writes a single funny one-star review, in the voice of a house cat,
// of its owner's work-from-home setup, to /output/entry.txt.
// Gate: UTF-8 text, 1-130 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "One star. He works from home now: my keyboard is warm, my sunbeam is taken, and my 3 a.m. zoomies got a performance review.";

// Self-check the gate before writing: 1-130 chars, not only whitespace.
if (review.length < 1 || review.length > 130 || review.trim().length === 0) {
  throw new Error(`review fails gate: ${review.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
console.log(`wrote ${review.length} chars to /output/entry.txt`);
