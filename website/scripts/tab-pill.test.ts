import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { glideDirection, pillBoxFromRects } from '../src/lib/tab-pill.ts'

describe('tab pill glide', () => {
  it('moves forward when the later choice is picked', () => {
    assert.equal(glideDirection(0, 1), 'forward')
    assert.equal(glideDirection(1, 3), 'forward')
  })

  it('moves back when an earlier choice is picked', () => {
    assert.equal(glideDirection(3, 0), 'back')
    assert.equal(glideDirection(2, 1), 'back')
  })

  it('stays still when the same choice is picked', () => {
    assert.equal(glideDirection(1, 1), 'none')
  })

  it('places the pill on the selected control', () => {
    assert.deepEqual(
      pillBoxFromRects(
        { left: 10, top: 20, width: 200, height: 60 },
        { left: 40, top: 28, width: 80, height: 44 },
      ),
      { left: 30, top: 8, right: 90, bottom: 8, width: 80, height: 44 },
    )
  })
})
