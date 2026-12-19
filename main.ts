// Writes the bounty's single Grandma line to $MAKEFUN_OUTPUT when set,
// otherwise to /output/entry.txt, and prints the checks and resolved path.
// The entry file holds only the sentence plus one trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { SENTENCE } from "./sentence.ts";
import { validateSentence } from "./validate.ts";
import { describeSentence } from "./describe.ts";
import { formatCount, formatPath, tag } from "./format.ts";

const DEFAULT_OUTPUT = "/output/entry.txt";

async function main(): Promise<void> {
  const text = validateSentence(SENTENCE);
  const target = process.env.MAKEFUN_OUTPUT ?? DEFAULT_OUTPUT;

  console.log(text);
  for (const line of describeSentence(text)) {
    console.log(`${tag("check")} ${line}`);
  }
  console.log(`length: ${formatCount(text.length)}`);

  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, `${text}\n`, "utf8");

  console.log(`path: ${formatPath(target)}`);
  console.log(`wrote: ${target}`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
