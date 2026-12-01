// Placard from 3026 — u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae
// Writes the single-sentence museum placard to /output/entry.txt.
// No network, no external assets; the entry text is a fixed literal.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Electric toothbrush, c. 2021: its two-minute rite ran in four quadrants of thirty seconds, and each night it returned to its shrine to die, gift of the dentist who never flossed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
