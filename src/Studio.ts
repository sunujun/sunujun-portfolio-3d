import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { makeBoard } from './SwitchBoard'
import { poseAt, step } from './switchPose'
import { drawingArea, mobileLayout } from './motionBudget'

const tau = Math.PI * 2
type Finish = T.MeshStandardMaterial
function mesh(parent: T.Object3D, geometry: T.BufferGeometry, material: T.Material, x = 0, y = 0, z = 0) {
  const obj = new T.Mesh(geometry, material)
  obj.position.set(x, y, z)
  parent.add(obj)
  return obj
}
function box(
  parent: T.Object3D,
  mat: T.Material,
  w: number,
  h: number,
  d: number,
  x: number,
  y: number,
  z: number,
  r = 0.025,
) {
  return mesh(parent, new RoundedBoxGeometry(w, h, d, r < 0.04 ? 1 : 2, r), mat, x, y, z)
}
function cylinder(g: T.Object3D, m: T.Material, r: number, h: number, x: number, y: number, z: number) {
  return mesh(g, new T.CylinderGeometry(r, r, h, r < 0.15 ? 20 : 40), m, x, y, z)
}
function ring(g: T.Object3D, m: T.Material, r: number, h: number, x: number, y: number, z: number) {
  const obj = mesh(g, new T.TorusGeometry(r, h, 8, 40), m, x, y, z)
  obj.rotation.x = Math.PI / 2
  return obj
}
function artwork(w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')!
  draw(ctx)
  const t = new T.CanvasTexture(canvas)
  t.colorSpace = T.SRGBColorSpace
  t.anisotropy = 8
  return t
}
function roughnessMap() {
  let seed = 16
  const raw = new Uint8Array(512 * 512)
  for (let i = 0; i < raw.length; i++) {
    seed = (seed * 16807) % 2147483647
    raw[i] = (seed >> 12) & 255
  }
  const map = new T.DataTexture(raw, 512, 512, T.RedFormat)
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.repeat.set(2.8, 2.8)
  map.magFilter = T.LinearFilter
  map.minFilter = T.LinearMipmapLinearFilter
  map.generateMipmaps = true
  map.needsUpdate = true
  return map
}
// Softboxes recorded as a floating-point lat/long panorama. The thin vertical
// strips produce travelling highlights in the polished spring and screws.
function lightTent(renderer: T.WebGLRenderer) {
  const w = 512,
    h = 256,
    pix = new Float32Array(w * h * 4)
  const panels = [
    [-0.62, 0.77, 0.31, 0.72, 0.44, 6.5, 1, 0.993, 0.98],
    [0.72, 0.72, -0.25, 0.45, 0.91, 4.3, 0.92, 0.975, 1],
    [-0.77, 0.02, -0.64, 0.16, 0.84, 6, 0.92, 0.96, 1],
    [0.87, 0.05, 0.5, 0.075, 0.65, 5.5, 1, 1, 1],
    [0.18, 0.03, 0.97, 0.54, 0.2, 1.9, 0.98, 1, 1],
    [0.12, -0.87, -0.49, 0.81, 0.15, 1.45, 0.76, 0.84, 1],
    [-0.28, 0.32, -0.95, 0.78, 0.11, 6.25, 1, 1, 1],
  ].map(([x, y, z, hw, hh, brightness, r, g, b]) => {
    const n = new T.Vector3(x, y, z).normalize(),
      v = new T.Vector3(n.z, 0, -n.x).normalize()
    const u = new T.Vector3().crossVectors(n, v)
    return { n, v, u, hw, hh, brightness, r, g, b }
  })
  const dir = new T.Vector3()
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      const o = 4 * (i + w * j),
        a = (i / w - 0.5) * tau,
        phi = (j / h - 0.5) * Math.PI
      dir.set(Math.cos(a) * Math.cos(phi), Math.sin(phi), Math.sin(a) * Math.cos(phi))
      const v = 0.105 + 0.115 * (1 + dir.y) + 0.078 * Math.cos(4 * a)
      pix[o] = v
      pix[o + 1] = v
      pix[o + 2] = v * 1.14
      pix[o + 3] = 1
      for (const p of panels) {
        const dot = dir.dot(p.n)
        if (dot < 0.32) continue
        const dx = Math.abs(dir.dot(p.v)) / (dot * p.hw),
          dy = Math.abs(dir.dot(p.u)) / (dot * p.hh)
        const f = (1 - step(0.87, 1.015, Math.max(dx, dy))) * p.brightness
        pix[o] += p.r * f
        pix[o + 1] += p.g * f
        pix[o + 2] += p.b * f
      }
    }
  const e = new T.DataTexture(pix, w, h, T.RGBAFormat, T.FloatType)
  e.mapping = T.EquirectangularReflectionMapping
  e.needsUpdate = true
  const pmrem = new T.PMREMGenerator(renderer)
  const m = pmrem.fromEquirectangular(e)
  e.dispose()
  pmrem.dispose()
  return m
}

