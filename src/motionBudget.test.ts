import { expect, it } from 'vitest'
import { drawingArea, followScroll, mobileLayout, onTouch } from './motionBudget'
import { poseAt, step } from './switchPose'

it('leaves touch devices to the native scroller including landscape and tablets', () => {
  expect(onTouch(390, false)).toBe(true)
  expect(onTouch(1024, true)).toBe(true)
  expect(onTouch(1440, false)).toBe(false)
  expect(mobileLayout(844, 390)).toBe(false)
})

it('keeps a phone frame below 0.7 MP and preserves the desktop resolution', () => {
  const phone = drawingArea(390, 844, 3)
  expect(phone.ratio).toBeGreaterThanOrEqual(1.5)
  expect(phone.width * phone.height * phone.ratio ** 2).toBeLessThan(700000)
  expect(phone.height + phone.top).toBe(844)
  expect(drawingArea(1280, 800, 2)).toEqual({ width: 1280, height: 800, top: 0, ratio: 2260 / 1280 })
  expect(drawingArea(390, 844, 1).ratio).toBe(1)
})

it('crops only empty space above the mobile animation through every camera angle', () => {
  for (const [width, height] of [
    [320, 568],
    [390, 844],
    [430, 932],
    [600, 670],
    [760, 1024],
  ]) {
    const { top } = drawingArea(width, height, 3)
    for (let n = 0; n <= 500; n++) {
      const t = n / 500,
        p = poseAt(t),
        intro = 1 - step(0.025, 0.195, t),
        room = step(575, 760, height)
      const y = height * (0.695 - 0.024 * intro - 0.019 * room)
      const scale =
        Math.min(width * (0.142 + 0.027 * intro), height * (0.06 + 0.011 * room + 0.011 * intro)) *
        (0.99 + (0.42 * (p.width - 0.083)) / 0.075)
      // A sphere enclosing the rotating shell and base even at maximum spread.
      const radius = Math.hypot(1.57, 1.57, 1.5 + 1.8 * p.spread)
      const projected = (scale * radius * 19) / Math.sqrt(19 * 19 - radius * radius)
      expect(y - projected).toBeGreaterThan(top + 1)
    }
  }
})

it('fills gaps between touch events, settles promptly, and honors jumps and reversals', () => {
  let p = 0
  p = followScroll(p, 0.01, 16.667)
  expect(p).toBeGreaterThan(0.004)
  expect(p).toBeLessThan(0.01)
  expect(followScroll(p, 0, 16.667)).toBeLessThan(p)
  let q = 0
  for (let i = 0; i < 2; i++) q = followScroll(q, 0.01, 16.667 / 2)
  expect(q).toBeCloseTo(p, 4)
  for (let i = 0; i < 8; i++) p = followScroll(p, 0.01, 16.667)
  expect(p).toBe(0.01)
  expect(followScroll(0, 0.615, 16)).toBe(0.615)
  expect(followScroll(0.19, 0.24, 250)).toBe(0.24)
})
