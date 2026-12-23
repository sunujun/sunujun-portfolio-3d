import { useState } from 'react'
import { ArrowUpRight, Download } from 'lucide-react'
import './framepick.css'

// public/framepick-benchmark.csv, same 50 inputs and token threshold in all three runs.
const trials = [
  {
    mode: '동시 로드',
    gib: 11.37,
    starts: 1,
    seconds: 170.98,
    label: '두 모델을 미리 준비하면',
    finding:
      '4B가 판단을 마치는 대로 8B에 바로 물어볼 수 있습니다. 대신 재검토 요청이 없을 때도 두 모델이 메모리를 함께 씁니다.',
  },
  {
    mode: '즉시 교체',
    gib: 6.85,
    starts: 15,
    seconds: 227.22,
    label: '한 장씩 바로 확인하려면',
    finding:
      '필요할 때마다 4B를 종료하고 8B를 불렀습니다. 메모리는 가장 적게 썼지만, 두 모델을 번갈아 띄우는 데만 총 65.37초가 걸렸습니다.',
  },
  {
    mode: '일괄 교체',
    gib: 6.87,
    starts: 1,
    seconds: 166.3,
    label: '여러 장을 한꺼번에 정리하려면',
    finding:
      '4B로 50장을 모두 분류한 뒤 4B를 종료했습니다. 따로 모아 둔 15장만 8B에 넘기니 모델을 한 번만 바꿔도 됐습니다.',
  },
] as const

export function FramepickDemo() {
  const [selected, setSelected] = useState(trials.length - 1)
  return (
    <figure className="fp-study" aria-label="Framepick 화면 분류 실험 비교">
      <figcaption>
        세 방식 모두 50장 중 44장 정답
        <span>행을 선택하면 차이를 볼 수 있습니다.</span>
      </figcaption>
      <div className="fp-grid fp-head" aria-hidden="true">
        <span>실행 방식</span>
        <span>최대 메모리</span>
        <span>8B 시작</span>
        <span>50장 전체</span>
      </div>
      <div className="fp-choices" role="group" aria-label="모델 실행 방식 선택">
        {trials.map(({ mode, gib, starts, seconds }, i) => (
          <button
            type="button"
            key={mode}
            className="fp-grid"
            aria-label={`${mode}, 최대 메모리 ${gib}GiB, 8B 시작 ${starts}회, 50장 전체 ${seconds.toFixed(2)}초`}
            aria-pressed={selected === i}
            onClick={() => setSelected(i)}
          >
            <span className="fp-model">{mode}</span>
            <span className="fp-memory">
              <i aria-hidden="true" style={{ width: (gib / trials[0].gib) * 100 + '%' }} />
              {gib.toFixed(2)}GiB
            </span>
            <span>{starts}회</span>
            <span>{seconds.toFixed(2)}초</span>
          </button>
        ))}
      </div>
      <p className="fp-reading" aria-live="polite" aria-atomic="true">
        {trials.map(({ mode, label, finding }, i) => (
          <span key={mode} aria-hidden={i !== selected}>
            <strong>{label}</strong>
            {finding}
          </span>
        ))}
      </p>
      <p className="fp-note">
        4B 단독으로는 42장을 맞혔습니다. 8B가 오답 4장을 바로잡았지만 정답 2장도 오답으로 바꿨습니다. 기준
        유형은 두 AI 에이전트가 미리 정했고 사람의 검수는 거치지 않았습니다. M2 Pro 32GiB에서 방식별로 한 번씩
        실행해 모델 서버의 물리 메모리와 시작부터 종료까지 걸린 시간을 쟀습니다.
      </p>
      <a className="fp-source" href="/framepick-benchmark.csv" download="framepick-benchmark.csv">
        익명 측정 기록 150건 (CSV) <Download size={15} aria-hidden="true" />
      </a>
    </figure>
  )
}

export function FramepickHistory() {
  return (
    <aside className="fp-history" aria-label="이전 분류기 실험">
      <p className="fp-note">
        <strong>앞선 분류기 실험</strong>에서는 집중 타이머를 대시보드로 오인하는 문제가 있었습니다. 재생
        버튼을 누르면 어느 영역이 바뀌는지 Playwright로 기록했습니다. 817개 도메인의 조작 정보와 SigLIP 이미지
        특징을 학습에 쓰고 도메인별로 5겹 교차 검증을 했습니다. 별도 표본에서 평균 분류 시간은 31.7% 줄었지만,
        설정 기능을 7곳 중 2곳에서만 찾아 기존 분류기를 유지했습니다.
      </p>
      <a
        className="fp-source"
        href="https://github.com/sunujun/framepick/tree/main/evaluation"
        target="_blank"
        rel="noopener noreferrer"
      >
        이전 실험 데이터와 재계산 코드 <ArrowUpRight size={15} aria-hidden="true" />
      </a>
    </aside>
  )
}
