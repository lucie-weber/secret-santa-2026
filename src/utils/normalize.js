/**
 * Makes typed answers forgiving: ignores letter case, extra spaces and
 * leading/trailing whitespace, so "  Jingle   BELLS " equals "jingle bells".
 */
export function normalize(text) {
  return String(text).trim().toLowerCase().replace(/\s+/g, ' ')
}
