import { describe, it, expect } from 'vitest'
import { poseAt, reading, stops } from './switchPose'
describe('scroll-driven key switch', () => {
  it('opens once on the right, travels to the left, then comes together again', () => {
    expect(poseAt(0).spread).toBe(0)
    expect(poseAt(0.3).x).toBeGreaterThan(0.6)
    expect(poseAt(0.6).x).toBeLessThan(0.38)
    expect(poseAt(0.6).spread).toBeGreaterThan(0.84)
    expect(poseAt(1).spread).toBe(0)
    expect(poseAt(0.6)).toEqual(poseAt(1 - 0.4))
  })
  it('clamps bounce and samples a continuous path going both ways', () => {
    expect(poseAt(-1)).toEqual(poseAt(0))
    expect(poseAt(1.1)).toEqual(poseAt(1))
    for (let i = 0; i <= 1000; i++) {
      const p = i / 1000,
        a = poseAt(p),
        b = poseAt(p + 0.001)
      expect(Math.abs(a.x - b.x)).toBeLessThan(0.01)
      expect(a.spread).toBeGreaterThanOrEqual(0)
      expect(a.spread).toBeLessThanOrEqual(1)
    }
  })
  it('offers one active reading point per chapter', () => {
    expect([0, 0.29, 0.61, 0.93].map(reading)).toEqual([0, 1, 2, 3])
  })
})

it('maps all scene links to their respective chapters in both directions', () => {
  expect(stops.map(reading)).toEqual([0, 1, 2, 3])
  expect([...stops].reverse().map(reading)).toEqual([3, 2, 1, 0])
})
