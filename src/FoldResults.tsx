// Each row has its own baseline. Keep the experiment conditions attached to the numbers.
const measurements = [
  ['모바일 LCP', '4Mbps · 7회 중앙값', '1,192ms', '316ms'],
  ['검색 결과 이동', '1,000건 · 11회 중앙값', '50ms', '30ms'],
  ['처음 그린 카드', '초기 보드 최적화 · 작업 1,000개', '1,000개', '35개'],
] as const

export function FoldResults() {
  return (
    <div className="read-check fold-results">
      <table>
        <caption>Fold 성능 측정 · 로컬 Chromium</caption>
        <thead>
          <tr>
            <th scope="col">측정 항목</th>
            <th scope="col">개선 전</th>
            <th scope="col">개선 후</th>
          </tr>
        </thead>
        <tbody>
          {measurements.map(([label, setup, before, after]) => (
            <tr key={label}>
              <th scope="row">
                {label}
                <small>{setup}</small>
              </th>
              <td>{before}</td>
              <td>{after}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="check-note">
        화면 폭에 맞는 배경을 미리 요청하고 영문 글꼴을 줄였습니다. 가장 큰 콘텐츠는 876ms 빨리 보였고 첫
        콘텐츠 표시(FCP)는 8ms 늦어졌습니다. 검색은 첫 항목에서 ↑를 눌러 마지막 결과로 이동할 때 두 번째
        애니메이션 프레임 콜백까지 측정했습니다.
      </p>
      <p className="check-note">
        통합 후 단위 테스트 161개와 Chromium 29개, WebKit 28개가 통과했습니다. Chromium 전용 터치 검사 1개는
        WebKit에서 제외했습니다.
      </p>
    </div>
  )
}
