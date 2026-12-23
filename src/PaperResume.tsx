import { useEffect, useState } from 'react'
import { ArrowDownRight, ArrowUp, ArrowUpRight, Check, Copy, Download, Github, Plus } from 'lucide-react'
import {
  aiProject,
  appProjects,
  companies,
  profile,
  projectFromHash,
  chatRender,
  skills,
  webProjects,
  workProjects,
  type Project,
} from './profile'
import { FramepickDemo, FramepickHistory } from './FramepickDemo'
import { ProofrunComparison, ProofrunDemo } from './ProofrunDemo'
import { FoldResults } from './FoldResults'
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
  const isFramepick = item.id === 'framepick'
  const sourceLabel = isFramepick ? '공개 버전 GitHub 소스' : 'GitHub 소스'
  return (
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
        {!isPlanner && (
          <p className="paper-time">
            {item.period ?? (isFramepick ? '개인 프로젝트 · 로컬 실험' : '개인 프로젝트')}
          </p>
        )}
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
        <h4>{item.workLabel ?? '맡은 일'}</h4>
        <p className="paper-prose">{item.work}</p>
        {isFramepick && <FramepickDemo />}
        {item.id === 'proofrun' && <ProofrunDemo />}
        {item.readCounts && (
          <div className="read-check">
            <figure className="render-times">
              <figcaption>
                메시지 1건당 평균 렌더링 시간 <strong>약 {chatRender.reduction}% 단축</strong>
              </figcaption>
              <div>
                <span>개선 전</span>
                <i aria-hidden="true" />
                <b>{chatRender.before}</b>
              </div>
              <div>
                <span>개선 후</span>
                <i aria-hidden="true" style={{ width: 100 - chatRender.reduction + '%' }} />
                <b>{chatRender.after}</b>
              </div>
            </figure>
            <p className="check-note">
              Android 14 에뮬레이터에서 각 버전의 채팅 목록을 따로 실행했습니다. 가상 메시지 100개에 텍스트
              1개를 추가하는 과정을 버전별로 60회씩 반복했습니다. 입력 한 건마다 React Profiler의
              actualDuration을 합산해 평균을 냈습니다. 통신과 네이티브 화면 표시 시간은 제외했습니다.
            </p>
            <h4>여러 메시지의 읽음 상태를 한 번에 갱신</h4>
            <p className="paper-prose">
              읽음 정보가 한꺼번에 도착해도 메시지마다 상태를 갱신하고 있었습니다. 한 이벤트에 담긴 변경을
              모아 Zustand 스토어에 한 번만 반영하도록 바꿨습니다.
            </p>
            <table>
              <caption>읽음 이벤트 1건당 Zustand 구독 콜백 호출 횟수</caption>
              <thead>
                <tr>
                  <th scope="col">변경 메시지</th>
                  <th scope="col">개선 전</th>
                  <th scope="col">개선 후</th>
                </tr>
              </thead>
              <tbody>
                {item.readCounts.map(({ messages, before, after }) => (
                  <tr key={messages}>
                    <th scope="row">{messages}건</th>
                    <td>{before}회</td>
                    <td>{after}회</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="check-note">
              변경 전후 코드를 로컬에서 재검증했습니다. 대화방에 가상 메시지 100개를 넣고 각 조건을 전후
              30회씩 반복했습니다. 매번 최종 읽음 값이 일치했고 다른 대화방의 값은 유지됐습니다. 측정 대상은
              스토어 구독 콜백입니다.
            </p>
          </div>
        )}
        {item.operation && (
          <>
            <h4>{item.operation.title}</h4>
            <p className="paper-prose">{item.operation.text}</p>
          </>
        )}
        {item.id === 'fold' && <FoldResults />}
        <h4>{item.resultLabel ?? '결과'}</h4>
        <p className="paper-prose">{item.result}</p>
        {item.id === 'framepick' && <FramepickHistory />}
        {item.id === 'proofrun' && <ProofrunComparison />}
        <ul className="paper-tools" aria-label="사용 기술">
          {item.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        {item.service && (
          <a className="paper-source" href={item.service} target="_blank" rel="noopener noreferrer">
            {item.title} 서비스 소개 <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        )}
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
              aria-label={item.title + ' ' + sourceLabel}
            >
              <Github size={16} aria-hidden="true" /> {sourceLabel}
            </a>
          </div>
        )}
      </div>
    </details>
  )
}

function SelectedWork() {
  useEffect(() => {
    function followProject(event?: HashChangeEvent) {
      const item = projectFromHash(location.hash)
      if (!item) return
      const target = document.getElementById('project-' + item.id)
      if (!target) return
      if (target instanceof HTMLDetailsElement) {
        target.open = true
        if (event) target.querySelector('summary')?.focus({ preventScroll: true })
      }
      target.scrollIntoView({ block: 'start', behavior: 'instant' })
    }
    followProject()
    window.addEventListener('hashchange', followProject)
    return () => window.removeEventListener('hashchange', followProject)
  }, [])

  return (
    <>
      <section id="projects" className="paper-grid" aria-label="앱 개발 실무">
        <div className="paper-side">
          <Chapter title="Apps" label="앱 개발 실무" />
        </div>
        <div>
          {appProjects.map((item) => (
            <CaseStudy key={item.id} item={item} group="projects" />
          ))}
        </div>
      </section>
      <AiWorkflow />
      <section id="web" className="paper-grid" aria-label="웹 프로젝트">
        <div className="paper-side">
          <Chapter title="Web" label="웹 프로젝트" />
        </div>
        <div>
          {webProjects.map((item) => (
            <CaseStudy key={item.id} item={item} group="web" />
          ))}
        </div>
      </section>
    </>
  )
}

function AiWorkflow() {
  return (
    <section id="project-agents" className="paper-grid paper-ai" aria-label={aiProject.title}>
      <div className="paper-side">
        <Chapter title="AI" label="AI 활용" />
      </div>
      <div>
        <p className="paper-time">더블티 &nbsp; / &nbsp; {aiProject.period}</p>
        <h3>{aiProject.headline}</h3>
        <p className="paper-prose">{aiProject.summary}</p>
        <ol>
          {aiProject.steps.map(({ title, text }, i) => (
            <li key={title}>
              <span aria-hidden="true">0{i + 1}</span>
              <div>
                <h4>{title}</h4>
                <p className="paper-prose">{text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="paper-result">
          <Check size={19} strokeWidth={2.5} aria-hidden="true" />
          {aiProject.result}
        </p>
        <div className="paper-experiments">
          <h4>개인 프로젝트</h4>
          <a href="#project-framepick">
            <strong>Framepick</strong>
            <span>Qwen 모델 교체로 최대 메모리 39.6% 절감</span>
            <ArrowDownRight aria-hidden="true" size={18} />
          </a>
          <a href="#project-proofrun">
            <strong>Proofrun</strong>
            <span>Fold 검사 결과와 Qwen3 추천 비교</span>
            <ArrowDownRight aria-hidden="true" size={18} />
          </a>
          <a href="#project-fold">
            <strong>Fold</strong>
            <span>Orca에서 두 Codex 에이전트와 개발한 과정</span>
            <ArrowDownRight aria-hidden="true" size={18} />
          </a>
        </div>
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
          <a href={profile.resume} download="오성준_모바일_웹_프론트엔드_이력서.pdf">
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
