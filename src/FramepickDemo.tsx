import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import './framepick.css'

// sunujun/framepick@7f340c5, evaluation/relations.csv. Only v6.2 and v8 ran in pairs.
const trials = [
  {
    model: 'v6.2',
    ms: 2104.76,
    calls: 17,
    correct: 39,
    label: '기본 모델',
    finding:
      '집중 타이머를 대시보드로 분류했습니다. 누적 기록 카드가 눈에 띄지만, 이 화면에서 주로 쓰는 기능은 시간을 재고 초기화하는 일입니다.',
  },
  {
    model: 'v8',
    ms: 1438.28,
    calls: 9,
    correct: 39,
    label: '첫 평가',
    finding:
      '타이머는 도구로 바로잡았습니다. 반면 두 분류기가 추천곡을 보고 게임 시작 화면을 목록으로 오인했고, 답이 같아 Qwen의 재검토를 건너뛰었습니다.',
  },
  {
    model: 'v8.1',
    ms: 1631.52,
    calls: 12,
    correct: 40,
    label: '같은 50곳 재검증',
    finding:
      '두 분류기의 답이 같아도 첫 판단이 불확실하면 Qwen에 다시 물었습니다. 세 곳을 더 검토해 v8이 목록으로 잘못 분류한 게임 시작 화면을 바로잡았습니다.',
  },
] as const

export function FramepickDemo() {
  const [selected, setSelected] = useState(trials.length - 1)
  return (
    <figure className="fp-study" aria-label="Framepick 화면 분류 실험 비교">
      <figcaption>
        웹사이트 50곳의 화면 분류
        <span>버전을 선택하면 판단 근거가 보입니다.</span>
      </figcaption>
      <div className="fp-grid fp-head" aria-hidden="true">
        <span>버전</span>
        <span>평균 시간(ms)</span>
        <span>Qwen 호출</span>
        <span>유형 정답</span>
      </div>
      <div className="fp-choices" role="group" aria-label="판단 근거를 볼 버전 선택">
        {trials.map(({ model, ms, calls, correct }, i) => (
          <button
            type="button"
            key={model}
            className="fp-grid"
            aria-label={`${model} 평균 분류 시간 ${ms}밀리초, Qwen 호출 ${calls}회, 대표 유형 50곳 중 ${correct}곳 정답`}
            aria-pressed={selected === i}
            onClick={() => setSelected(i)}
          >
            <span className="fp-model">{model}</span>
            <span className="fp-time">
              <i aria-hidden="true" style={{ width: (ms / trials[0].ms) * 100 + '%' }} />
              {ms.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </span>
            <span>{calls}회</span>
            <span>{correct}/50</span>
          </button>
        ))}
      </div>
      <p className="fp-reading" aria-live="polite" aria-atomic="true">
        {trials.map(({ model, label, finding }, i) => (
          <span key={model} aria-hidden={i !== selected}>
            <strong>
              {model} · {label}
            </strong>
            {finding}
          </span>
        ))}
      </p>
      <p className="fp-note">
        처음 보는 50곳에서 v6.2와 v8을 번갈아 실행했습니다. v8.1은 오답을 확인한 뒤 같은 화면으로 다시
        평가했습니다. 화면 수집과 Lighthouse 검사를 제외하고 Qwen 응답 캐시를 끈 상태로 분류 시간만 쟀습니다.
      </p>
      <a
        className="fp-source"
        href="https://github.com/sunujun/framepick/tree/main/evaluation"
        target="_blank"
        rel="noopener noreferrer"
      >
        평가 데이터와 재계산 코드 <ArrowUpRight size={15} aria-hidden="true" />
      </a>
    </figure>
  )
}
