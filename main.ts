import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";
import { SENTENCE } from "./sentence.ts";

const MIN_CHARS = 1;
const MAX_CHARS = 199;
const DEFAULT_OUTPUT = "/output/entry.txt";

export function validateEntry(text: string): string | null {
  if (text.length < MIN_CHARS) {
    return "entry is empty";
  }
  if (text.length > MAX_CHARS) {
    return `entry is longer than ${MAX_CHARS} characters`;
  }
  if (text !== text.trimEnd()) {
    return "entry ends with whitespace";
  }
  return null;
}

function main(): void {
  const problem = validateEntry(SENTENCE);
  if (problem !== null) {
    console.error(`invalid entry: ${problem}`);
    process.exit(1);
  }

  const target = process.env.MAKEFUN_OUTPUT ?? DEFAULT_OUTPUT;
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, `${SENTENCE}\n`, "utf8");

  console.log(SENTENCE);
  console.log(`length: ${SENTENCE.length} characters`);
  console.log(`wrote: ${target}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
