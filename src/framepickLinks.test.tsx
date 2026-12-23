import { renderToString } from 'react-dom/server'
import { expect, it } from 'vitest'
import documentSource from '../index.html?raw'
import { App } from './App'
import { projectFromHash, webProjects } from './profile'

it('keeps the app story first and points the AI section to the local Framepick comparison', () => {
  const html = renderToString(<App />)
  const workflow = html.split('id="project-agents"')[1].split('id="web"')[0]
  const shortcuts = [...workflow.matchAll(/href="#project-([^"]+)"/g)].map((match) => match[1])
  expect(shortcuts).toEqual(['framepick', 'proofrun', 'fold'])
  expect(workflow).toContain('Qwen 모델 교체로 최대 메모리 39.6% 절감')
  const project = projectFromHash('#project-framepick')
  expect(project).toBe(webProjects[0])
  const entry = html
    .split('<details id="project-framepick" class="paper-case">')[1]
    .split('id="project-proofrun"')[0]
  const summary = entry.split('</summary>')[0]
  expect(summary).toContain('88%')
  expect(summary).toContain('39.6%')
  expect(entry).toContain('개인 프로젝트 · 로컬 실험')
  expect(entry).toContain('공개 버전 개발 기록')
  expect(entry).toContain('공개 버전 GitHub 소스')
  expect(project?.result).toContain('평균 76.44초')
  expect(project?.result).toContain('50장 중 44장')
  expect(project?.headline).not.toContain('31.7%')
})

it('describes both app experience and personal AI tools when shared', () => {
  for (const attribute of ['name="description"', 'property="og:description"']) {
    const description = documentSource.split(attribute)[1].split('/>')[0]
    expect(description).toContain('그룹웨어')
    expect(description).toContain('Framepick')
    expect(description).toContain('Proofrun')
    expect(description.indexOf('그룹웨어')).toBeLessThan(description.indexOf('Framepick'))
  }
})
