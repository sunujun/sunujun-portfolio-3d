import { useEffect, useState } from 'react'
import { CalendarPlus, Check } from 'lucide-react'
import { type Talk, talks, choose, downloadCalendar, nextDayKST } from './planner'

export function Planner() {
  const [date, setDate] = useState('')
  const validDate = /^\d{4}-\d{2}-\d{2}$/.test(date) && date >= '2000-01-01' && date <= '2099-12-31'
  const [state, update] = useState<{ selection: Talk[]; message: string }>({ selection: [], message: '' })
  useEffect(() => {
    setDate(nextDayKST(new Date()))
  }, [])
  return (
    <section className="planner" aria-label="세션 플래너 체험">
      <div className="planner-head">
        <h3>내 시간표 만들기</h3>
        <label>
          예시 날짜{' '}
          <input
            type="date"
            value={date}
            min="2000-01-01"
            max="2099-12-31"
            onChange={(e) => setDate(e.target.value)}
          />
        </label>
      </div>
      <p>한국 시간 기준으로 한 시간대에 한 세션씩 선택하세요.</p>
      {Array.from(new Set(talks.map((t) => t.start)), (start) => (
        <fieldset key={start}>
          <legend>
            {start} – {talks.find((t) => t.start === start)!.end}
          </legend>
          <div className="choices">
            {talks
              .filter((t) => t.start === start)
              .map((t) => {
                const picked = state.selection.some((s) => s.id === t.id)
                return (
                  <button
                    key={t.id}
                    aria-pressed={picked}
                    onClick={() => update((old) => choose(old.selection, t))}
                  >
                    {t.title}
                    {picked && <Check size={15} aria-hidden="true" />}
                  </button>
                )
              })}
          </div>
        </fieldset>
      ))}
      <div className="planner-foot">
        <p role="status">
          {!validDate
            ? '2000년부터 2099년 사이의 날짜를 선택하세요.'
            : state.message || '선택하면 예시 일정 파일(.ics)을 받을 수 있습니다.'}
        </p>
        <button
          className="calendar-button"
          disabled={!state.selection.length || !validDate}
          onClick={() => downloadCalendar(state.selection, date)}
        >
          <CalendarPlus size={16} />
          캘린더 저장 ({state.selection.length})
        </button>
      </div>
    </section>
  )
}
