import { expect, it } from 'vitest'
import { renderToString } from 'react-dom/server'
import { App } from './App'
import { companies, profile, projects, webProjects, workProjects, projectFromHash, skills } from './profile'

it('renders all public resume essentials without client JavaScript', () => {
  const html = renderToString(<App />)
  for (const text of [
    '오성준',
    '모바일·웹 개발자',
    'FRONTEND DEVELOPER',
    'React Native로 앱을, React로 웹을 만듭니다.',
    '4년 2개월',
    '건국대학교',
    '컴퓨터공학부',
    'React Native',
    'TypeScript',
    'Zustand 구독 콜백',
    '회귀 테스트 4건',
    '15개 언어',
    '8명',
    'github.com/sunujun',
    'mailto:tiger8708@gmail.com',
    '/seongjun-oh-resume.pdf',
  ])
    expect(html).toContain(text)
  expect(html).not.toMatch(
    /올리브영|define:OMNI|oliveyoung\.tech|010[ -]?\d{4}|생년월일|이력서 \(6\)|\/Users\//i,
  )
})
it('puts mobile experience before web in navigation, projects and skills', () => {
  const html = renderToString(<App />)
  const nav = html.split('<nav ')[1].split('</nav>')[0]
  expect(nav).toContain('앱 개발 실무')
  expect(nav).toContain('href="#projects"')
  expect(nav).toContain('href="#web"')
  expect(nav.indexOf('href="#projects"')).toBeLessThan(nav.indexOf('href="#web"'))
  expect(html.indexOf('id="experience"')).toBeLessThan(html.indexOf('id="projects"'))
  expect(html.indexOf('id="projects"')).toBeLessThan(html.indexOf('id="web"'))
  expect(workProjects.slice(0, 3).map((p) => p.id)).toEqual(['haimdall', 'works', 'beacon'])
  expect(nav.indexOf('href="#project-agents"')).toBeGreaterThan(nav.indexOf('href="#projects"'))
  expect(nav.indexOf('href="#project-agents"')).toBeLessThan(nav.indexOf('href="#web"'))
  expect(skills.slice(0, 2).map(([group]) => group)).toEqual(['모바일', '네이티브'])
  expect(skills.at(-1)?.[0]).toBe('웹')
  expect(html).toContain('download="오성준_모바일_웹_프론트엔드_이력서.pdf"')
})

it('shows the AI workflow outside collapsed projects and separates chatbot design from automation', () => {
  const html = renderToString(<App />)
  const start = html.indexOf('id="project-agents"')
  expect(start).toBeGreaterThan(html.indexOf('id="project-mecute"'))
  expect(start).toBeLessThan(html.indexOf('id="web"'))
  const story = html.slice(start, html.indexOf('id="web"'))
  expect(story).not.toContain('<details')
  for (const text of [
    'Claude Code',
    '8명',
    'CLAUDE.md',
    'Git Worktree',
    'ESLint',
    '재시도',
    '리뷰',
    '우수 사례',
  ])
    expect(story).toContain(text)
  expect(html).toContain('챗봇 설계')
  expect(html).toContain('OpenAI API')
})

it('keeps production work and deployment details accessible on stable project links', () => {
  const html = renderToString(<App />)
  for (const [id, terms] of Object.entries({
    haimdall: ['15개 언어', '이수', '6종', 'ML Kit'],
    works: ['전후 30회씩', '100개', 'MMKV', 'FCM'],
    beacon: ['Three.js', 'Docker', 'Sentry', '4건'],
  })) {
    const entry = html.split('id="project-' + id + '"')[1].split('</details>')[0]
    for (const term of terms) expect(entry).toContain(term)
  }
})

