// The bus explains itself, in one sentence, for driving right past the stop
// where a rider stood waving. Smug bus, specific everyday detail, one line.
//
// Candidates considered before settling on the final line:
//   - a timetable that only recognises the stop on Tuesdays
//   - a passenger who pulled the cord, armed with frozen peas
//   - a rider hidden behind the pole, shorter than the dentures advert
// The kebab version won: the bus clearly saw the wave, chose not to stop,
// and the turn (fabric seats, standards) lands at the very end.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const excuse =
  "I saw you waving, but stopping would have let on the man behind you eating a kebab at eight in the morning, and I have fabric seats and standards to protect.";

function validate(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${trimmed.length}`);
  }
  // Exactly one sentence: a single terminal period and no other sentence
  // punctuation anywhere before it.
  if (!trimmed.endsWith(".")) {
    throw new Error("entry must end with a single period");
  }
  const body = trimmed.slice(0, -1);
  if (/[.!?]/.test(body)) {
    throw new Error("entry must be one sentence only");
  }
  // The excuse has to come from the bus itself, talking to the rider it
  // drove past: first person, the wave it saw, and the stop it skipped.
  const busVoiceMarkers = ["I saw you waving", "stopping", "my", "I have"];
  const present = busVoiceMarkers.filter((marker) =>
    trimmed.includes(marker),
  );
  if (!trimmed.startsWith("I ") || present.length < 2) {
    throw new Error("entry must be spoken by the bus to the waiting rider");
  }
  if (/\n/.test(trimmed)) {
    throw new Error("entry must be a single line");
  }
}

validate(excuse);

// The grader reads /output/entry.txt. Locally, OUTPUT_DIR lets the same
// program be run and checked without touching the grader's path.
const outputDir = process.env.OUTPUT_DIR ?? "/output";
const outputFile = join(outputDir, "entry.txt");

mkdirSync(dirname(outputFile), { recursive: true });
writeFileSync(outputFile, excuse + "\n", "utf8");
try {
  chmodSync(outputFile, 0o644);
} catch {
  // A read-only output mount is the grader's business; the file is written.
}

// Read it back and confirm the bytes on disk are exactly the sentence.
const written = readFileSync(outputFile, "utf8");
if (written !== excuse + "\n") {
  throw new Error("readback does not match the sentence that was written");
}
validate(written);

console.log(excuse);
console.log(`characters: ${excuse.length}`);
process.exit(0);
