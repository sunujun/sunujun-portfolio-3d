import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'

it('recomputes the Framepick comparison from the 150 anonymized measurements', () => {
  const csv = readFileSync('public/framepick-benchmark.csv', 'utf8').trim()
  const [header, ...rows] = csv.split(/\r?\n/)
  expect(rows).toHaveLength(150)
  expect(csv).not.toMatch(/https?:|@|\/Users\/|localhost|127\.0\.0\.1|\.png|\.jpg/i)
  const columns = header.split(',')
  const records = rows.map((row) => {
    const values = row.split(',')
    expect(values).toHaveLength(columns.length)
    return Object.fromEntries(columns.map((key, i) => [key, values[i]]))
  })
  const results = ['cascade', 'lazy', 'queued'].map((mode) => {
    const run = records.filter((r) => r.model === mode)
    expect(new Set(run.map((r) => r.sample)).size).toBe(50)
    expect(run.filter((r) => r.first === r.label)).toHaveLength(42)
    expect(run.filter((r) => r.predicted === r.label)).toHaveLength(44)
    expect(run.filter((r) => r.first !== r.label && r.predicted === r.label)).toHaveLength(4)
    expect(run.filter((r) => r.first === r.label && r.predicted !== r.label)).toHaveLength(2)
    const reviewed = run.filter((r) => r.reviewed === 'True')
    expect(reviewed).toHaveLength(15)
    expect(reviewed).toEqual(run.filter((r) => Number(r.confidence) < 0.999))
    expect(run.filter((r) => r.batch_wall_ms)).toHaveLength(1)
    if (mode === 'queued') {
      const wait = reviewed.reduce((sum, r) => sum + Number(r.wait_ms), 0)
      expect((wait / reviewed.length / 1000).toFixed(2)).toBe('76.44')
    }
    return {
      predictions: run.map(({ sample, first, label, predicted, reviewed }) => [
        sample,
        first,
        label,
        predicted,
        reviewed,
      ]),
      peak: Math.max(...run.map((r) => Number(r.peak_mib))) / 1024,
      seconds: Number(run[0].batch_wall_ms) / 1000,
    }
  })
  for (const r of results.slice(1)) expect(r.predictions).toEqual(results[0].predictions)
  expect(results.map((r) => r.peak.toFixed(2))).toEqual(['11.37', '6.85', '6.87'])
  expect(results.map((r) => r.seconds.toFixed(2))).toEqual(['170.98', '227.22', '166.30'])
  expect(((1 - results[2].peak / results[0].peak) * 100).toFixed(1)).toBe('39.6')
})
