import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import './proofrun.css'

// The first two synthetic inputs in Proofrun's advisor/evaluate.py share the same JS warning.
const cases = [
  {
    label: '카드 저장 성공',
    evidence: 'JavaScript 전송량 15% 증가',
    choice: '긴 목록에 쓰는 모듈이 초기 번들에 포함되는지 확인하세요.',
  },
  {
    label: '카드 저장 실패',
    evidence: '새 카드 저장 테스트 실패',
    choice: '실패한 기능 테스트부터 재현하세요.',
  },
] as const

export function ProofrunDemo() {
  const [selected, select] = useState(0)
  const { evidence } = cases[selected]
  return (
    <figure className="proofrun-demo">
      <figcaption>JavaScript 전송량이 15% 늘었다면, 무엇부터 확인할까요?</figcaption>
      <div className="proofrun-options" role="group" aria-label="새 카드 저장 테스트 결과 선택">
        {cases.map(({ label }, index) => (
          <button key={label} type="button" aria-pressed={index === selected} onClick={() => select(index)}>
            {label}
          </button>
        ))}
      </div>
      <dl aria-live="polite" aria-atomic="true">
        <div>
          <dt>모델에 전달한 문제</dt>
          <dd>{evidence}</dd>
        </div>
        <div>
          <dt>Qwen3 추천</dt>
          <dd className="proofrun-choice">
            {cases.map(({ choice }, index) => (
              <span key={choice} aria-hidden={selected !== index}>
                {choice}
              </span>
            ))}
          </dd>
        </div>
      </dl>
      <div className="proofrun-foot">
        <span>예제 데이터로 로컬에서 미리 실행한 결과입니다.</span>
        <a
          href="https://github.com/sunujun/proofrun/blob/main/advisor/evaluate.py"
          target="_blank"
          rel="noopener noreferrer"
        >
          평가 코드 보기 <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </figure>
  )
}
