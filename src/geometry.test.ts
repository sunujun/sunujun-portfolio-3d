import { afterEach, expect, it, vi } from 'vitest'
import { DoubleSide, Mesh, Scene } from 'three'
import { createStudio } from './Studio'

const { setDrawingBufferSize } = vi.hoisted(() => ({ setDrawingBufferSize: vi.fn() }))

// Only replace the GPU boundary. All meshes, material groups and indices are real.
vi.mock('three', async (original) => {
  const three = await original<typeof import('three')>()
  return {
    ...three,
    WebGLRenderer: class {
      setDrawingBufferSize = setDrawingBufferSize
      setClearColor() {}
      dispose() {}
    },
    PMREMGenerator: class {
      fromEquirectangular() {
        return new three.WebGLRenderTarget(1, 1)
      }
      dispose() {}
    },
  }
})

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

it('keeps the assembled switch within budget including both passes of the clear lid', () => {
  const ctx = new Proxy({}, { get: () => () => {} })
  vi.stubGlobal('document', { createElement: () => ({ getContext: () => ctx }) })
  const add = vi.spyOn(Scene.prototype, 'add')
  const studio = createStudio(document.createElement('canvas'))
  const scene = add.mock.instances[0]
  if (!(scene instanceof Scene)) throw new Error('Expected a switch scene')
  let calls = 0,
    vertices = 0,
    triangles = 0,
    lenses = 0
  scene.traverse((part) => {
    if (!(part instanceof Mesh)) return
    const { geometry, material } = part
    const double = material.transparent && material.side === DoubleSide && !material.forceSinglePass
    if (double) lenses++
    const passes = double ? 2 : 1
    const positions = geometry.attributes.position.count
    calls += (Array.isArray(material) ? geometry.groups.length : 1) * passes
    vertices += positions
    triangles += ((geometry.index?.count ?? positions) / 3) * passes
  })
  studio.dispose()
  expect.soft(lenses).toBe(1)
  expect.soft(calls).toBeLessThanOrEqual(34)
  expect.soft(vertices).toBeLessThanOrEqual(88_000)
  expect.soft(triangles).toBeLessThanOrEqual(53_000)
})

it('does not reallocate the canvas when just the browser toolbar changes', () => {
  const ctx = new Proxy({}, { get: () => () => {} })
  vi.stubGlobal('document', { createElement: () => ({ getContext: () => ctx, style: {} }) })
  vi.stubGlobal('window', { devicePixelRatio: 3 })
  const canvas = document.createElement('canvas')
  const studio = createStudio(canvas)
  for (let i = 0; i < 120; i++) studio.resize(390, 844)
  expect(setDrawingBufferSize).toHaveBeenCalledTimes(1)
  expect(setDrawingBufferSize).toHaveBeenCalledWith(390, 659, 1.5)
  expect(canvas.style.top).toBe('185px')
  studio.resize(844, 390)
  expect(canvas.style.top).toBe('0px')
  expect(setDrawingBufferSize).toHaveBeenCalledTimes(2)
  studio.dispose()
})

it.each([
  { compact: true, size: 1024 },
  { compact: false, size: 1536 },
])('sizes the keycap artwork once for a $size px texture', ({ compact, size }) => {
  const ctx = new Proxy({}, { get: () => () => {} })
  const surfaces: HTMLCanvasElement[] = []
  vi.stubGlobal('document', {
    createElement: () => {
      const surface = { getContext: () => ctx } as unknown as HTMLCanvasElement
      surfaces.push(surface)
      return surface
    },
  })
  const studio = createStudio(document.createElement('canvas'), compact)
  // The board has a separate 1024 px texture for fine traces.
  const squares = surfaces.filter((s) => s.width && s.width === s.height)
  expect(squares.map((s) => s.width).sort()).toEqual([1024, size])
  studio.dispose()
})
