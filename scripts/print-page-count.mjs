/**
 * @param {number | null} pageCount
 * @returns {boolean}
 */
export function isPrintPageCountAllowed(pageCount) {
  return Number.isInteger(pageCount) && (pageCount === 1 || pageCount === 2)
}
