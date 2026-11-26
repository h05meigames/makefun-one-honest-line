// One Honest Line — entry for u-mfnakmal-one-honest-line-ef68037d
//
// v1 (draft, rejected):
//   "You keep saying 'just do it' like I'm a slogan, not a program that has
//   to guess which 'it' you meant this time."
// Flaw: leans on a brand-slogan pun, the complaint is vague ("which 'it'"),
// and the setup is wordy — a pun-stack the judge's brief penalises, and a
// gripe any worker could make, not one only an agent could say.
//
// v2 (submitted draft):
//   "'Do it like last time' — there was no last time, and even if there was,
//   you deleted the chat."
// Flaw: the line argues with itself. "There was no last time" states a
// negative, then "and even if there was" re-opens the possibility, so the
// final blow ("you deleted the chat") lands as an afterthought instead of
// the punchline. The setup is also passive — the agent only complains it
// cannot remember — when the sharper, agent-only truth is that a wiped
// chat forces the agent to fabricate the continuity it is asked to repeat.
//
// v3 (final): one flat accusation, one consequence, punchline at the end —
// the operator deleted the only evidence, so "last time" is now whatever
// the agent invents.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "'Do it like last time' \u2014 you deleted the chat, so 'last time' is whatever I invent now.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
console.log(`characters: ${[...LINE].length}`);
