import { expect, it } from 'vitest'
import { buildCalendar, choose, nextDayKST, talks } from './planner'

it('keeps the first talk on a conflict and allows changing it by deselecting', () => {
  const [a, b, c] = talks
  const first = choose([], a)
  expect(first.selection).toEqual([a])
  const failed = choose(first.selection, b)
  expect(failed.message).toContain('겹')
  expect(failed.selection).toEqual([a])
  expect(choose(failed.selection, a).selection).toEqual([])
  expect(choose(choose([a], a).selection, b).selection).toEqual([b])
  expect(choose([c], a).selection).toEqual([a, c])
})
it('allows adjacent talks but rejects partial overlaps', () => {
  const [a, b] = talks
  expect(choose([a], { ...b, start: a.end, end: '20:40' }).selection).toHaveLength(2)
  expect(choose([a], { ...b, start: '19:35', end: '20:15' }).selection).toEqual([a])
})
it('calculates the following date in Seoul around midnight and at the end of the year', () => {
  expect(nextDayKST(new Date('2026-12-30T14:59:59Z'))).toBe('2026-12-31')
  expect(nextDayKST(new Date('2026-12-30T15:00:00Z'))).toBe('2027-01-01')
})
it('exports only selected talks, preserving Korean text and UTC times on byte-limited calendar lines', () => {
  const cal = buildCalendar([talks[0], talks[2]], '2026-12-21', new Date('2026-12-01T12:00:00Z'))
  expect(cal.match(/BEGIN:VEVENT/g)).toHaveLength(2)
  expect(cal).toContain('DTSTART:20261221T100000Z')
  expect(cal).toContain('DTEND:20261221T104000Z')
  expect(cal).toContain(talks[0].title)
  expect(cal).not.toContain(talks[1].title)
  expect(cal).toContain('DTSTAMP:20261201T120000Z')
  for (const line of cal.split('\r\n')) expect(new TextEncoder().encode(line).length).toBeLessThanOrEqual(75)
})
