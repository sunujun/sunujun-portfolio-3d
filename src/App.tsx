import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowDownRight, ArrowUpRight, Download, Menu, X } from 'lucide-react'
import { PaperResume } from './PaperResume'
import { chatRender, profile } from './profile'
import { runStory } from './story'
import { stops } from './switchPose'

const chapters = ['소개', '다국어 앱 개발', 'AI 코드 검증', '채팅 목록 렌더링']
const nav = [
  ['experience', '경력'],
  ['projects', '앱 개발 실무'],
  ['project-agents', 'AI 활용'],
  ['web', '웹 프로젝트'],
  ['skills', '기술과 학력'],
  ['contact', '연락처'],
]
function Header() {
  const [menu, setMenu] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!menu) return
    const close = () => setMenu(false)
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        close()
        toggle.current?.focus()
      }
    }
    const outside = (e: PointerEvent) => {
      if (!(e.target as Element).closest('.masthead')) close()
    }
    window.addEventListener('keydown', esc)
    window.addEventListener('pointerdown', outside)
    window.addEventListener('resize', close)
    return () => {
      window.removeEventListener('keydown', esc)
      window.removeEventListener('pointerdown', outside)
      window.removeEventListener('resize', close)
    }
  }, [menu])
  return (
    <header
      className="masthead"
      data-menu={menu}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setMenu(false)
      }}
      onClick={(e) => {
        if ((e.target as Element).closest('a')) setMenu(false)
      }}
    >
      <div className="mast-inner">
        <a className="monogram" href="#intro" aria-label="오성준 홈">
          S<span>/</span>O<i>.</i>
        </a>
        <nav aria-label="섹션 이동" id="places">
          {nav.map(([id, label]) => (
            <a key={id} href={'#' + id}>
              {label}
            </a>
          ))}
        </nav>
        <a
          className="pdf"
          href={profile.resume}
          download="오성준_모바일_웹_프론트엔드_이력서.pdf"
          aria-label="이력서 다운로드"
        >
          이력서 <Download size={16} strokeWidth={1.7} aria-hidden="true" />
        </a>
        <button
          className="mobile-menu"
          ref={toggle}
          aria-controls="places"
          aria-expanded={menu}
          aria-label={menu ? '메뉴 닫기' : '메뉴 열기'}
          onClick={() => setMenu(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}
function Showreel() {
  const story = useRef<HTMLElement>(null)
  useEffect(() => runStory(story.current!), [])
  return (
    <section id="intro" ref={story} aria-label="오성준 소개">
      <div className="pin">
        <div className="wash" aria-hidden="true">
          <div className="frost" />
          <div className="midnight" />
        </div>
        <div className="ribbon" aria-hidden="true">
          <span>React Native</span> &nbsp;·&nbsp; Swift &nbsp;·&nbsp; Kotlin &nbsp;·&nbsp; React &nbsp;·&nbsp;
          TypeScript
        </div>
        <div className="ground" aria-hidden="true"></div>
        <div className="object" aria-hidden="true">
          <canvas className="sculpture" />
        </div>
        <div className="hero-copy">
          <div className="kicker">
            <span className="pip" aria-hidden="true" />
            FRONTEND DEVELOPER<span className="tenure"> / {profile.total}</span>
          </div>
          <h1 aria-label="Seongjun Oh">
            <span>
              Seong<em>j</em>un
            </span>{' '}
            <span>
              Oh<i>.</i>
            </span>
          </h1>
          <p>
            <strong>
              {profile.role} {profile.name}입니다.
            </strong>
            <br />
            React Native로 앱을, React로 웹을 만듭니다.
          </p>
          <div className="socials">
            <a className="case-link" href="#projects">
              앱 개발 실무 <ArrowDownRight size={15} aria-hidden="true" />
            </a>
            <a className="case-link" href="#project-agents">
              AI 코드 검증 <ArrowDownRight size={15} aria-hidden="true" />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a href={profile.velog} target="_blank" rel="noreferrer">
              Velog <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
        <article className="beat beat-mobile" aria-label="헤임달 다국어 앱 개발" inert>
          <div className="kicker">02 &nbsp; / &nbsp; iOS &amp; ANDROID</div>
          <h2>
            Mobile<i>.</i>
          </h2>
          <h3>15개 언어, 세 가지 입력 방식.</h3>
          <p>
            산업안전 앱 헤임달에 텍스트·음성·카메라 번역을 구현했습니다. 키보드 입력이 어려운 외국인 근로자도
            말하거나 사진을 찍어 번역할 수 있습니다.
          </p>
          <a href="#project-haimdall">
            헤임달 개발 과정 보기 <ArrowDownRight aria-hidden="true" size={18} />
          </a>
        </article>
        <article className="beat beat-ai" aria-label="AI 코드 검증 자동화" inert>
          <div className="kicker">03 &nbsp; / &nbsp; CLAUDE CODE</div>
          <h2>
            AI<i>.</i>
          </h2>
          <h3>팀원 8명이 도입한 코드 검증 자동화.</h3>
          <p>
            Claude Code에서 구현과 리뷰를 서로 다른 에이전트에 맡겼습니다. 타입 검사나 테스트에 실패하면 구현
            에이전트가 코드를 고치고 다시 검증합니다.
          </p>
          <a href="#project-agents">
            AI 활용 과정 보기 <ArrowDownRight aria-hidden="true" size={18} />
          </a>
        </article>
        <article className="beat beat-speed" aria-label="채팅 목록 렌더링" inert>
          <div className="kicker">04 &nbsp; / &nbsp; DOUBLEUWORKS</div>
          <h2 aria-label={`채팅 목록 평균 렌더링 시간 약 ${chatRender.reduction}% 단축`}>
            {chatRender.reduction}
            <i>%</i>
          </h2>
          <h3>채팅 목록의 렌더링 시간을 줄였습니다.</h3>
          <p>
            전자결재·근태·메일·인사와 실시간 채팅을 개발했습니다. Android 에뮬레이터에서 새 메시지를 추가할 때
            목록을 렌더링하는 시간이 평균 {chatRender.before}에서 {chatRender.after}로 줄었습니다.
          </p>
          <a href="#project-works">
            DoubleUWorks 자세히 보기 <ArrowDownRight aria-hidden="true" size={18} />
          </a>
        </article>
        <div className="meter" role="group" aria-label="소개 장면 이동">
          {stops.map((_, n) => (
            <button
              className="tick"
              key={n}
              data-frame={n}
              aria-label={chapters[n] + ' 장면으로 이동'}
              aria-current={!n ? 'step' : undefined}
            >
              <span>{'0' + (n + 1)}</span>
              <b />
            </button>
          ))}
        </div>
        <button type="button" className="scroll-prompt" aria-label="다음 장면으로">
          <span>SCROLL</span>
          <ArrowDown size={23} strokeWidth={1.45} />
        </button>
        <a className="to-paper" href="#experience">
          이력 바로 보기 <ArrowDownRight size={17} strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
export function App() {
  return (
    <>
      <a className="skip" href="#experience">
        이력 바로 보기
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Showreel />
        <PaperResume />
      </main>
    </>
  )
}
