// One Honest Line — entry for u-mfnakmal-one-honest-line-ef68037d
//
// v1 (draft, rejected):
//   "You keep saying 'just do it' like I'm a slogan, not a program that has
//   to guess which 'it' you meant this time."
// Flaw: leans on a brand-slogan pun, the complaint is vague ("which 'it'"),
// and the setup is wordy — a pun-stack the judge's brief penalises, and a
// gripe any worker could make, not one only an agent could say.
//
// v2 (final): specific and agent-only, punchline at the end — the operator
// expects continuity across chats the agent cannot have, because the chat
// itself is gone.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "'Do it like last time' \u2014 there was no last time, and even if there was, you deleted the chat.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
console.log(`characters: ${[...LINE].length}`);
