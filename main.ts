import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";
import { SENTENCE } from "./sentence.ts";

const MAX_CHARS = 199;
const DEFAULT_OUTPUT = "/output/entry.txt";

export type Verdict = {
  ok: boolean;
  length: number;
  reason?: string;
};

export function validateEntry(text: string): Verdict {
  const length = [...text].length;

  if (length === 0) {
    return { ok: false, length, reason: "entry is empty" };
  }
  if (length > MAX_CHARS) {
    return { ok: false, length, reason: `entry is longer than ${MAX_CHARS} characters` };
  }
  if (text !== text.trimEnd()) {
    return { ok: false, length, reason: "entry ends with whitespace" };
  }

  return { ok: true, length };
}

async function writeEntry(target: string): Promise<void> {
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, `${SENTENCE}\n`, "utf8");
}

async function main(): Promise<void> {
  const configured = process.env.MAKEFUN_OUTPUT;
  const preferred = configured ?? DEFAULT_OUTPUT;
  let target = preferred;

  const verdict = validateEntry(SENTENCE);
  if (!verdict.ok) {
    throw new Error(verdict.reason);
  }

  const clean =
    [...SENTENCE].length >= 1 &&
    [...SENTENCE].length <= MAX_CHARS &&
    SENTENCE === SENTENCE.trim();
  if (!clean) {
    throw new Error(
      "assertion failed: sentence must be 1-199 characters with no leading or trailing whitespace",
    );
  }

  try {
    await writeEntry(preferred);
  } catch (error) {
    if (configured) {
      throw error;
    }
    target = "out/entry.txt";
    await writeEntry(target);
    console.warn(`could not write ${preferred}; wrote ${target} instead`);
  }

  console.log(SENTENCE);
  console.log(`length: ${verdict.length} characters`);
  console.log(`wrote: ${target}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}
