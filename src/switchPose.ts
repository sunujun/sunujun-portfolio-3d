// A shot is expressed in viewport fractions. Positive pitch exposes the top of the key.
const poses = [
  // t     x     y     pitch    yaw    roll   open   width   height  travel
  [0, 0.73, 0.487, 0.9, -0.6, 0.15, 0, 0.107, 0.154, 0],
  [0.078, 0.709, 0.475, 1.06, -0.25, 0.2, 0, 0.121, 0.184, 0.13],
  [0.147, 0.632, 0.475, 0.94, 0.27, 0.13, 0.17, 0.158, 0.224, 0],
  [0.23, 0.704, 0.487, 0.62, 0.59, -0.07, 0.67, 0.094, 0.144, 0],
  [0.356, 0.714, 0.498, 0.4, 1.07, -0.3, 0.91, 0.089, 0.128, 0],
  [0.457, 0.515, 0.5, 0.15, 1.74, -0.92, 1, 0.155, 0.27, 0],
  [0.556, 0.287, 0.5, 0.47, 2.05, -0.44, 1, 0.087, 0.129, 0],
  [0.694, 0.276, 0.496, 0.7, 2.75, -0.24, 0.94, 0.083, 0.126, 0],
  [0.79, 0.465, 0.474, 0.48, 3.97, 0.54, 0.63, 0.158, 0.25, 0],
  [0.871, 0.729, 0.49, 0.46, 5.48, 0.44, 0.31, 0.11, 0.16, 0],
  [0.962, 0.727, 0.485, 0.85, 5.86, 0.13, 0, 0.108, 0.158, 0.15],
  [1, 0.727, 0.485, 0.94, 5.96, 0.13, 0, 0.105, 0.157, 0],
]
export const clamp = (v: number) => Math.max(0, Math.min(1, v))
export const step = (from: number, to: number, p: number) => {
  const a = clamp((p - from) / (to - from))
  return a * a * (3 - 2 * a)
}
export const stops = [0, 0.29, 0.615, 0.94]
// Complete the chat counter before the final scene comes to rest.
export function renderSaving(progress: number) {
  return Math.round(60 * step(0.818, 0.927, progress))
}
export function reading(p: number) {
  return p < 0.15 ? 0 : p < 0.46 ? 1 : p < 0.788 ? 2 : 3
}
export function poseAt(progress: number) {
  const t = clamp(progress)
  const i = Math.max(0, poses.findIndex((p) => p[0] >= t) - 1)
  const a = poses[Math.max(0, i - 1)],
    b = poses[i],
    c = poses[i + 1],
    d = poses[Math.min(i + 2, poses.length - 1)]
  const u = (t - b[0]) / (c[0] - b[0])
  // Guard flat intervals so the assembled key never accidentally pulls apart.
  function sample(k: number) {
    const tangent = (v: number, w: number) => (v * w <= 0 ? 0 : (2 * v * w) / (v + w))
    const h = c[k] - b[k]
    const m0 = tangent(b[k] - a[k], h),
      m1 = tangent(h, d[k] - c[k])
    return b[k] + u * (m0 + u * (3 * h - 2 * m0 - m1 + u * (m0 + m1 - 2 * h)))
  }
  return {
    x: sample(1),
    y: sample(2),
    pitch: sample(3),
    yaw: sample(4),
    roll: sample(5),
    spread: clamp(sample(6)),
    width: sample(7),
    height: sample(8),
    press: sample(9),
  }
}
