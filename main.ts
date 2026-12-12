// Funniest Loading Screen Tip for Real Life Wins — entry program (Node 22, stdlib only).
//
// Candidates considered:
// - "Tip: Pressing snooze doesn't pause the rent; it just makes tomorrow's
//   version of you fight today's boss." (good turn, but snooze/rent is a
//   well-worn pairing and the boss metaphor arrives without a picture)
// - "Tip: Your inbox respawns overnight; mark all as read and call it
//   character development." (clean, but inbox jokes are the most crowded
//   lane in this field)
// - "Tip: If you sit down after work, the dishes win by default."
//   (true and tight, but the turn is small — it states a fact more than
//   it surprises)
// Winner: the laundry chair is a specific, visual, universally recognised
// adult indignity, the loading-screen voice is intact ("Tip:", second
// person, fake helpfulness), and "boss fight you've been avoiding since
// Tuesday" lands one clean turn — the chore is reframed as a game enemy
// and the oddly specific "since Tuesday" makes it quotable. 17 words,
// one sentence, inside the sealed gate's 1-160 characters and the
// brief's 25-word cap.
// The program writes exactly that one line to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Tip: That chair buried in laundry isn't furniture; it's a boss fight you've been avoiding since Tuesday.";

// The sealed scorer only accepts 1-160 characters of non-whitespace
// text, and the brief caps the tip at 25 words in a single sentence.
// Validate before writing so a bad line fails loudly here instead of
// silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`entry line must be 1-160 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank or whitespace-only");
  }
  if (line.includes("\n") || line.includes("\r") || line.includes("\t")) {
    throw new Error("entry line must be exactly one line (no newline or tab)");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing space");
  }
  const words = line.split(/\s+/).filter(Boolean).length;
  if (words > 25) {
    throw new Error(`entry line must be at most 25 words, got ${words}`);
  }
  // Brief asks for one sentence: exactly one sentence-ending mark, and
  // it must be the final character. Semicolons and commas are fine —
  // they keep the turn inside the single sentence instead of splitting it.
  if (/ {2,}/.test(line)) {
    throw new Error("entry line must not contain double spaces");
  }
  // Plain ASCII only: smart quotes or em-dashes pasted from a draft
  // would change the byte count and can render as mojibake in the
  // grader, so reject anything outside printable ASCII.
  if (/[^\x20-\x7E]/.test(line)) {
    throw new Error("entry line must be printable ASCII only");
  }
  const terminators = line.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(line)) {
    throw new Error(
      `entry line must be one sentence ending in . ! or ?, got ${terminators.length} terminators`,
    );
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${outDir}/entry.txt (${LINE.length} chars)`);
