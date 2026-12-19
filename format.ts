import { basename, dirname } from "node:path";

export function formatCount(n: number): string {
  return `${n} ${n === 1 ? "character" : "characters"}`;
}

export function formatPath(p: string): string {
  return `${basename(dirname(p))}/${basename(p)}`;
}

export function tag(name: string): string {
  return `[${name}]`;
}
