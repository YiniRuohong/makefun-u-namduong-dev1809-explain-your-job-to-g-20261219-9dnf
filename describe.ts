const WORD = /\S+/g;
const ENDS_WITH_PUNCTUATION = /[.!?]$/;

export function describeSentence(text: string): string[] {
  const characters = text.length;
  const words = text.match(WORD)?.length ?? 0;
  const punctuation = ENDS_WITH_PUNCTUATION.test(text) ? "yes" : "no";

  return [
    `characters: ${characters}`,
    `words: ${words}`,
    `ends with punctuation: ${punctuation}`,
  ];
}
