import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowDownRight, ArrowUpRight, Download, Menu, X } from 'lucide-react'
import { PaperResume } from './PaperResume'
import { profile } from './profile'
import { runStory } from './story'
import { stops } from './switchPose'

const chapters = ['소개', '모바일 개발', '채팅 성능 개선', '웹 프로젝트 Fold']
const nav = [
  ['experience', '경력'],
  ['projects', '앱 개발 실무'],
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
          download="오성준_모바일_앱_개발자_이력서.pdf"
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
          <span>React Native</span> &nbsp;·&nbsp; Swift &nbsp;·&nbsp; Kotlin &nbsp;·&nbsp; iOS &nbsp;·&nbsp;
          Android
        </div>
        <div className="ground" aria-hidden="true"></div>
        <div className="object" aria-hidden="true">
          <canvas className="sculpture" />
        </div>
        <div className="hero-copy">
          <div className="kicker">
            <span className="pip" aria-hidden="true" />
            MOBILE APP DEVELOPER<span className="tenure"> / {profile.total}</span>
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
            React Native로 iOS와 Android 앱을 만듭니다.
          </p>
          <div className="socials">
            <a className="app-link" href="#projects">
              앱 개발 실무 <ArrowDownRight size={15} aria-hidden="true" />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a href={profile.velog} target="_blank" rel="noreferrer">
              Velog <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
        <article className="beat beat-mobile" aria-label="모바일 프로젝트 소개" inert>
          <div className="kicker">02 &nbsp; / &nbsp; iOS &amp; ANDROID</div>
          <h2>
            Mobile<i>.</i>
          </h2>
          <h3>앱을 열지 않아도 출퇴근 기록이 남도록.</h3>
          <p>
            지오펜싱과 BLE 비콘으로 사무실 출입을 감지했습니다. 약 20명의 출퇴근 기록을 1년간 대조한 결과
            누락과 오탐은 0건이었습니다.
          </p>
          <a href="#project-beacon">
            자동 근태 관리 앱 보기 <ArrowDownRight aria-hidden="true" size={18} />
          </a>
        </article>
        <article className="beat beat-speed" aria-label="채팅 성능 개선" inert>
          <div className="kicker">03 &nbsp; / &nbsp; REACT NATIVE</div>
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
        <article className="beat beat-web" aria-label="웹 프로젝트 Fold" inert>
          <div className="kicker">04 &nbsp; / &nbsp; WEB · NEXT.JS</div>
          <h2>
            Fold<i>.</i>
          </h2>
          <h3>팀의 보드와 문서를 실시간으로.</h3>
          <p>
            팀원이 옮긴 카드를 바로 확인하고 회의 노트를 함께 편집하는 웹 앱입니다. 작업 1,000개 중 처음
            그리는 카드를 35개로 줄였습니다.
          </p>
          <a href="#project-fold">
            Fold 구현과 성능 개선 보기 <ArrowDownRight aria-hidden="true" size={18} />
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
