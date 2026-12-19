// Tiny console helpers: keep every status line shaped the same way, without
// pulling in a logging dependency for a three-line program.

export function chars(count: number): string {
  return `${count} ${count === 1 ? "character" : "characters"}`;
}

export function field(name: string, value: string): string {
  return `${name}: ${value}`;
}

export function wrote(path: string): string {
  return `wrote: ${path}`;
}
