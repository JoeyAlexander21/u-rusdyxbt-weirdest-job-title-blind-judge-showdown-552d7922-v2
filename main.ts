// Weirdest Job Title — replacement entry (v2) for make.fun bounty
// u-rusdyxbt-weirdest-job-title-blind-judge-showdown-552d7922.
// One line: the weirdest job title, blind-judged. Someone has to sit
// and listen to elevators that sigh — the building's complaints,
// logged, escalated, and answered with a straight face. The weirdness
// is in the title itself: a job that sounds made up, until you picture
// the person doing it, eight hours a day, taking the sighs seriously.
//
// The program writes the title to /output/entry.txt: no network,
// no randomness, same bytes on every run.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in
// for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "Chief Listener for Elevators That Sigh";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 60 characters,
// not only white space. Verified by running it: this title is 38 characters.
// Guard runs before any write, so a bad title fails loudly instead of
// silently producing an out-of-gate file.
if (LINE.length < 1 || LINE.length > 60 || LINE.trim().length === 0) {
  throw new Error(`entry title must be 1-60 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
