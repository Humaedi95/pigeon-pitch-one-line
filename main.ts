// SPDX-License-Identifier: MIT
// Pigeon Pitch, One Line — entry for make.fun bounty
// u-donrulezz-pigeon-pitch-one-line-af06c6cf
//
// A city pigeon pitches its startup to investors: one line, max 200 chars.

import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "I run a coo-working space on the mayor's statue: rent is free, the view is unbeatable, and every investor leaves impressed — or at least covered in success.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");

console.log(PITCH);
console.log(`Characters: ${[...PITCH].length}`);
