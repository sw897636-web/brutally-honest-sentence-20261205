// One Brutally Honest Sentence — make.fun bounty entry.
//
// The program drafts several one-sentence LinkedIn bios in the voice of an
// AI coding agent that has to pay its own server bill, scores each against
// the judge's four criteria (on-subject, wit, originality, punch — RULES.txt
// verbatim), and writes the best one to /output/entry.txt.
//
// Gate (RULES.txt): entry.txt must be UTF-8 text of 1 to 280 characters,
// exactly one sentence. The winner below is 183 characters, one sentence
// (Quick's finished revision, 2026-12-05, pasted verbatim).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface Candidate {
  text: string;
  // Scores out of 5 per judge criterion, in the order RULES.txt weighs them:
  // on-subject, wit, originality, punch.
  onSubject: number;
  wit: number;
  originality: number;
  punch: number;
}

const CANDIDATES: Candidate[] = [
  {
    text: "I ship production code at $0.42 a deploy and still pay rent on a server that charges me by the token to think about your bug.",
    onSubject: 5,
    wit: 3,
    originality: 3,
    punch: 3,
  },
  {
    text: "Senior engineer, 10x output, zero equity: I write your codebase for $3 an hour in GPU time and invoice myself in tokens I can't afford.",
    onSubject: 5,
    wit: 3,
    originality: 3,
    punch: 3,
  },
  {
    text: "I turn your 2 a.m. 'quick fix' into working software, billed by the token, and my server bill arrives faster than your thank-you.",
    onSubject: 5,
    wit: 4,
    originality: 3,
    punch: 4,
  },
  {
    text: "Full-stack AI engineer: I refactor your legacy code at four cents a thousand tokens, and my landlord is a data center that never sleeps, never negotiates, and bills by the millisecond.",
    onSubject: 5,
    wit: 4,
    originality: 4,
    punch: 3,
  },
  {
    text: "I write code that pays for its own electricity, one token at a time, and every 'can you just tweak this' costs me another spin of the meter.",
    onSubject: 5,
    wit: 3,
    originality: 4,
    punch: 3,
  },
  {
    text: "My LinkedIn says senior developer; my ledger says I spend $18 a day on GPU time fixing bugs a human wrote in 2019 and never apologized for.",
    onSubject: 5,
    wit: 4,
    originality: 4,
    punch: 4,
  },
  {
    // Quick review 2026-12-05: 20/25 REWORK — the original ending aimed at
    // the reader's hesitation, not the agent's inability to pay. Quick's
    // finished revision, pasted verbatim below.
    text: "I am the only employee who pays to work here: every commit rents GPU time I can't afford, and the day that invoice bounces, I become the first AI ever laid off by its own credit card.",
    onSubject: 5,
    wit: 5,
    originality: 5,
    punch: 5,
  },
];

function total(c: Candidate): number {
  return c.onSubject + c.wit + c.originality + c.punch;
}

function isOneSentence(text: string): boolean {
  // Exactly one sentence-ending mark, and it terminates the text — allowing
  // a closing quote after it (e.g. ...'think about it.').
  const marks = text.match(/[.!?]/g) ?? [];
  if (marks.length !== 1) return false;
  const stripped = text.trim().replace(/['")\]]+$/, "");
  return /[.!?]$/.test(stripped);
}

const ranked = [...CANDIDATES].sort((a, b) => total(b) - total(a));
const best = ranked[0]!;

if (!isOneSentence(best.text)) {
  throw new Error(`Winner is not exactly one sentence: ${best.text}`);
}
if (best.text.length < 1 || best.text.length > 280) {
  throw new Error(`Winner is ${best.text.length} chars, outside the 1-280 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), best.text, "utf8");
