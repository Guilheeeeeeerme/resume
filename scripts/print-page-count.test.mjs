import test from 'node:test'
import assert from 'node:assert/strict'

import { isPrintPageCountAllowed } from './print-page-count.mjs'

test('rejects missing, non-positive, non-integer, and excessive page counts', () => {
  for (const pageCount of [null, 0, -1, 1.5, 3]) {
    assert.equal(isPrintPageCountAllowed(pageCount), false)
  }
})

test('accepts one or two pages', () => {
  assert.equal(isPrintPageCountAllowed(1), true)
  assert.equal(isPrintPageCountAllowed(2), true)
})
