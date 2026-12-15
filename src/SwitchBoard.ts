import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

const span = 2.72
const half = span / 2
const face = 0.115 / 2
const mounts = [-1.11, 1.11].flatMap((x) => [-1.11, 1.11].map((z) => [x, z]))

// Flat traces and silkscreen share a single texture. Positions use the same X/Z units as the hardware.
function solderMask() {
  const sheet = document.createElement('canvas')
  sheet.width = sheet.height = 1024
  const ctx = sheet.getContext('2d')!
  ctx.translate(512, 512)
  ctx.scale(1024 / span, 1024 / span)
  ctx.fillStyle = '#112b65'
  ctx.fillRect(-half, -half, span, span)
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  function via(x: number, z: number, r = 0.024) {
    for (const [radius, color] of [
      [r + 0.008, '#09183b'],
      [r, '#d6a450'],
      [0.6 * r, '#050e22'],
    ] as const) {
      ctx.fillStyle = color
      ctx.beginPath()
      ctx.arc(x, z, radius, 0, Math.PI * 2)
      ctx.fill()
    }
  }
  function trace(...path: number[]) {
    ctx.beginPath()
    ctx.moveTo(path[0], path[1])
    for (let i = 2; i < path.length; i += 2) ctx.lineTo(path[i], path[i + 1])
    ctx.lineWidth = 0.028
    ctx.strokeStyle = '#081d4c'
    ctx.stroke()
    ctx.lineWidth = 0.013
    ctx.strokeStyle = '#3865a5'
    ctx.stroke()
    via(path.at(-2)!, path.at(-1)!)
  }

  for (let i = 0; i < 4; i++) {
    ctx.save()
    ctx.rotate((i * Math.PI) / 2)
    for (let j = 0; j < 4; j++) {
      const x = 0.12 + j * 0.061
      const z = -0.82 + j * 0.077
      trace(x, -0.19, x, z + 0.29, x + 0.29, z, x + 0.6, z)
    }
    trace(0.015, -0.27, 0.015, -0.81, 0.17, -0.965, 0.55, -0.965)
    trace(-0.05, -0.25, -0.05, -0.9, 0.095, -1.045, 0.72, -1.045, 0.84, -1.165)
    trace(-0.14, -0.32, -0.14, -0.89, -0.32, -1.07, -0.32, -1.19)
    trace(-0.22, -0.35, -0.22, -0.79, -0.55, -1.12)
    for (let j = 0; j < 6; j++) via(-0.76 + j * 0.098, -1.258, 0.016)
    ctx.restore()
  }
  ctx.lineWidth = 0.006
  ctx.strokeStyle = '#c1d5ed'
  ctx.beginPath()
  ctx.arc(0, 0, 0.346, 0, Math.PI * 2)
  ctx.stroke()
  for (const [x, z] of mounts) {
    ctx.beginPath()
    ctx.arc(x, z, 0.17, 0, Math.PI * 2)
    ctx.stroke()
  }
  ctx.fillStyle = '#112b65'
  ctx.fillRect(-0.94, -0.96, 0.57, 0.39)
  ctx.fillRect(0.44, 0.56, 0.56, 0.32)
  ctx.strokeRect(-1.067, 0.327, 0.656, 0.656)
  ctx.fillStyle = '#ecf5ff'
  const print = (text: string, x: number, z: number, size: number) => {
    ctx.save()
    ctx.translate(x, z)
    ctx.scale(size / 100, size / 100)
    ctx.font = 'bold 100px monospace'
    ctx.fillText(text, 0, 0)
    ctx.restore()
  }
  print('S/O', -0.9, -0.73, 0.239)
  print('REV. 01', -0.888, -0.615, 0.084)
  print('SW–01', 0.477, 0.745, 0.146)
  print('+   D1   –', 0.48, 0.847, 0.08)
  print('U1', -1.236, 0.42, 0.089)
  print('R3', 0.94, -0.25, 0.08)
  print('C1', -0.51, 0.221, 0.076)
  const map = new THREE.CanvasTexture(sheet)
  map.anisotropy = 4
  map.colorSpace = THREE.SRGBColorSpace
  return map
}

function substrate() {
  const outline = new THREE.Shape()
  const r = 0.19
  const w = half - 0.008
  const k = w - r
  outline.moveTo(-k, -w)
  outline.lineTo(k, -w)
  outline.quadraticCurveTo(w, -w, w, -k)
  outline.lineTo(w, k)
  outline.quadraticCurveTo(w, w, k, w)
  outline.lineTo(-k, w)
  outline.quadraticCurveTo(-w, w, -w, k)
  outline.lineTo(-w, -k)
  outline.quadraticCurveTo(-w, -w, -k, -w)
  for (const [x, z] of [...mounts, [0, 0]]) {
    const hole = new THREE.Path()
    hole.absarc(x, -z, x === 0 ? 0.103 : 0.09, 0, Math.PI * 2, true)
    outline.holes.push(hole)
  }
  const geometry = new THREE.ExtrudeGeometry(outline, {
    depth: 2 * (face - 0.008),
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 2,
    curveSegments: 12,
  })
  geometry.rotateX(-Math.PI / 2).translate(0, 0.008 - face, 0)
  const { position, uv } = geometry.attributes
  for (let i = 0; i < position.count; i++) {
    uv.setXY(i, position.getX(i) / span + 0.5, 0.5 - position.getZ(i) / span)
  }
  return new THREE.Mesh(geometry, [
    new THREE.MeshStandardMaterial({ map: solderMask(), roughness: 0.41, metalness: 0.18 }),
    new THREE.MeshStandardMaterial({ color: 0x122457, roughness: 0.29, metalness: 0.34 }),
  ])
}

