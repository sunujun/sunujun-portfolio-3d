export const talks = [
  { id: 'render', title: '웹 렌더링 최적화', start: '19:00', end: '19:40' },
  { id: 'native', title: '네이티브 모듈 설계', start: '19:00', end: '19:40' },
  { id: 'design', title: '디자인 시스템', start: '20:00', end: '20:40' },
  { id: 'keyboard', title: '키보드 접근성', start: '20:00', end: '20:40' },
]
export type Talk = (typeof talks)[number]

export function choose(selected: Talk[], talk: Talk) {
  if (selected.some((s) => s.id === talk.id))
    return { selection: selected.filter((s) => s.id !== talk.id), message: '선택을 해제했습니다.' }
  const conflict = selected.find((s) => s.start < talk.end && talk.start < s.end)
  if (conflict)
    return {
      selection: selected,
      message: `‘${conflict.title}’ 세션과 시간이 겹칩니다. 먼저 선택한 세션을 해제해 주세요.`,
    }
  return {
    selection: [...selected, talk].sort((a, b) => a.start.localeCompare(b.start)),
    message: `‘${talk.title}’ 세션을 담았습니다.`,
  }
}

export function nextDayKST(now: Date) {
  return new Date(now.getTime() + (24 + 9) * 3600_000).toISOString().slice(0, 10)
}

const utc = (d: Date) =>
  d
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z')
const escapeText = (value: string) => value.replace(/[\\,;]/g, '\\$&').replace(/\r?\n/g, '\\n')

// RFC 5545 §3.1 limits each physical line to 75 octets, including the continuation space.
function fold(line: string) {
  let bytes = 0,
    result = ''
  const encoder = new TextEncoder()
  for (const char of line) {
    const size = encoder.encode(char).length
    if (bytes + size > 75) {
      result += '\r\n '
      bytes = 1
    }
    bytes += size
    result += char
  }
  return result
}

export function buildCalendar(items: Talk[], date: string, now = new Date()) {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Seongjun Oh//Sessions//KO',
    'CALSCALE:GREGORIAN',
  ]
  for (const item of items) {
    const time = (clock: string) => utc(new Date(date + 'T' + clock + ':00+09:00'))
    lines.push(
      'BEGIN:VEVENT',
      'UID:' + item.id + '-' + date + '@sunujun-portfolio.vercel.app',
      'DTSTAMP:' + utc(now),
      'DTSTART:' + time(item.start),
      'DTEND:' + time(item.end),
      'SUMMARY:[데모] ' + escapeText(item.title),
      'DESCRIPTION:오성준 포트폴리오의 예시 일정입니다.',
      'END:VEVENT',
    )
  }
  return [...lines, 'END:VCALENDAR', ''].map(fold).join('\r\n')
}

export function downloadCalendar(items: Talk[], date: string) {
  if (!items.length || !date) return
  const blob = new Blob([buildCalendar(items, date)], { type: 'text/calendar;charset=utf-8' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = 'sessions-' + date + '.ics'
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(link.href), 1000)
}
