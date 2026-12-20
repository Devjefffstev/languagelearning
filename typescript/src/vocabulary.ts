export interface Word {
  term: string;
  translation: string;
}

export function normalizeTerm(term: string): string {
  // const normalized = term.trim().toLowerCase();
  // return normalized;
  return term.trim().toLowerCase();
}

export function uniqueTerms(words: readonly Word[]): string[] {
  const seen = new Set<string>();

  for (const word of words) {
    const term = normalizeTerm(word.term);
    if (term.length > 0) {
      seen.add(term);
    }
  }

  return [...seen].sort();
}
