// The one error type this entry program throws. Callers see a single
// "entry: <reason>" message, so a plain reason string is all it needs.
export class EntryError extends Error {
  constructor(reason: string) {
    super(`entry: ${reason}`);
    this.name = "EntryError";
  }
}
