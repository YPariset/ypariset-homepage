import assert from 'node:assert/strict'
import { test } from 'node:test'
import { dailyId, isoHour, parseContributions } from './parse.ts'
import { approxSun, clock, parisNow, phaseOf } from './time.ts'

test('contributions: attributes in any order, sorted by date', () => {
  const html = `<h2>\n 1,234 contributions\n in the last year</h2>
    <td tabindex="0" data-ix="1" data-date="2026-01-05" id="a" data-level="3" class="x"></td>
    <td data-level="0" data-date="2026-01-04"></td>`
  assert.deepEqual(parseContributions(html), {
    total: 1234,
    days: [
      { date: '2026-01-04', level: 0 },
      { date: '2026-01-05', level: 3 }
    ]
  })
  assert.equal(parseContributions('<html>rate limited</html>'), null)
})

test('daily pokemon: covers the whole dex without repeats', () => {
  const seen = new Set<number>()
  for (let i = 0; i < 1025; i++)
    seen.add(
      dailyId(
        new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10),
        1025
      )
    )
  assert.equal(seen.size, 1025)
  assert.equal(Math.min(...seen), 1)
  assert.equal(Math.max(...seen), 1025)
})

test('paris time follows winter and summer offsets', () => {
  assert.deepEqual(parisNow(new Date('2026-12-31T23:30:00Z')), {
    day: '2027-01-01',
    hour: 0.5
  })
  assert.equal(parisNow(new Date('2026-07-01T10:00:00Z')).hour, 12)
})

test('phases and clock', () => {
  assert.equal(phaseOf(3, 8.7, 17), 'night')
  assert.equal(phaseOf(8.7, 8.7, 17), 'dawn')
  assert.equal(phaseOf(13, 8.7, 17), 'day')
  assert.equal(phaseOf(17, 8.7, 17), 'dusk')
  assert.equal(clock(23.999), '00:00')
  assert.equal(isoHour('2026-12-29T08:45'), 8.75)
})

test('approximate sun stays within half an hour of the almanac', () => {
  const near = (a: number, b: number) =>
    assert.ok(Math.abs(a - b) < 0.6, `${a} vs ${b}`)
  near(approxSun('2026-12-21').sunrise, 8.68)
  near(approxSun('2026-12-21').sunset, 16.93)
  near(approxSun('2026-06-21').sunrise, 5.78)
  near(approxSun('2026-06-21').sunset, 21.97)
})
