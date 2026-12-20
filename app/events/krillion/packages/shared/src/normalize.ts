import { MAX_ANSWER_LEN } from './constants.js';

/**
 * Normalizes a player answer or alias for bank lookup and deduplication:
 * NFKD decomposition, strip combining diacritics, lowercase, replace
 * non-letter/number characters with spaces, collapse whitespace, trim,
 * and truncate to MAX_ANSWER_LEN. Never throws.
 */
export function normalize(raw: string): string {
  try {
    if (typeof raw !== 'string') {
      return '';
    }

    const cleaned = raw
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    return cleaned.slice(0, MAX_ANSWER_LEN).trim();
  } catch {
    return '';
  }
}
