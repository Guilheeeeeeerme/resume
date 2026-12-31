import test from 'node:test'
import assert from 'node:assert/strict'

import { isPrintPageCountAllowed } from './print-page-count.mjs'

// Spec §8: no fixed page cap — the formal résumé fits as many pages as it
// needs. Any integer ≥ 1 is allowed; missing/invalid counts are rejected.
test('rejects missing, non-positive, and non-integer page counts', () => {
  for (const pageCount of [null, undefined, NaN, 0, -1, -3, 1.5, 2.7, '2']) {
    assert.equal(isPrintPageCountAllowed(pageCount), false)
  }
})

test('accepts any integer page count ≥ 1', () => {
  for (const pageCount of [1, 2, 3, 5]) {
    assert.equal(isPrintPageCountAllowed(pageCount), true)
  }
})
