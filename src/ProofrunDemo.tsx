import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import './proofrun.css'

const reports = 'https://github.com/sunujun/proofrun/blob/main/docs/'

// Match the replay (runs #5, #6, then the temporary merge), not the later mobile release.
// Times are for the priority variant of Qwen3, from fold-recommendations.csv.
const runs = [
  {
    label: '수정 전',
    result: '5개 실패',
    total: '총 142개',
    observation: '창이 다시 활성화되고 네트워크도 복구되자, 첫 응답이 오기 전에 보드를 또 조회했습니다.',
    choice: '기능 오류 점검',
    ms: '409.17',
  },
  {
    label: '수정 후',
    result: '142개 통과',
    total: '동기화 수정본',
    observation:
      '진행 중인 조회를 두 이벤트가 공유하도록 바꾸자, 첫 응답이 최신일 때 요청 한 번으로 끝났습니다.',
    choice: '결과 재확인',
    ms: '412.07',
  },
  {
    label: '통합 검사',
    result: '156개 통과',
    total: '세 작업 통합본',
    observation:
      '두 에이전트가 수정한 검색과 목록을 동기화 코드와 합쳤습니다. 개별 검사에 있던 테스트가 모두 실행됐습니다.',
    choice: '결과 재확인',
    ms: '427.98',
  },
] as const

export function ProofrunDemo() {
  const [selected, select] = useState(0)
  return (
    <figure className="proofrun-demo">
      <figcaption>Fold에서 보드 조회가 겹치는 문제를 추적한 기록</figcaption>
      <div className="proofrun-options" role="group" aria-label="Fold 검증 단계">
        {runs.map(({ label }, index) => (
          <button key={label} type="button" aria-pressed={index === selected} onClick={() => select(index)}>
            {label}
          </button>
        ))}
      </div>
      <div className="proofrun-stages" aria-live="polite" aria-atomic="true">
        {runs.map((run, index) => (
          <div className="proofrun-stage" key={run.label} aria-hidden={selected !== index}>
            <div className="proofrun-count">
              <strong>{run.result}</strong>
              <span>{run.total} · Vitest</span>
            </div>
            <div className="proofrun-story">
              <div>{run.observation}</div>
              <div className="proofrun-choice">
                <span>Qwen3 추천</span>
                <strong>{run.choice}</strong>
                <span>{run.ms} ms</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="proofrun-foot">
        <span>로컬 실행 기록 · Qwen3 우선순위 설정의 처리 시간</span>
        <a href={reports + 'fold-workflow.md'} target="_blank" rel="noopener noreferrer">
          재현 과정 보기 <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </figure>
  )
}

export function ProofrunComparison() {
  return (
    <figure className="proofrun-comparison">
      <figcaption>기대한 조치와 일치한 추천 · 입력 조정에 쓰지 않은 합성 예제 88건</figcaption>
      {[23, 88].map((count, index) => (
        <div className="proofrun-row" key={count}>
          <span>{index ? '변경 후' : '변경 전'}</span>
          <span className="proofrun-track" aria-hidden="true">
            <span style={{ width: (count / 88) * 100 + '%' }} />
          </span>
          <strong>{count + '건'}</strong>
        </div>
      ))}
      <div className="proofrun-foot">
        <span>같은 Qwen3 모델에서 입력 구성과 지시문을 바꾼 결과입니다.</span>
        <a href={reports + 'measurements/synthetic-priority.csv'} target="_blank" rel="noopener noreferrer">
          예제별 결과 보기 <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </figure>
  )
}
