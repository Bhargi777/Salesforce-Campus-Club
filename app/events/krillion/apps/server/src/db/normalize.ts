/**
 * Temporary mirror of Part A5 / M1 normalize() specification.
 * Once M1 publishes @krillion/shared, replace this with:
 *   import { normalize } from "@krillion/shared";
 */

export const MAX_ANSWER_LEN = 60;

export function normalize(raw: string): string {
  try {
    if (typeof raw !== "string") {
      return "";
    }

    const cleaned = raw
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .replace(/\s+/g, " ")
      .trim();

    return cleaned.slice(0, MAX_ANSWER_LEN).trim();
  } catch {
    return "";
  }
}