// A stack of rounded profiles, including a shallow concave dish and the inside
// of the skirt. The legend follows the curvature rather than hovering above it.
function shellGeometry() {
  const pos: number[] = [],
    uv: number[] = [],
    indices: number[] = [],
    colors: number[] = []
  const loops: number[][] = []
  for (let i = 0; i <= 19; i++) {
    const t = (i + 0.002) / 19.002
    loops.push([1.161 * t, 1.335 + 0.085 * t * t, 0.264 * t, 1, 1])
  }
  for (let i = 1; i <= 14; i++) {
    const a = (i / 14) * 1.34
    loops.push([1.161 + 0.166 * Math.sin(a), 1.254 + 0.166 * Math.cos(a), 0.264 + 0.166 * Math.sin(a), 1, 0])
  }
  loops.push([1.521, 0.405, 0.354, 0.96, 0], [1.553, 0.237, 0.354, 0.875, 0], [1.56, 0.165, 0.355, 0.76, 0])
  for (let i = 1; i <= 8; i++) {
    const a = (i / 8) * Math.PI * 0.5
    loops.push([
      1.49 + 0.07 * Math.cos(a),
      0.165 - 0.07 * Math.sin(a),
      0.283 + 0.07 * Math.cos(a),
      0.76 - i * 0.043,
      0,
    ])
  }
  loops.push(
    [1.37, 0.095, 0.24, 0.35, 0],
    [1.34, 0.133, 0.24, 0.24, 0],
    [1.125, 1.14, 0.22, 0.15, 0],
    [0.003, 1.14, 0.001, 0.11, 0],
  )
  const seg = 16,
    edge = 24,
    perCorner = seg + edge,
    sides = 4 * perCorner
  loops.forEach(([r, h, corner, brightness, dish], li) => {
    for (let k = 0; k < 4; k++)
      for (let q = 0; q < perCorner; q++) {
        const angle = ((k + Math.min(1, q / seg)) * Math.PI) / 2,
          slide = Math.max(0, q - seg) / edge
        const x = (r - corner) * ([1, -1, -1, 1][k] + slide * [-2, 0, 2, 0][k]) + Math.cos(angle) * corner
        const z = (r - corner) * ([1, 1, -1, -1][k] + slide * [0, -2, 0, 2][k]) + Math.sin(angle) * corner
        const y = h - dish * (1 - (x * x + z * z) / (2 * r * r)) * (r / 1.161) ** 2 * 0.057
        pos.push(x, y, z)
        uv.push(0.5 + x / 3.18, 0.5 - z / 3.18)
        colors.push(brightness, brightness, brightness)
        if (li) {
          const a = (li - 1) * sides + k * perCorner + q,
            b = (li - 1) * sides + ((k * perCorner + q + 1) % sides)
          indices.push(a, b, a + sides, b, b + sides, a + sides)
        }
      }
  })
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  g.setIndex(indices)
  g.computeVertexNormals()
  return g
}
function legend(compact: boolean) {
  const size = compact ? 1024 : 1536
  return artwork(size, size, (ctx) => {
    ctx.scale(size / 1536, size / 1536)
    ctx.fillStyle = '#123cdb'
    ctx.fillRect(0, 0, 1536, 1536)
    ctx.translate(768, 768)
    ctx.scale(1.45, 1.45)
    ctx.strokeStyle = '#f8f8f2'
    ctx.lineWidth = 52
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.beginPath()
    ctx.moveTo(-162, -94)
    ctx.lineTo(-267, 0)
    ctx.lineTo(-162, 94)
    ctx.moveTo(162, -94)
    ctx.lineTo(267, 0)
    ctx.lineTo(162, 94)
    ctx.moveTo(63, -182)
    ctx.lineTo(-63, 182)
    ctx.stroke()
  })
}
function printPlate(g: T.Group, front: boolean) {
  const map = artwork(1024, 154, (c) => {
    c.fillStyle = 'white'
    c.font = '600 85px "Helvetica Neue",Arial,sans-serif'
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.fillText('S / O     —     0 1', 512, 77)
  })
  const ink = new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false, opacity: 0.8 })
  const tag = mesh(
    g,
    new T.PlaneGeometry(1.02, 0.153),
    ink,
    front ? -0.68 : 0.68,
    0.44,
    front ? 1.516 : -1.516,
  )
  tag.rotation.order = 'YXZ'
  tag.rotation.y = front ? 0 : Math.PI
  tag.rotation.x = -0.192
}
// Each part owns its geometries. The eight clear lid pieces share one material
// and move together, so the renderer can draw both sides in two passes total.
function batch(parent: T.Group) {
  const materials = new Map<T.Material, T.BufferGeometry[]>()
  for (const child of [...parent.children]) {
    if (!(child instanceof T.Mesh) || Array.isArray(child.material)) continue
    child.updateMatrix()
    const g = child.geometry
    g.applyMatrix4(child.matrix)
    if (!materials.has(child.material)) materials.set(child.material, [])
    materials.get(child.material)!.push(g)
    parent.remove(child)
  }
  for (const [m, gs] of materials) {
    if (gs.length === 1) {
      mesh(parent, gs[0], m)
      continue
    }
    // Three requires a uniform index mode. Only add indices in mixed batches,
    // keeping the spring's shared vertices and plain box batches intact.
    if (gs.some((g) => g.index)) {
      for (const g of gs) {
        if (!g.index) g.setIndex(Array.from({ length: g.attributes.position.count }, (_, i) => i))
      }
    }
    const result = mergeGeometries(gs)
    if (!result) throw new Error('Incompatible switch geometry')
    mesh(parent, result, m)
    for (const g of gs) g.dispose()
  }
}
function buildSwitch(scene: T.Scene, compact: boolean) {
  const rig = new T.Group()
  scene.add(rig)
  const bump = roughnessMap()
  const shell = new T.MeshPhysicalMaterial({
    map: legend(compact),
    metalness: 0.12,
    roughness: 0.36,
    specularIntensity: 0.36,
    bumpMap: bump,
    bumpScale: 0.0031,
    vertexColors: true,
    clearcoat: 0.08,
    clearcoatRoughness: 0.32,
  })
  const metal = (color: string, metalness = 0.8, roughness = 0.26): Finish =>
    new T.MeshStandardMaterial({ color, metalness, roughness })
  const chrome = metal('#e4ecff', 0.96, 0.17),
    steel = metal('#a1adc9', 0.89, 0.31),
    titanium = metal('#48516b', 0.89, 0.22)
  const gold = metal('#faa944', 0.9, 0.22),
    dark = metal('#101527', 0.23, 0.32),
    blue = metal('#1438d2', 0.24, 0.32)
  const white = metal('#ebece9', 0.09, 0.27),
    black = metal('#06091b', 0.11, 0.37)
  const lens = new T.MeshPhysicalMaterial({
    color: '#b1cdff',
    transparent: true,
    opacity: 0.29,
    metalness: 0.25,
    roughness: 0.11,
    clearcoat: 0.96,
    clearcoatRoughness: 0.1,
    side: T.DoubleSide,
    depthWrite: false,
  })
  const part = () => {
    const obj = new T.Group()
    rig.add(obj)
    return obj
  }
  const cap = part(),
    shaft = part(),
    cover = part(),
    coil = part(),
    tray = part(),
    foot = part(),
    board = makeBoard()
  rig.add(board)
  mesh(cap, shellGeometry(), shell)
  printPlate(cap, true)
  cylinder(cap, blue, 0.45, 0.89, 0, 0.64, 0)
  cylinder(cap, dark, 0.342, 0.02, 0, 0.198, 0)
  ring(cap, chrome, 0.39, 0.015, 0, 0.19, 0)
  box(shaft, blue, 0.92, 0.165, 0.92, 0, 0.0, 0, 0.072)
  box(shaft, white, 0.65, 0.5, 0.207, 0, 0.25, 0, 0.025)
  box(shaft, white, 0.207, 0.5, 0.65, 0, 0.25, 0, 0.025)
  cylinder(shaft, dark, 0.311, 0.21, 0, -0.168, 0)
  ring(shaft, chrome, 0.29, 0.034, 0, -0.198, 0)
  for (const s of [-1, 1]) {
    box(shaft, blue, 0.174, 0.32, 0.58, s * 0.485, -0.106, 0, 0.048)
    box(shaft, white, 0.09, 0.25, 0.32, s * 0.55, -0.085, 0)
  }
  // Clear switch lid with a central opening and inset retaining clips.
  for (const s of [-1, 1]) {
    box(cover, lens, 2.243, 0.32, 0.53, 0, -0.036, s * 0.856, 0.086)
    box(cover, lens, 0.53, 0.32, 1.227, s * 0.856, -0.036, 0, 0.065)
    box(cover, steel, 2.13, 0.056, 0.07, 0, -0.157, s * 1.078, 0.022)
    box(cover, chrome, 0.035, 0.036, 1.96, s * 1.088, -0.155, 0, 0.017)
    box(cover, titanium, 1.4, 0.063, 0.09, 0, 0.034, s * 0.689, 0.016)
    box(cover, steel, 0.062, 0.05, 1.39, s * 0.68, 0.035, 0)
    box(cover, chrome, 0.48, 0.205, 0.075, 0, -0.12, s * 1.106, 0.033)
    box(cover, dark, 0.27, 0.071, 0.03, 0, -0.12, s * 1.151, 0.01)
    for (const t of [-1, 1]) {
      cylinder(cover, steel, 0.117, 0.273, s * 0.876, -0.014, t * 0.875)
      cylinder(cover, chrome, 0.091, 0.031, s * 0.876, 0.129, t * 0.875)
      box(cover, titanium, 0.12, 0.012, 0.024, s * 0.876, 0.147, t * 0.875, 0.002).rotation.y =
        0.2 + s * t * 0.52
      box(cover, lens, 0.315, 0.365, 0.315, s * 0.88, -0.012, t * 0.88, 0.06)
    }
  }
  const pts: T.Vector3[] = []
  for (let i = 0; i <= 560; i++) {
    const t = i / 560,
      ang = t * tau * 9.45
    pts.push(new T.Vector3(0.314 * Math.cos(ang), t - 0.5, 0.314 * Math.sin(ang)))
  }
  mesh(coil, new T.TubeGeometry(new T.CatmullRomCurve3(pts), 350, 0.034, 8, false), chrome)
  ring(coil, chrome, 0.314, 0.034, 0, 0.5, 0)
  ring(coil, chrome, 0.314, 0.034, 0, -0.5, 0)
  box(tray, dark, 2.26, 0.184, 2.26, 0, -0.007, 0, 0.116)
  box(tray, titanium, 2.26, 0.056, 2.26, 0, -0.05, 0, 0.03)
  box(tray, black, 2.065, 0.07, 2.065, 0, 0.084, 0, 0.031)
  cylinder(tray, steel, 0.422, 0.1, 0, 0.144, 0)
  cylinder(tray, black, 0.287, 0.135, 0, 0.174, 0)
  ring(tray, gold, 0.368, 0.041, 0, 0.194, 0)
  for (const s of [-1, 1]) {
    for (const t of [-1, 1]) {
      box(tray, dark, 0.36, 0.265, 0.36, 0.85 * s, 0.179, 0.85 * t, 0.052)
      cylinder(tray, chrome, 0.071, 0.217, 0.85 * s, 0.266, 0.85 * t)
      cylinder(tray, titanium, 0.046, 0.017, 0.85 * s, 0.375, 0.85 * t)
    }
    box(tray, gold, 0.1, 0.33, 0.52, s * 0.68, 0.247, 0, 0.02).rotation.z = s * 0.18
    box(tray, gold, 0.045, 0.238, 0.32, s * 0.589, 0.48, 0, 0.02).rotation.z = -s * 0.33
    box(tray, steel, 1.22, 0.139, 0.12, 0, 0.157, 0.967 * s, 0.026)
    box(tray, gold, 0.373, 0.17, 0.045, s * 0.52, 0.024, 1.13, 0.01)
    cylinder(tray, gold, 0.06, 0.245, s * 0.48, -0.164, -s * 0.48)
    cylinder(tray, chrome, 0.07, 0.122, s * 0.52, -0.11, s * 0.49)
  }
  box(foot, titanium, 2.82, 0.239, 2.82, 0, 0, 0, 0.119)
  box(foot, chrome, 2.828, 0.125, 2.828, 0, 0.028, 0, 0.063)
  box(foot, dark, 2.757, 0.07, 2.757, 0, 0.108, 0, 0.035)
  box(foot, black, 2.6, 0.09, 2.6, 0, -0.12, 0, 0.045)
  for (const s of [-1, 1])
    for (const t of [-1, 1]) {
      cylinder(foot, chrome, 0.088, 0.07, s * 1.162, 0.145, t * 1.162)
      cylinder(foot, black, 0.133, 0.08, s * 1.105, -0.173, t * 1.105)
    }
  for (const g of [foot, tray, shaft, cover, coil]) batch(g)
  return { rig, cap, shaft, cover, coil, tray, board, foot }
}

