import { distance } from 'fastest-levenshtein';

export interface BankMatchResult {
  answerId: string;
  method: 'exact' | 'fuzzy';
}

/**
 * Matches a normalized answer against an aliasNormalized -> answerId bank.
 * Exact match first, then bounded Levenshtein distance:
 * - length <= 3: exact only
 * - length 4..6: max 1 edit
 * - length >= 7: max 2 edits
 * Returns null if no match or if different answerIds tie at the best distance.
 */
export function matchBank(
  normalized: string,
  bank: Map<string, string>
): BankMatchResult | null {
  if (!normalized) {
    return null;
  }

  const exact = bank.get(normalized);
  if (exact !== undefined) {
    return { answerId: exact, method: 'exact' };
  }

  const len = normalized.length;
  if (len <= 3) {
    return null;
  }

  const maxEdits = len <= 6 ? 1 : 2;
  let bestDist = Infinity;
  let bestAnswerId: string | null = null;
  let ambiguous = false;

  for (const [alias, answerId] of bank.entries()) {
    const d = distance(normalized, alias);
    if (d > maxEdits) {
      continue;
    }

    if (d < bestDist) {
      bestDist = d;
      bestAnswerId = answerId;
      ambiguous = false;
    } else if (d === bestDist && answerId !== bestAnswerId) {
      ambiguous = true;
    }
  }

  if (bestAnswerId === null || ambiguous) {
    return null;
  }

  return { answerId: bestAnswerId, method: 'fuzzy' };
}
