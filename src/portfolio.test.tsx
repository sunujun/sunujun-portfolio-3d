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
    '20ms',
    '8ms',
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
  expect(workProjects.slice(0, 2).map((p) => p.id)).toEqual(['works', 'beacon'])
  expect(workProjects.at(-1)?.id).toBe('agents')
  expect(skills.slice(0, 2).map(([group]) => group)).toEqual(['모바일', '네이티브'])
  expect(skills.at(-1)?.[0]).toBe('웹')
  expect(html).toContain('download="오성준_모바일_웹_프론트엔드_이력서.pdf"')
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
  expect(projects).toHaveLength(9)
  const ids = projects.map((p) => p.id)
  expect(new Set(ids).size).toBe(projects.length)
  expect(new Set(companies.flatMap((c) => c.projects))).toEqual(new Set(workProjects.map((p) => p.id)))
  for (const company of companies) expect(company.projects.length).toBeGreaterThan(0)
  expect(profile.total).toBe('4년 2개월')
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
  expect(webProjects.map((p) => p.id)).toEqual(['conference', 'fold'])
  expect(html).toContain('href="#web"')
  expect(html).toContain('웹 프로젝트')
  expect(html).toContain('컨퍼런스 세션 플래너')
  expect(html).not.toMatch(/영화 검색|search-movie|교과 프로젝트/)
  expect(projectFromHash('#project-movie')).toBeUndefined()
  expect(html).toContain('캘린더 저장')
  expect(html).not.toMatch(/모바일 앱 개발자|MOBILE APP DEVELOPER|오성준_모바일_앱_개발자/)
})

it('opens with app experience, presents web skills, and closes with the chat improvement', () => {
  const html = renderToString(<App />)
  const intro = html.split('<section id="intro"')[1].split('</section>')[0]
  expect([...intro.matchAll(/<article class="beat beat-([^"]+)"/g)].map((match) => match[1])).toEqual([
    'mobile',
    'web',
    'speed',
  ])
  expect(intro).toContain('4년 2개월')
  expect(intro).toContain('href="#project-beacon"')
  expect(intro).toContain('href="#web"')
  expect(intro).toContain('href="#project-works"')
  expect(intro).toContain('data-counter')
  expect(intro).not.toMatch(/fold/i)
})

it('keeps Fold and its links inside a regular, closed web project entry', () => {
  const html = renderToString(<App />)
  const web = html.split('id="web"')[1].split('id="skills"')[0]
  const fold = web.match(/<details id="project-fold" class="paper-case">([\s\S]*?)<\/details>/)?.[1]
  expect(fold).toBeDefined()
  expect(fold).toContain('src="/fold-board.jpg"')
  expect(fold).toContain('loading="lazy"')
  expect(fold).toContain('href="https://github.com/sunujun/fold-workspace/blob/main/docs/debugging.md"')
  expect(fold).toContain('href="https://github.com/sunujun/fold-workspace"')
  expect(web).not.toContain('127.0.0.1')
})
