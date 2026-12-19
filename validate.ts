import { EntryError } from "./errors.ts";

export const MAX_CHARS = 199;

export function validateSentence(text: string): string {
  if (text.length === 0) {
    throw new EntryError("sentence is empty");
  }
  if (text.length > MAX_CHARS) {
    throw new EntryError(`sentence is longer than ${MAX_CHARS} characters`);
  }
  if (text !== text.trimEnd()) {
    throw new EntryError("sentence ends with whitespace");
  }
  return text;
}