export function makeBoard(): THREE.Group {
  const board = new THREE.Group()
  board.name = 'S/O • PCB'
  board.add(substrate())

  const brass = new THREE.MeshStandardMaterial({ color: 0xffbe5a, metalness: 0.85, roughness: 0.28 })
  const tin = new THREE.MeshStandardMaterial({ color: 0xcdd4dc, metalness: 0.82, roughness: 0.3 })
  const graphite = new THREE.MeshStandardMaterial({ color: 0x131721, roughness: 0.58 })
  const ceramic = new THREE.MeshStandardMaterial({ color: 0x997462, roughness: 0.52 })
  const batches = new Map<THREE.Material, THREE.BufferGeometry[]>()
  function part(material: THREE.Material, geometry: THREE.BufferGeometry, x: number, y: number, z: number) {
    const list = batches.get(material) ?? []
    geometry.translate(x, y, z)
    list.push(geometry.index ? geometry.toNonIndexed() : geometry)
    batches.set(material, list)
  }
  function box(
    material: THREE.Material,
    x: number,
    z: number,
    width: number,
    depth: number,
    h: number,
    lift = 0,
    radius = 0,
  ) {
    const geometry = radius
      ? new RoundedBoxGeometry(width, h, depth, 1, radius)
      : new THREE.BoxGeometry(width, h, depth)
    part(material, geometry, x, face + h / 2 + lift, z)
  }
  // A turned profile gives the plated through-holes a bright bevel and a hollow interior.
  function ferrule(x: number, z: number, inner: number, outer: number, height: number) {
    const profile = [
      [outer, -height + 0.009],
      [outer, height - 0.009],
      [outer - 0.01, height],
      [inner + 0.012, height],
      [inner, height - 0.013],
      [inner, -height + 0.013],
      [inner + 0.012, -height],
      [outer - 0.01, -height],
      [outer, -height + 0.009],
    ]
    part(
      brass,
      new THREE.LatheGeometry(
        profile.map(([a, b]) => new THREE.Vector2(a, b)),
        36,
      ),
      x,
      0,
      z,
    )
  }
  for (const [x, z] of mounts) ferrule(x, z, 0.072, 0.136, 0.072)
  ferrule(0, 0, 0.086, 0.194, 0.083)
  for (let i = 0; i < 4; i++) {
    const arc = new THREE.RingGeometry(0.228, 0.306, 20, 1, (Math.PI * i) / 2 + 0.08, Math.PI / 2 - 0.16)
    part(brass, arc.rotateX(-Math.PI / 2), 0, face + 0.003, 0)
  }
  for (let i = -4; i <= 4; i++) {
    box(brass, i * 0.116, 1.214, 0.078, 0.242, 0.009, 0, 0.004)
    box(brass, i * 0.116, -1.23, 0.078, 0.146, 0.009, 0, 0.004)
  }

  const chipX = -0.739,
    chipZ = 0.655
  box(graphite, chipX, chipZ, 0.46, 0.46, 0.071, 0.014, 0.022)
  for (let i = -2; i <= 2; i++) {
    for (const side of [-1, 1]) {
      box(tin, chipX + i * 0.078, chipZ + side * 0.24, 0.038, 0.115, 0.033, 0, 0.007)
      box(tin, chipX + side * 0.24, chipZ + i * 0.078, 0.115, 0.038, 0.033, 0, 0.007)
    }
  }
  part(tin, new THREE.CylinderGeometry(0.02, 0.02, 0.002, 16), chipX - 0.156, face + 0.086, chipZ - 0.156)

  for (const [x, z, vertical] of [
    [0.7, -0.7, 0],
    [0.7, -0.55, 0],
    [1.02, -0.06, 1],
    [1.164, -0.06, 1],
    [-0.59, 0.065, 0],
    [-0.79, -0.3, 0],
    [-1.1, -0.51, 1],
    [0.795, 0.327, 0],
    [0.595, 0.327, 0],
  ]) {
    box(
      vertical ? ceramic : graphite,
      x,
      z,
      vertical ? 0.09 : 0.105,
      vertical ? 0.105 : 0.09,
      0.062,
      0,
      0.008,
    )
    for (const sign of [-1, 1]) {
      const offset = sign * 0.069
      box(
        tin,
        x + (vertical ? 0 : offset),
        z + (vertical ? offset : 0),
        vertical ? 0.096 : 0.043,
        vertical ? 0.043 : 0.096,
        0.066,
        0,
        0.009,
      )
    }
  }
  for (const [material, geometries] of batches) {
    const batch = mergeGeometries(geometries)
    board.add(new THREE.Mesh(batch, material))
    for (const geometry of geometries) geometry.dispose()
  }
  return board
}