it('shows the groupware responsibilities before expanding DoubleUWorks', () => {
  const html = renderToString(<App />)
  const entry = html.split('id="project-works"')[1].split('</details>')[0]
  const [summary, details] = entry.split('</summary>')
  expect(summary).toContain('그룹웨어')
  expect(summary).toContain('전자결재·근태·메일·인사')
  expect(summary).toContain('개발했습니다')
  expect(details).toContain('날짜·시간 선택기')
  expect(details).toContain('React Profiler')
  expect(details).toContain('actualDuration')
  expect(details).toContain('Android 14 에뮬레이터')
  expect(details).toContain('60회씩')
  expect(details).toContain('가상 메시지 100개')
  expect(details).toContain('27.16ms')
  expect(details).toContain('17.31ms')
  expect(details).toContain('Zustand 구독 콜백')
  expect(details.replaceAll('<!-- -->', '')).toContain('<th scope="row">50건</th><td>50회</td><td>1회</td>')
})

it('keeps detection, dispatch and attendance reconciliation separate', () => {
  const html = renderToString(<App />)
  const beacon = html.split('id="project-beacon"')[1].split('</details>')[0]
  expect(beacon).toContain('서버에 요청을 보내기 전')
  expect(beacon).toContain('모의 환경')
  expect(beacon).toContain('최종 근태 기록')
  expect(beacon).not.toMatch(/누락과 오탐은 각각 0건|감지 누락 0건/)
  expect(html).not.toMatch(/(?<![0-9.])20ms|렌더링 시간 60%|시간을 60%/)
})

it('links to GitHub and Velog in both the hero and contact section', () => {
  const html = renderToString(<App />)
  const hero = html.split('<section id="intro"')[1].split('</section>')[0]
  const contact = html.split('<footer id="contact"')[1].split('</footer>')[0]
  for (const section of [hero, contact]) {
    expect(section).toContain('href="https://github.com/sunujun"')
    expect(section).toContain('href="https://velog.io/@sunujun/posts"')
    expect(section).toContain('Velog')
  }
})
it('links every career entry to an existing project and covers every project', () => {
  expect(companies).toHaveLength(4)
  expect(workProjects).toHaveLength(7)
  expect(projects).toHaveLength(11)
  const ids = projects.map((p) => p.id)
  expect(new Set(ids).size).toBe(projects.length)
  expect(new Set(companies.flatMap((c) => c.projects))).toEqual(new Set(workProjects.map((p) => p.id)))
  for (const company of companies) expect(company.projects.length).toBeGreaterThan(0)
  expect(profile.total).toBe('4년 2개월')
})
it('shows dates for professional work only', () => {
  const html = renderToString(<App />)
  const web = html.split('id="web"')[1].split('id="skills"')[0]
  expect(web).not.toMatch(/class="paper-time">[^<]*\d{4}/)
  for (const item of webProjects) expect(item).not.toHaveProperty('period')
  for (const item of workProjects) {
    const detail = html.split('id="project-' + item.id + '"')[1].split('id="project-')[0]
    expect(item.period).toMatch(/\d{4}\.\d{2}/)
    expect(detail).toContain(item.period)
  }
})

it('resolves project deep links and ignores arbitrary fragments', () => {
  for (const item of projects) expect(projectFromHash('#project-' + item.id)).toBe(item)
  for (const hash of ['#experience', '#project-unknown', '#works', '#project-works-x', '#project-', '#%'])
    expect(projectFromHash(hash)).toBeUndefined()
})
it('exports unique anchors, every project title and a download link', () => {
  const html = renderToString(<App />)
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])
  expect(new Set(ids).size).toBe(ids.length)
  for (const id of ['intro', 'experience', 'projects', 'web', 'skills', 'contact']) expect(ids).toContain(id)
  for (const item of projects) {
    expect(ids).toContain('project-' + item.id)
    expect(html).toContain(item.title)
  }
  expect(html).toContain('download=')
  expect(html).toContain('https://github.com/sunujun')
})