export function createStudio(canvas: HTMLCanvasElement, compact = false) {
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' })
  renderer.setClearColor(0, 0)
  renderer.toneMapping = T.NeutralToneMapping
  renderer.toneMappingExposure = 0.92
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(25, 1, 0.1, 150)
  const env = lightTent(renderer)
  scene.environment = env.texture
  scene.environmentIntensity = 0.83
  const key = new T.DirectionalLight(0xfff9ee, 1.5)
  key.position.set(-4, 7, 3)
  scene.add(key)
  const rim = new T.DirectionalLight(0xb3ccff, 1.0)
  rim.position.set(4, 2, -3)
  scene.add(rim)
  const model = buildSwitch(scene, compact)
  const { rig, cap, shaft, coil, cover, tray, board, foot } = model
  let width = 0,
    height = 0,
    crop = 0,
    pixelRatio = 0
  function resize(w: number, h: number) {
    const area = drawingArea(w, h, window.devicePixelRatio || 1)
    if (width === w && height === h && pixelRatio === area.ratio) return
    width = w
    height = h
    crop = area.top
    pixelRatio = area.ratio
    canvas.style.top = crop + 'px'
    canvas.style.height = area.height + 'px'
    renderer.setDrawingBufferSize(w, area.height, pixelRatio)
  }
  function draw(t: number, dx = 0, dy = 0, p = poseAt(t)) {
    const small = mobileLayout(width, height)
    const k = p.spread
    const closedPress = p.press
    const intro = 1 - step(0.025, 0.195, t)
    const room = step(575, 760, height)
    const portraitScale = Math.min(
      width * (0.142 + 0.027 * intro),
      height * (0.06 + 0.011 * room + 0.011 * intro),
    )
    const scale = small
      ? portraitScale * (0.99 + (0.42 * (p.width - 0.083)) / 0.075)
      : Math.min(width * p.width, height * p.height * (1 - 0.141 * k))
    const x = small ? 0.5 + (p.x - 0.5) * 0.15 : p.x
    const y = small ? 0.695 - 0.024 * intro - 0.019 * room : p.y + 0.036 + 0.023 * k
    camera.position.z = 19
    camera.fov = (2 * Math.atan(height / (2 * 19 * scale)) * 180) / Math.PI
    camera.setViewOffset(width, height, width * (0.5 - x), height * (0.5 - y) + crop, width, height - crop)
    rig.rotation.set(p.pitch + dy, p.yaw + dx, p.roll + 0.35 * dx, 'ZXY')
    cap.position.y = 0.06 + 1.8 * k - closedPress
    cap.rotation.y = 0.13 * k
    shaft.position.y = 0.035 + 1.14 * k - closedPress
    cover.position.y = -0.116 + 0.63 * k
    tray.position.y = -0.504 - 0.67 * k
    board.position.y = -0.729 - 1.14 * k
    foot.position.y = -0.966 - 1.64 * k
    const coilTop = shaft.position.y - 0.182,
      coilBottom = tray.position.y + 0.193
    coil.position.y = (coilTop + coilBottom) / 2
    coil.scale.y = Math.max(0.1, coilTop - coilBottom)
    board.rotation.y = -k * 0.1
    foot.rotation.y = -k * 0.17
    cover.rotation.y = k * 0.05
    renderer.render(scene, camera)
  }
  function dispose() {
    const materials = new Set<T.Material>(),
      bitmaps = new Set<T.Texture>()
    scene.traverse((obj) => {
      if (obj instanceof T.Mesh) {
        obj.geometry.dispose()
        for (const m of [obj.material].flat()) materials.add(m)
      }
    })
    for (const m of materials) {
      for (const prop of Object.values(m)) if (prop instanceof T.Texture) bitmaps.add(prop)
      m.dispose()
    }
    bitmaps.forEach((t) => t.dispose())
    env.dispose()
    renderer.dispose()
  }
  return { draw, resize, dispose }
}
