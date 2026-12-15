import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowDownRight, ArrowUpRight, Download, Menu, X } from 'lucide-react'
import { PaperResume } from './PaperResume'
import { profile } from './profile'
import { runStory } from './story'
import { stops } from './switchPose'

const chapters = ['소개', '웹 개발', '모바일 개발', '성능 개선']
const nav = [
  ['experience', '경력'],
  ['web', '웹 프로젝트'],
  ['projects', '실무 프로젝트'],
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
          download="오성준_웹모바일_프론트엔드_이력서.pdf"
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
          <span>React</span> &nbsp;·&nbsp; React Native &nbsp;·&nbsp; TypeScript &nbsp;·&nbsp; React
          &nbsp;·&nbsp; React Native{' '}
        </div>
        <div className="ground" aria-hidden="true"></div>
        <div className="object" aria-hidden="true">
          <canvas className="sculpture" />
        </div>
        <div className="hero-copy">
          <div className="kicker">
            <span className="pip" aria-hidden="true" />
            FRONTEND DEVELOPER<span className="year"> / 2026</span>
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
            <strong>웹·모바일 개발자 오성준입니다.</strong>
            <br />
            React로 웹을, React Native로 앱을 만듭니다.
          </p>
          <div className="socials">
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a href={profile.velog} target="_blank" rel="noreferrer">
              Velog <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
        <article className="beat beat-web" aria-label="웹 프로젝트 소개" inert>
          <div className="kicker">02 &nbsp; / &nbsp; REACT &amp; TYPESCRIPT</div>
          <h2>
            Web<i>.</i>
          </h2>
          <h3>듣고 싶은 발표를 한눈에.</h3>
          <p>
            시간표에서 고른 세션을 장바구니와 동기화하고, 시간이 겹치면 바로 알려 주는 컨퍼런스 플래너를
            만들었습니다.
          </p>
          <a href="#project-conference">
            세션 플래너 체험하기 <ArrowDownRight aria-hidden="true" size={18} />
          </a>
        </article>
        <article className="beat beat-mobile" aria-label="모바일 프로젝트 소개" inert>
          <div className="kicker">03 &nbsp; / &nbsp; REACT NATIVE</div>
          <h2>
            Mobile<i>.</i>
          </h2>
          <h3>앱을 열지 않아도 출퇴근 기록이 남도록.</h3>
          <p>
            iOS와 Android에서 비콘 신호로 사무실 출입을 감지했습니다. 약 20명이 1년간 사용한 동안 누락과
            오탐이 없었습니다.
          </p>
          <a href="#project-beacon">
            자동 근태 관리 앱 보기 <ArrowDownRight aria-hidden="true" size={18} />
          </a>
        </article>
        <article className="beat beat-speed" aria-label="채팅 성능 개선" inert>
          <div className="kicker">04 &nbsp; / &nbsp; PERFORMANCE</div>
          <h2 aria-label="렌더링 시간 60% 단축">
            <span data-counter>60</span>
            <i>%</i>
          </h2>
          <h3>채팅 렌더링을 20ms에서 8ms로.</h3>
          <p>
            새 메시지가 올 때마다 기존 말풍선까지 다시 그리는 원인을 찾고, 각 말풍선이 필요한 상태만
            구독하도록 바꿨습니다.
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
