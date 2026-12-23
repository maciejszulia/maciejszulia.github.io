import { test } from 'node:test'
import assert from 'node:assert/strict'
import { minutesUntil } from '../src/board.ts'

test('minutesUntil counts to the next occurrence, also past midnight', () => {
  assert.equal(minutesUntil('07:50', '07:49'), 1)
  assert.equal(minutesUntil('07:50', '07:50'), 24 * 60)
  assert.equal(minutesUntil('05:30', '23:00'), 390)
  assert.equal(minutesUntil('05:30', '05:31'), 24 * 60 - 1)
})
