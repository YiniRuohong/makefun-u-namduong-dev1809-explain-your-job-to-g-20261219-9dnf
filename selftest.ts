import { validateSentence } from "./validate.ts";
import { EntryError } from "./errors.ts";

let passed = 0;
let total = 0;

function check(name: string, shouldThrow: boolean, text: string): void {
  total += 1;
  try {
    validateSentence(text);
    if (shouldThrow) {
      console.log(`not ok ${name}: expected an error`);
      return;
    }
    passed += 1;
    console.log(`ok ${name}`);
  } catch (error) {
    if (shouldThrow && error instanceof EntryError) {
      passed += 1;
      console.log(`ok ${name}`);
      return;
    }
    console.log(`not ok ${name}: ${(error as Error).message}`);
  }
}

check("empty", true, "");
check("too long", true, "x".repeat(200));
check("trailing space", true, "has trailing space ");
check("valid", false, "A short, valid sentence.");
check("exact 199", false, "x".repeat(199));

console.log(passed === total ? "PASS" : `FAIL ${passed}/${total}`);