it('includes Fold and preserves the session planner', () => {
  const html = renderToString(<App />)
  expect(webProjects.map((p) => p.id)).toEqual(['framepick', 'proofrun', 'conference', 'fold'])
  expect(html).toContain('href="#web"')
  expect(html).toContain('웹 프로젝트')
  expect(html).toContain('컨퍼런스 세션 플래너')
  expect(html).not.toMatch(/영화 검색|search-movie|교과 프로젝트/)
  expect(projectFromHash('#project-movie')).toBeUndefined()
  expect(html).toContain('캘린더 저장')
  expect(html).not.toMatch(/모바일 앱 개발자|MOBILE APP DEVELOPER|오성준_모바일_앱_개발자/)
})

it('features multilingual app work, AI code verification and measured chat rendering', () => {
  const html = renderToString(<App />)
  const intro = html.split('<section id="intro"')[1].split('</section>')[0]
  expect([...intro.matchAll(/<article class="beat beat-([^"]+)"/g)].map((match) => match[1])).toEqual([
    'mobile',
    'ai',
    'speed',
  ])
  expect(intro).toContain('4년 2개월')
  expect(intro).toContain('href="#project-haimdall"')
  expect(intro).toContain('href="#project-agents"')
  expect(intro).toContain('href="#project-works"')
  expect(intro).toContain('전자결재·근태·메일·인사')
  expect(intro).toContain('채팅 목록 평균 렌더링 시간 약 36% 단축')
  expect(intro).toContain('Android 에뮬레이터')
  expect(intro).not.toMatch(/fold/i)
})

it('keeps Fold and its links inside a regular, closed web project entry', () => {
  const html = renderToString(<App />)
  const web = html.split('id="web"')[1].split('id="skills"')[0]
  const fold = web.match(/<details id="project-fold" class="paper-case">([\s\S]*?)<\/details>/)?.[1]
  expect(fold).toBeDefined()
  expect(fold).toContain('src="/fold-board.jpg"')
  expect(fold).toContain('loading="lazy"')
  expect(fold).toContain('href="https://github.com/sunujun/fold-workspace/blob/main/docs/mobile-and-sync.md"')
  expect(fold).toContain('href="https://github.com/sunujun/fold-workspace"')
  expect(web).not.toContain('127.0.0.1')
})

it('links AI work to a separate personal project with reproducible, recorded recommendations', () => {
  const html = renderToString(<App />)
  const workflow = html.split('id="project-agents"')[1].split('id="web"')[0]
  expect(workflow).toContain('href="#project-proofrun"')
  expect(workflow).toContain('개인 프로젝트')
  expect(companies.flatMap((company) => company.projects)).not.toContain('proofrun')
  const entry = html.split('id="project-proofrun"')[1].split('id="project-')[0]
  for (const text of [
    'Proofrun',
    'Qwen3',
    'Python',
    'Orca',
    'Flow',
    '모델 평가실(Lab)',
    '수정 전',
    '수정 후',
    '통합 검사',
    '5개 실패',
    '142개 통과',
    '156개 통과',
    '로컬 실행 기록',
    '합성 예제 88건',
    '23건',
    '88건',
    'MLX',
  ])
    expect(entry).toContain(text)
  expect(entry).toContain('href="/proofrun.png"')
  expect(entry).toContain('href="https://github.com/sunujun/proofrun"')
  expect(entry).toContain('href="https://github.com/sunujun/proofrun/blob/main/docs/fold-workflow.md"')
  expect(entry).toContain(
    'href="https://github.com/sunujun/proofrun/blob/main/docs/measurements/synthetic-priority.csv"',
  )
  expect(entry.match(/aria-pressed="true"/g)).toHaveLength(1)
  expect(entry.match(/aria-pressed="false"/g)).toHaveLength(2)
  expect(entry).toContain('aria-live="polite"')
  expect(entry).not.toMatch(/카드 저장 성공|15% 늘었다면|실시간 추론/)
  expect(entry).not.toContain('정확도')
})

