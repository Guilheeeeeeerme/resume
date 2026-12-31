/**
 * Spec §8: no fixed page cap — the formal print document fits as many pages
 * as its content needs. Any integer ≥ 1 is allowed; missing, non-positive,
 * and non-integer counts are rejected.
 *
 * @param {number | null} pageCount
 * @returns {boolean}
 */
export function isPrintPageCountAllowed(pageCount) {
  return Number.isInteger(pageCount) && pageCount >= 1
}
