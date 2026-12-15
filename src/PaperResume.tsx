import { useEffect, useState } from 'react'
import { ArrowDownRight, ArrowUp, ArrowUpRight, Check, Copy, Download, Github, Plus } from 'lucide-react'
import {
  companies,
  profile,
  projectFromHash,
  skills,
  webProjects,
  workProjects,
  type Project,
} from './profile'
import { ProjectIcon } from './ProjectIcon'
import { Planner } from './PlannerDemo'
import './paper.css'

function Chapter({ title, label }: { title: string; label: string }) {
  return (
    <div className="paper-heading">
      <h2>
        <span className="paper-label">{label}</span>
        <span className="paper-serif" aria-hidden="true">
          {title}
          <span>.</span>
        </span>
      </h2>
    </div>
  )
}

function Experience() {
  return (
    <section id="experience" className="paper-grid paper-career" aria-label="경력">
      <div className="paper-side">
        <Chapter title="Career" label="경력" />
        <p className="paper-total">총 {profile.total}</p>
      </div>
      <ol className="paper-roles">
        {companies.map((company) => (
          <li key={company.name}>
            <div className="paper-role-head">
              <h3>{company.name}</h3>
              <span className="paper-time">
                {company.dates} <span>{company.duration}</span>
              </span>
            </div>
            <p className="paper-position">{company.position}</p>
            <p className="paper-prose">{company.description}</p>
            <div className="paper-related">
              {company.projects.map((id) => (
                <a key={id} href={'#project-' + id}>
                  {workProjects.find((item) => item.id === id)!.title}
                  <ArrowDownRight aria-hidden="true" size={14} />
                </a>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function CaseStudy({ item, group }: { item: Project; group: 'projects' | 'web' }) {
  const isPlanner = item.id === 'conference'
  return (
    <>
      <details id={'project-' + item.id} className="paper-case">
        <summary
          onClick={(event) => {
            // A delayed toggle could otherwise clear a link followed just after closing.
            if (event.currentTarget.closest('details')?.open && location.hash === '#project-' + item.id)
              history.replaceState(history.state, '', '#' + group)
          }}
        >
          <ProjectIcon id={item.id} />
          <span>
            <span className="paper-name">
              {item.title} <small>{item.label}</small>
            </span>
            <span className="paper-summary">{item.headline}</span>
          </span>
          <Plus className="paper-toggle" size={23} strokeWidth={1.5} aria-hidden="true" />
        </summary>
        <div className="paper-case-body">
          <p className="paper-time">{item.period}</p>
          <p className="paper-prose">{item.summary}</p>
          {item.preview && (
            <a
              className="paper-preview"
              href={item.preview.src}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.title + ' 화면 크게 보기 (새 탭)'}
            >
              <img {...item.preview} loading="lazy" decoding="async" />
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          )}
          {isPlanner && <Planner />}
          <h4>맡은 일</h4>
          <p className="paper-prose">{item.work}</p>
          <h4>결과</h4>
          <p className="paper-prose">{item.result}</p>
          <ul className="paper-tools" aria-label="사용 기술">
            {item.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          {isPlanner && (
            <a
              className="paper-source"
              href="https://github.com/sunujun/oliveyoung-conf-2026-clone"
              target="_blank"
              rel="noopener noreferrer"
            >
              컨퍼런스 클론 소스 보기 <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
        </div>
      </details>
      {item.links && (
        <div className="paper-actions">
          <a
            className="paper-source"
            href={item.links.primary.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {item.links.primary.label} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a
            className="paper-source"
            href={item.links.source}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.title + ' GitHub 소스'}
          >
            <Github size={16} aria-hidden="true" /> GitHub 소스
          </a>
        </div>
      )}
    </>
  )
}

function SelectedWork() {
  useEffect(() => {
    function followProject() {
      const item = projectFromHash(location.hash)
      if (!item) return
      const target = document.getElementById('project-' + item.id)
      if (!(target instanceof HTMLDetailsElement)) return
      target.open = true
      target.querySelector('summary')?.focus({ preventScroll: true })
      target.scrollIntoView({ block: 'start', behavior: 'instant' })
    }
    followProject()
    window.addEventListener('hashchange', followProject)
    return () => window.removeEventListener('hashchange', followProject)
  }, [])

  return (
    <section className="paper-grid" aria-label="프로젝트">
      <div className="paper-side">
        <Chapter title="Projects" label="프로젝트" />
      </div>
      <div>
        <section id="projects" aria-label="앱 개발 실무">
          <h3 className="paper-category">앱 개발 실무</h3>
          {workProjects.map((item) => (
            <CaseStudy key={item.id} item={item} group="projects" />
          ))}
        </section>
        <section id="web" aria-label="웹 프로젝트">
          <h3 className="paper-category">웹 프로젝트</h3>
          {webProjects.map((item) => (
            <CaseStudy key={item.id} item={item} group="web" />
          ))}
        </section>
      </div>
    </section>
  )
}

function Background() {
  return (
    <section id="skills" className="paper-grid" aria-label="기술과 학력">
      <div className="paper-side">
        <Chapter title="Skills" label="기술과 학력" />
      </div>
      <div>
        <dl className="paper-skills">
          {skills.map(([group, ...items]) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>
                {items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
        <div className="paper-school">
          <h3>건국대학교</h3>
          <p>컴퓨터공학부 학사</p>
          <span className="paper-time">2017.03 — 2024.08</span>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [message, setMessage] = useState('')
  useEffect(() => {
    if (!message) return
    const timeout = window.setTimeout(() => setMessage(''), 3000)
    return () => window.clearTimeout(timeout)
  }, [message])

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setMessage('이메일 주소를 복사했습니다.')
    } catch {
      setMessage('이메일 주소를 선택해 직접 복사해 주세요.')
    }
  }

  return (
    <footer id="contact" aria-label="연락처">
      <div className="paper-contact">
        <Chapter title="Contact" label="연락처" />
        <div className="paper-email">
          <a href={'mailto:' + profile.email}>
            {profile.email}
            <ArrowUpRight aria-hidden="true" />
          </a>
          <button type="button" aria-label="이메일 주소 복사" title="이메일 주소 복사" onClick={copy}>
            {message === '이메일 주소를 복사했습니다.' ? <Check size={19} /> : <Copy size={19} />}
          </button>
          <span role="status">{message}</span>
        </div>
        <div className="paper-links">
          <a href={profile.resume} download="오성준_모바일_앱_개발자_이력서.pdf">
            이력서 다운로드 <Download size={17} aria-hidden="true" />
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <a href={profile.velog} target="_blank" rel="noopener noreferrer">
            Velog <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <div className="paper-colophon">
          <span>© 2026 Seongjun Oh</span>
          <a href="#intro">
            맨 위로 <ArrowUp size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}

export function PaperResume() {
  return (
    <div className="paper-resume">
      <Experience />
      <SelectedWork />
      <Background />
      <Contact />
    </div>
  )
}