it('links Framepick from AI to a separate, inspectable web project', () => {
  const html = renderToString(<App />)
  const intro = html.split('<section id="intro"')[1].split('</section>')[0]
  expect(intro).not.toContain('Framepick')
  expect(companies.flatMap((company) => company.projects)).not.toContain('framepick')
  const workflow = html.split('id="project-agents"')[1].split('id="web"')[0]
  expect(workflow).toContain('href="#project-framepick"')
  const web = html.split('id="web"')[1].split('id="skills"')[0]
  const entry = web.split('<details id="project-framepick" class="paper-case">')[1]?.split('</details>')[0]
  expect(entry).toBeDefined()
  for (const text of [
    'Framepick',
    '개인 프로젝트',
    '개인 프로젝트 · 로컬 실험',
    '88%',
    '39.6%',
    'Qwen3-VL 4B',
    'MLflow',
    '동시 로드, 최대 메모리 11.37GiB, 8B 시작 1회, 50장 전체 170.98초',
    '즉시 교체, 최대 메모리 6.85GiB, 8B 시작 15회, 50장 전체 227.22초',
    '일괄 교체, 최대 메모리 6.87GiB, 8B 시작 1회, 50장 전체 166.30초',
    '평균 76.44초',
    '사람의 검수는 거치지 않았습니다',
    'href="/framepick-benchmark.csv" download="framepick-benchmark.csv"',
    '817개 도메인',
    '5겹 교차 검증',
    'Playwright',
    'SigLIP',
    '별도 표본',
    '31.7%',
    '7곳 중 2곳',
    'href="https://github.com/sunujun/framepick/tree/main/evaluation"',
  ]) {
    expect(entry).toContain(text)
  }
  expect(entry?.match(/aria-pressed="false"/g)).toHaveLength(2)
  expect(entry?.match(/aria-pressed="true"/g)).toHaveLength(1)
  expect(entry).toContain('aria-label="Framepick 화면 분류 실험 비교"')
  expect(entry).toContain('src="/framepick.png"')
  expect(entry).toContain('alt="음반 검색 화면과 AI가 목록으로 분류한 근거를 함께 보여 주는 Framepick"')
  expect(entry).toContain('loading="lazy"')
  expect(entry).toContain('width="2004"')
  expect(entry).toContain('height="1278"')
  expect(entry).toContain('href="https://github.com/sunujun/framepick/blob/main/docs/decisions.md"')
  expect(entry).toContain('href="https://github.com/sunujun/framepick"')
  expect(entry).not.toMatch(/localhost|\.npz|127\.0\.0\.1|file:\/\//)
})

it('separates the personal Fold workflow from job experience and qualifies the measurements', () => {
  const html = renderToString(<App />)
  const workflow = html.split('id="project-agents"')[1].split('id="web"')[0]
  expect(workflow).toContain('href="#project-fold"')
  expect(workflow).toContain('Orca')
  expect(companies.flatMap((c) => c.projects)).not.toContain('fold')
  const fold = html.split('<details id="project-fold"')[1].split('</details>')[0]
  for (const term of [
    'Orca',
    'Codex',
    'Proofrun',
    '개인 프로젝트',
    'Flow',
    '155개',
    '별도 복제본',
    '156개',
    'href="#project-proofrun"',
    '공개 버전',
    '161개',
    'Chromium',
    'WebKit',
    '4Mbps',
    '7회 중앙값',
    '1,192ms',
    '316ms',
    '73.5%',
    '50ms',
    '30ms',
    '11회 중앙값',
    '420ms',
    '6회에서 2회',
    'Android Chrome',
    '스와이프 3회',
  ])
    expect(fold).toContain(term)
  expect(fold).not.toContain('137개')
  expect(fold).toContain('<table')
  expect(fold).not.toMatch(/localhost|127\.0\.0\.1|192\.168\./)
})
