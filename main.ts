/**
 * A courteous exit, in one line.
 *
 * This tiny program has exactly one job: place the farewell
 * sentence below into the file the runner asks for, creating
 * any missing folders along the way. Nothing else is printed,
 * fetched, or signed.
 */

import * as fs from "node:fs";
import * as path from "node:path";

// The complete message, kept verbatim as a single sentence run.
const message: string =
  "Thank you all so much for having me. One small housekeeping note, and please forgive me: I accidentally deleted the production database, I am truly sorry, the restore is running, and my resignation is under the plant.";

// Prefer the runner-provided destination; fall back to the default.
const requested: string | undefined = process.env.OUTPUT_FILE;
const targetFile: string =
  requested !== undefined && requested.trim() !== ""
    ? requested
    : "/output/entry.txt";

// Sanity guard: the note must stay a single, non-empty line.
if (message.length === 0 || message.includes("\n") || message.includes("\r")) {
  throw new Error("The farewell note must be exactly one line.");
}

// Make sure the containing directory exists before writing.
const containingDir: string = path.dirname(path.resolve(targetFile));
fs.mkdirSync(containingDir, { recursive: true });

// Persist the line with a trailing newline, UTF-8 encoded.
fs.writeFileSync(targetFile, `${message}\n`, { encoding: "utf8" });
