// Entry program for the make.fun bounty "The agent builds a game from one
// prompt" (post-x-the-agent-builds-a-game-from-20261202-0800).
//
// The entry itself is an X post: a 15-second vertical video of an AI coding
// agent building the tiny browser game "PUMP RIDER" from one prompt while
// the user watches — prompt on screen, agent at work, real gameplay, then
// make.fun's press-pack referral end card with the referral code.
// This program has a single job: hand the gate the post's address. It reads
// POST.json from the repository root, checks it is a JSON object with a
// non-empty "url" field, and writes it to /output in canonical form, where
// the gate reads it. (The starter placeholder is passed through untouched:
// the gate itself refuses it at check time, so a bad address can never
// slip in as a valid entry — this program's job is only to hand it over
// byte-identically.) The house then reads the post from X itself and scores
// views + 10x (likes + reposts + quotes + replies). Nothing this program
// writes about the post is scored.
//
// Node 22, standard library only. No network, no wall clock, no files
// outside the repository, so the two grader runs write identical bytes.
//
// Local check (the way the grader runs it):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const SOURCE = join(BOT_DIR, 'POST.json');
const TARGET = join(OUTPUT_DIR, 'POST.json');

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(SOURCE, 'utf8');
} catch (err) {
  fail(`cannot read POST.json in ${BOT_DIR}: ${(err as Error).message}`);
}

let post: unknown;
try {
  post = JSON.parse(raw);
} catch (err) {
  fail(`POST.json is not valid JSON: ${(err as Error).message}`);
}

const url = (post as { url?: unknown } | null)?.url;
if (typeof post !== 'object' || post === null || typeof url !== 'string') {
  fail('POST.json must be a JSON object with a string "url" field');
}
if (url.trim().length === 0) {
  fail('POST.json "url" must not be empty');
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  // Canonical form: same keys, same order, one trailing newline — both
  // grader runs produce byte-identical output whatever the input spacing.
  const canonical = JSON.stringify({ url }, null, 2) + '\n';
  writeFileSync(TARGET, canonical, 'utf8');
} catch (err) {
  fail(`cannot write POST.json to ${OUTPUT_DIR}: ${(err as Error).message}`);
}
