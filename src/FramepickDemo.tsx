import { useState } from 'react'
import './framepick.css'

// Recorded results from the same 50 captures. The automatic labels stayed unchanged.
const trials = [
  {
    label: '작업 목적 반영',
    model: 'v6',
    errors: 7,
    finding:
      '화면 배치에 조작 전후의 변화를 더했습니다. 계산기 5곳 중 3곳을 여전히 설정으로 잘못 분류했습니다.',
  },
  {
    label: '학습 자료 확대',
    model: 'v6.1',
    errors: 8,
    finding:
      '학습 화면을 222장에서 266장으로 늘렸더니 운율을 검색하는 화면까지 설정으로 잡혔습니다. 이 버전은 채택하지 않았습니다.',
  },
  {
    label: '계산·검색 구분',
    model: 'v6.2',
    errors: 4,
    finding:
      '계산·검색 입력을 따로 학습하자 계산기 5곳에서 오탐이 4건에서 0건으로 줄었습니다. 단어 검색 2곳 중 1곳은 여전히 설정으로 잡혔습니다.',
  },
] as const

export function FramepickDemo() {
  const [selected, change] = useState(2)
  const trial = trials[selected]
  return (
    <figure className="fp-study" aria-label="Framepick 설정 후보 비교">
      <figcaption>
        설정으로 잘못 분류한 화면 <span>같은 50곳 · 실측 기록</span>
      </figcaption>
      <div className="fp-choices" role="group" aria-label="실험 선택">
        {trials.map(({ label, model }, i) => (
          <button type="button" key={model} aria-pressed={selected === i} onClick={() => change(i)}>
            <small>{model}</small>
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <div className="fp-row">
          기존 v5
          <span>
            <i />
          </span>
          <strong>8건</strong>
        </div>
        <div className="fp-row fp-chosen">
          {trial.model}
          <span>
            <i style={{ width: (trial.errors / 8) * 100 + '%' }} />
          </span>
          <strong>{trial.errors}건</strong>
        </div>
        <p className="fp-reading">
          {trials.map(({ model, finding }, i) => (
            <span key={model} aria-hidden={i !== selected}>
              {finding}
            </span>
          ))}
        </p>
      </div>
      <p className="fp-note">설정 후보만 비교했습니다. 모든 버전에서 11건 중 7건을 찾고 4건을 놓쳤습니다.</p>
    </figure>
  )
}
