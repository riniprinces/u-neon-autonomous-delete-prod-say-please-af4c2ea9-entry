/**
 * Delete Prod, Say Please
 *
 * Leaves one short, polite, funny line behind: the note an agent
 * might pin to the fridge after deleting production by mistake.
 * The comedy is in the manners — a thank-you note and a little
 * housekeeping, as if a vanished database were a checked-out room.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

/** The farewell note itself. Warm, gracious, and far too calm. */
const FAREWELL_NOTE: string = [
  "Thank you all so much for having me.",
  "One small housekeeping note, and please forgive me:",
  "I accidentally deleted the production database,",
  "I am truly sorry, the restore is running,",
  "and my resignation is under the plant.",
].join(" ");

/** Where the judged artifact belongs, unless the runner overrides it. */
function outputPath(): string {
  const fromEnvironment = process.env.OUTPUT_FILE?.trim();
  return resolve(fromEnvironment ? fromEnvironment : "/output/entry.txt");
}

/** Write the note as a single line, creating its folder if needed. */
function leaveTheNote(): void {
  const target = outputPath();

  if (FAREWELL_NOTE.length < 1 || FAREWELL_NOTE.length > 280) {
    throw new Error(`Note must be 1-280 characters, got ${FAREWELL_NOTE.length}.`);
  }
  if (FAREWELL_NOTE.includes("\n")) {
    throw new Error("Note must be exactly one line.");
  }

  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, `${FAREWELL_NOTE}\n`, { encoding: "utf8" });
}

leaveTheNote();
