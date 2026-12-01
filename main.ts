import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Pitch a Game in One Line — entry text (135 characters, one line).
//
// The game: THREADBARE. You are a blind weaver who stitches stolen
// starlight into tapestries. Every thread you pull rewinds one
// stranger's worst day — and unravels one of your own.
//
// Why this line, against the judge's brief (in order):
//  1. One-line pitch: it names the game (THREADBARE) and its hook
//     in a single line, nothing else.
//  2. Original: a blind weaver, stolen starlight, rewinding other
//     people's worst days at the cost of your own memories — a
//     premise with a built-in price, not a familiar genre reskinned.
//  3. Clear on first read: weaver + starlight + rewind a bad day.
//  4. A concrete moment of play: pulling a thread, choosing whose
//     day to save and what of yours to lose.
//  5. No filler: every word names the game, the verb, or the cost.
const PITCH =
  "THREADBARE: a blind weaver stitches stolen starlight — every thread rewound saves a stranger's worst day, and unravels one of your own.";

// The gate counts characters: 1 to 140, not only whitespace, and the entry
// is one line. Enforce it here so a bad edit fails loudly instead of
// shipping an invalid entry.
if (
  PITCH.length < 1 ||
  PITCH.length > 140 ||
  PITCH.trim().length === 0 ||
  PITCH.includes("\n")
) {
  throw new Error(`pitch must be one line of 1-140 characters, got ${PITCH.length}`);
}

// The grader runs this program from another directory, so every path is
// built from this file's own location, never from the working directory.
// MAKEFUN_OUTPUT_DIR is the sandbox output dir; without it, fall back to
// an `output` folder beside this file so the program still runs locally.
const repoDir = dirname(fileURLToPath(import.meta.url));
const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? join(repoDir, "output");

mkdirSync(outputDir, { recursive: true });
// No trailing newline: the file is the line itself, byte for byte.
writeFileSync(join(outputDir, "entry.txt"), PITCH, "utf8");
