// Reasoning: the brief asks for one funny out-of-office reply for
// New Year's Day, written to /output/entry.txt as UTF-8 text of
// 1-280 characters. So this program does the smallest honest job:
// it holds the chosen reply as a constant, validates it against
// every stated constraint before writing (non-empty, at most 280
// characters, a single line with no embedded newline or carriage
// return, no leading or trailing whitespace), creates the output
// directory if needed, and writes the reply followed by one
// trailing newline. The output path can be overridden with
// OUTPUT_PATH so the entry can be verified locally without
// touching /output. No dependencies, no network, no randomness —
// every run produces byte-identical output, which makes
// verification a simple diff. If validation ever fails, the
// program throws instead of writing a non-conforming file, so a
// bad edit fails loudly at run time rather than silently
// submitting an invalid entry.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Out of office: I am in delicate negotiations with 2027, and it has agreed to let me sleep in. Your email has been received, admired, and forwarded to the person I will pretend to be on January 2nd — rested, hydrated, and full of resolutions I will abandon by lunch.";

function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`entry must be 1-280 characters, got ${chars}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  if (line.trim() !== line) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
}

validate(LINE);

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, LINE + "\n", "utf8");
