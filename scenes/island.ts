import * as THREE from 'three'
import { box, dragToTurn, mat, mesh, random, stage } from './kit'

export type Spot = 'pokezoo' | 'watchanything' | 'villa'
type LabelPosition = { x: number; y: number; behind: boolean }

const clamp = THREE.MathUtils.clamp
const smooth = THREE.MathUtils.smoothstep

function terrain() {
  const g = new THREE.Group()
  const rand = random(7)
  // Bord irrégulier partagé par l'herbe, le sable et la roche.
  const sides = 44
  const wobble = Array.from(
    { length: sides },
    (_, i) =>
      1 +
      0.05 * Math.sin((i / sides) * Math.PI * 6 + 1) +
      0.035 * Math.sin((i / sides) * Math.PI * 14) +
      (rand() - 0.5) * 0.03
  )
  const slab = (
    top: number,
    bottom: number,
    h: number,
    y: number,
    color: string
  ) => {
    const geo = new THREE.CylinderGeometry(top, bottom, h, sides, 1)
    const p = geo.attributes.position
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i)
      const z = p.getZ(i)
      if (Math.hypot(x, z) < 0.01) continue
      const a = Math.atan2(z, x) + Math.PI
      const k = wobble[Math.round((a / (2 * Math.PI)) * sides) % sides]
      p.setX(i, x * k)
      p.setZ(i, z * k)
    }
    geo.computeVertexNormals()
    g.add(mesh(geo, mat(color), 0, y))
  }
  slab(5.0, 5.15, 0.4, -0.2, '#7fb457')
  slab(5.5, 5.7, 0.3, -0.42, '#ecd3a0')
  slab(5.6, 3.9, 1.5, -1.3, '#a98467')
  slab(3.9, 1.2, 1.8, -2.9, '#8a6a55')

  const path = mat('#ecd3a0')
  const steps: [number, number][] = [
    [-2.1, 1.5],
    [-1.4, 1.75],
    [-0.7, 1.8],
    [0, 1.6],
    [0.6, 1.2],
    [1.0, 0.6],
    [0.7, -0.1],
    [0.3, -0.7],
    [-0.1, -1.3],
    [-0.4, -1.9]
  ]
  for (const [x, z] of steps) {
    const s = mesh(
      new THREE.CylinderGeometry(0.24, 0.26, 0.05, 7),
      path,
      x,
      0.02,
      z
    )
    s.rotation.y = x * 3
    g.add(s)
  }

  const trunk = mat('#7a5a44')
  const leaves = [mat('#4d8f4a'), mat('#5da353'), mat('#3f7d48')]
  const trees: [number, number, number][] = [
    [-4.1, -0.7, 1],
    [-3.5, -1.7, 1.25],
    [-2.6, -2.7, 1.05],
    [-1.9, -3.7, 0.9],
    [3.9, -1.5, 1],
    [3.2, -2.9, 1.2],
    [4.3, 1.1, 0.7],
    [1.6, 3.9, 0.75],
    [-0.5, 4.2, 0.65]
  ]
  trees.forEach(([x, z, s], i) => {
    const tree = new THREE.Group()
    tree.add(
      mesh(new THREE.CylinderGeometry(0.09, 0.13, 0.7, 6), trunk, 0, 0.35)
    )
    for (let k = 0; k < 3; k++)
      tree.add(
        mesh(
          new THREE.ConeGeometry(0.62 - k * 0.15, 0.8, 7),
          leaves[i % 3],
          0,
          0.85 + k * 0.45
        )
      )
    tree.position.set(x, 0, z)
    tree.scale.setScalar(s)
    tree.rotation.y = i
    g.add(tree)
  })
  const rock = mat('#9a9a9c')
  for (const [x, z, s] of [
    [4.7, -0.3, 0.35],
    [-4.9, 1.0, 0.3],
    [2.7, 4.4, 0.35],
    [0.9, -4.7, 0.4]
  ])
    g.add(mesh(new THREE.DodecahedronGeometry(s, 0), rock, x, 0, z))
  return g
}

/** L'enclos du Pokezoo, avec ses créatures inventées. */
function zoo() {
  const g = new THREE.Group()
  const wood = mat('#c99a6b')
  const R = 1.55
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2
    if (i === 1 || i === 2) continue // entrée
    g.add(box(0.09, 0.5, 0.09, wood, Math.cos(a) * R, 0.25, Math.sin(a) * R))
    if (i === 15 || i === 0) continue
    const b = a + Math.PI / 16
    const rail = box(
      0.6,
      0.06,
      0.05,
      wood,
      Math.cos(b) * R * 0.98,
      0.36,
      Math.sin(b) * R * 0.98
    )
    rail.rotation.y = -b + Math.PI / 2
    g.add(rail)
  }
  const pond = mesh(
    new THREE.CylinderGeometry(0.5, 0.5, 0.04, 14),
    mat('#5fb4d6', { roughness: 0.2 }),
    -0.6,
    0.02,
    -0.5
  )
  g.add(pond)

  const eye = new THREE.MeshBasicMaterial({ color: '#1c1c28' })
  const critters = [
    { color: '#f4c33d', x: 0.55, z: 0.45, s: 1, ears: 'long' },
    { color: '#ef7a5a', x: -0.45, z: 0.65, s: 0.85, ears: 'round' },
    { color: '#6bbfb0', x: 0.35, z: -0.6, s: 1.1, ears: 'horn' }
  ].map((c, i) => {
    const b = new THREE.Group()
    const skin = mat(c.color, { flatShading: false })
    const body = mesh(new THREE.SphereGeometry(0.27, 18, 14), skin, 0, 0.27)
    body.scale.set(1, 0.95, 0.92)
    b.add(body)
    for (const side of [-1, 1]) {
      b.add(
        mesh(
          new THREE.SphereGeometry(0.035, 8, 8),
          eye,
          side * 0.1,
          0.33,
          0.235
        )
      )
      b.add(
        mesh(
          new THREE.SphereGeometry(0.08, 8, 8),
          skin,
          side * 0.13,
          0.05,
          0.08
        )
      )
      if (c.ears === 'long') {
        const ear = mesh(
          new THREE.ConeGeometry(0.065, 0.36, 8),
          skin,
          side * 0.14,
          0.62,
          0
        )
        ear.rotation.z = -side * 0.3
        b.add(ear)
      }
      if (c.ears === 'round')
        b.add(
          mesh(new THREE.SphereGeometry(0.1, 10, 8), skin, side * 0.18, 0.5, 0)
        )
    }
    if (c.ears === 'horn')
      b.add(
        mesh(
          new THREE.ConeGeometry(0.06, 0.22, 7),
          mat('#f7ecd2'),
          0,
          0.62,
          0.06
        )
      )
    b.position.set(c.x, 0, c.z)
    b.scale.setScalar(c.s * 1.15)
    b.rotation.y = 0.5 - i * 0.5
    g.add(b)
    return b
  })
  return { g, critters }
}

/** WatchAnything : un phare, parce qu'il veille. */
function lighthouse() {
  const g = new THREE.Group()
  const white = mat('#f5f1e8')
  const red = mat('#d8432f')
  g.add(
    mesh(
      new THREE.CylinderGeometry(0.95, 1.15, 0.35, 10),
      mat('#9a9a9c'),
      0,
      0.15
    )
  )
  const radius = (y: number) => 0.62 - y * 0.075
  for (let i = 0; i < 5; i++)
    g.add(
      mesh(
        new THREE.CylinderGeometry(
          radius(i * 0.6 + 0.6),
          radius(i * 0.6),
          0.6,
          18
        ),
        i % 2 ? red : white,
        0,
        0.6 + i * 0.6
      )
    )
  g.add(box(0.28, 0.5, 0.1, mat('#5b4636'), 0, 0.55, 0.58))
  g.add(
    mesh(
      new THREE.CylinderGeometry(0.56, 0.5, 0.1, 18),
      mat('#3a3f4c'),
      0,
      3.35
    )
  )
  const lamp = new THREE.MeshStandardMaterial({
    color: '#fff3c4',
    emissive: '#ffd166'
  })
  g.add(mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.45, 12), lamp, 0, 3.62))
  g.add(mesh(new THREE.ConeGeometry(0.46, 0.4, 14), red, 0, 4.05))

  // Faisceau : dégradé le long du cône.
  const cone = new THREE.CylinderGeometry(0.12, 1.25, 7, 24, 1, true)
  cone.translate(0, -3.5, 0)
  cone.rotateX(-Math.PI / 2)
  const beam = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: { power: { value: 0 } },
    vertexShader:
      'varying float d; void main(){ d = clamp(position.z/7.,0.,1.); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader:
      'varying float d; uniform float power; void main(){ float a = (1.-d)*(1.-d)*.5*power; gl_FragColor = vec4(1.,.85,.5,a); }'
  })
  const head = new THREE.Group()
  head.position.y = 3.62
  head.add(new THREE.Mesh(cone, beam))
  g.add(head)
  return { g, head, beam, lamp }
}

/** La villa : une maison générique, sans lien avec le vrai plan. */
function villa() {
  const g = new THREE.Group()
  const wall = mat('#faf6ee')
  const wood = mat('#b98257')
  const glass = new THREE.MeshStandardMaterial({
    color: '#9cc7d8',
    emissive: '#ffb84d',
    emissiveIntensity: 0,
    roughness: 0.15
  })
  g.add(box(3.1, 0.12, 2.5, mat('#ddd2bf'), 0.1, 0.05, 0.15))
  g.add(box(2.3, 0.95, 1.4, wall, 0, 0.58, -0.25))
  g.add(box(2.5, 0.1, 1.6, mat('#e9e2d4'), 0, 1.1, -0.25))
  g.add(box(1.35, 0.85, 1.2, wall, -0.45, 1.57, -0.3))
  g.add(box(1.55, 0.1, 1.4, wood, -0.45, 2.04, -0.3))
  g.add(box(1.15, 0.62, 0.05, glass, 0.35, 0.52, 0.46))
  g.add(box(0.85, 0.5, 0.05, glass, -0.45, 1.6, 0.31))
  g.add(box(0.05, 0.5, 0.7, glass, 0.24, 1.6, -0.3))
  g.add(box(0.05, 0.55, 0.7, glass, 1.16, 0.6, -0.25))
  g.add(box(0.34, 0.68, 0.05, wood, -0.75, 0.45, 0.46))
  const pool = mat('#4fb6d8', {
    roughness: 0.1,
    emissive: '#2fa8d8',
    emissiveIntensity: 0
  })
  g.add(box(1.5, 0.06, 0.62, pool, 0.45, 0.11, 1.0))
  g.add(box(0.5, 0.08, 0.2, mat('#ef7a5a'), -0.75, 0.16, 1.05))
  return { g, glass, pool }
}

export function createIsland(
  canvas: HTMLCanvasElement,
  still: boolean,
  onLabels: (p: Record<Spot, LabelPosition>) => void
) {
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(26, 1, 1, 100)
  const world = new THREE.Group()
  scene.add(world)
  world.add(terrain())

  const animals = zoo()
  animals.g.position.set(-2.4, 0, 1.0)
  const tower = lighthouse()
  tower.g.position.set(-0.4, 0, -2.6)
  const house = villa()
  house.g.position.set(2.5, 0, 0.5)
  house.g.rotation.y = -0.25
  world.add(animals.g, tower.g, house.g)

  const anchors: Record<Spot, THREE.Vector3> = {
    pokezoo: new THREE.Vector3(-2.4, 1.5, 1.0),
    watchanything: new THREE.Vector3(-0.4, 4.75, -2.6),
    villa: new THREE.Vector3(2.3, 2.7, 0.3)
  }

  const sun = new THREE.DirectionalLight('#fff', 3)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  Object.assign(sun.shadow.camera, {
    left: -7,
    right: 7,
    top: 7,
    bottom: -7,
    near: 1,
    far: 40
  })
  sun.shadow.normalBias = 0.04
  const hemi = new THREE.HemisphereLight('#cfe8ff', '#8d7a5c', 1)
  const windowGlow = new THREE.PointLight('#ffb35c', 0, 6)
  windowGlow.position.set(2.7, 0.9, 2.0)
  scene.add(sun, hemi)
  world.add(windowGlow)

  // Nuages
  const cloudMat = new THREE.MeshStandardMaterial({
    color: '#fff',
    roughness: 1,
    transparent: true,
    opacity: 0.94
  })
  const rand = random(42)
  const clouds = Array.from({ length: 7 }, (_, i) => {
    const c = new THREE.Group()
    for (let k = 0; k < 4; k++) {
      const puff = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.34 + rand() * 0.3, 2),
        cloudMat
      )
      puff.position.set((k - 1.5) * 0.42, rand() * 0.18, (rand() - 0.5) * 0.35)
      puff.scale.y = 0.65
      c.add(puff)
    }
    c.userData = {
      a: i * 2.4,
      r: 4.1 + rand() * 1.5,
      speed: 0.02 + rand() * 0.02
    }
    c.position.y = 4.4 + rand() * 1.1
    world.add(c)
    return c
  })

  // Pluie ou neige
  const DROPS = 420
  const seeds = Float32Array.from({ length: DROPS * 3 }, () => rand())
  const rainGeo = new THREE.BufferGeometry()
  rainGeo.setAttribute(
    'position',
    new THREE.BufferAttribute(new Float32Array(DROPS * 6), 3)
  )
  const rain = new THREE.LineSegments(
    rainGeo,
    new THREE.LineBasicMaterial({
      color: '#a9d3ee',
      transparent: true,
      opacity: 0.65
    })
  )
  const snowGeo = new THREE.BufferGeometry()
  snowGeo.setAttribute(
    'position',
    new THREE.BufferAttribute(new Float32Array(DROPS * 3), 3)
  )
  const snow = new THREE.Points(
    snowGeo,
    new THREE.PointsMaterial({ color: '#fff', size: 0.09 })
  )
  rain.frustumCulled = snow.frustumCulled = false
  world.add(rain, snow)

  const sky = { night: 0, overcast: 0 }
  const day = { hour: 12, sunrise: 8, sunset: 18 }

  function light() {
    const { hour, sunrise, sunset } = day
    const k = (hour - sunrise) / (sunset - sunrise)
    const height = k >= 0 && k <= 1 ? Math.sin(Math.PI * k) : 0
    const edge = Math.min(Math.abs(hour - sunrise), Math.abs(hour - sunset))
    const up = hour > sunrise && hour < sunset
    sky.night = 1 - smooth(up ? edge : -edge, -0.9, 0.8)
    const n = sky.night
    const dull = 1 - sky.overcast * 0.55

    // Le jour, le soleil traverse le ciel ; la nuit, la lune prend le relais.
    const a = up ? Math.PI * (1 - clamp(k, 0.06, 0.94)) : Math.PI * 0.35
    sun.position.set(Math.cos(a) * 12, 4 + (up ? height : 0.8) * 10, 8)
    sun.color
      .set('#ffa25e')
      .lerp(new THREE.Color('#fff4dc'), smooth(height, 0.1, 0.6))
    sun.color.lerp(new THREE.Color('#8fb0ff'), up ? 0 : 1)
    // La lumière s'efface au moment où le soleil et la lune échangent leur place.
    sun.intensity =
      (up ? (1.9 + 1.7 * height) * dull : 0.95) * smooth(edge, 0, 0.4)
    hemi.color.set('#d6ecff').lerp(new THREE.Color('#5a73c4'), n)
    hemi.groundColor.set('#a58d68').lerp(new THREE.Color('#2a2748'), n)
    hemi.intensity = 1.7 - n * 0.75

    house.glass.emissiveIntensity = n * 1.5
    house.pool.emissiveIntensity = n * 0.6
    windowGlow.intensity = n * 9
    const lit = Math.max(n, sky.overcast * 0.35)
    tower.beam.uniforms.power.value = lit
    tower.lamp.emissiveIntensity = 0.3 + lit * 2
  }

  const turn = dragToTurn(canvas, () => s.refresh())
  const v = new THREE.Vector3()
  let width = 1
  let height = 1

  function frame(t: number, dt: number) {
    if (!turn.state.held) {
      turn.state.angle += turn.state.speed
      turn.state.speed *= 0.93
    }
    world.rotation.y = turn.state.angle + Math.sin(t * 0.18) * 0.09
    world.position.y = Math.sin(t * 0.7) * 0.07

    animals.critters.forEach((c, i) => {
      const beat = (t * (0.55 + i * 0.12) + i * 1.7) % 3
      c.position.y = beat < 0.5 ? Math.sin((beat / 0.5) * Math.PI) * 0.32 : 0
      c.scale.y = c.scale.x * (beat > 0.5 && beat < 0.65 ? 0.88 : 1)
      c.rotation.y = 0.5 - i * 0.5 + Math.sin(t * 0.4 + i * 2) * 0.7
    })
    tower.head.rotation.y = t * 0.55 + 0.9
    for (const c of clouds) {
      c.userData.a += c.userData.speed * dt
      c.position.x = Math.cos(c.userData.a) * c.userData.r
      c.position.z = Math.sin(c.userData.a) * c.userData.r
      c.rotation.y = -c.userData.a
    }
    const fall = rain.visible ? 1.5 : 0.16
    if (rain.visible || snow.visible) {
      const p = (rain.visible ? rainGeo : snowGeo).attributes
        .position as THREE.BufferAttribute
      for (let i = 0; i < DROPS; i++) {
        const a = seeds[i * 3] * Math.PI * 2
        const r = Math.sqrt(seeds[i * 3 + 1]) * 5
        const y = 4.6 * (1 - ((seeds[i * 3 + 2] + t * fall) % 1))
        const x = Math.cos(a) * r + (snow.visible ? Math.sin(t + i) * 0.15 : 0)
        if (rain.visible) {
          p.setXYZ(i * 2, x, y, Math.sin(a) * r)
          p.setXYZ(i * 2 + 1, x + 0.02, y + 0.3, Math.sin(a) * r)
        } else p.setXYZ(i, x, y, Math.sin(a) * r)
      }
      p.needsUpdate = true
    }

    world.updateMatrixWorld()
    const out = {} as Record<Spot, LabelPosition>
    for (const key of Object.keys(anchors) as Spot[]) {
      v.copy(anchors[key]).applyMatrix4(world.matrixWorld)
      const behind = key !== 'watchanything' && v.z < -1.2
      v.project(camera)
      out[key] = {
        x: ((v.x + 1) / 2) * width,
        y: ((1 - v.y) / 2) * height,
        behind
      }
    }
    onLabels(out)
  }

  const s = stage(
    canvas,
    scene,
    camera,
    still,
    (w, h) => {
      width = w
      height = h
      // L'île tient toujours entière, en portrait comme en paysage.
      const distance = Math.max(23.5, 26.5 / (w / h))
      camera.position.set(0, 0.42, 0.9).normalize().multiplyScalar(distance)
      camera.position.y += 0.6
      camera.lookAt(0, 0.75, 0)
    },
    frame
  )

  return {
    setTime(hour: number, sunrise: number, sunset: number) {
      Object.assign(day, { hour, sunrise, sunset })
      light()
      s.refresh()
    },
    setWeather(code: number) {
      const snowy = (code >= 71 && code <= 77) || code === 85 || code === 86
      const wet = code >= 51 && !snowy
      rain.visible = wet
      snow.visible = snowy
      sky.overcast =
        wet || snowy || code === 3 || code >= 45 ? 1 : code === 2 ? 0.4 : 0
      const count = sky.overcast === 1 ? 7 : code === 2 ? 5 : code === 1 ? 3 : 2
      clouds.forEach((c, i) => (c.visible = i < count))
      cloudMat.color.set(wet ? '#aeb9c6' : '#ffffff')
      light()
      s.refresh()
    },
    dispose() {
      turn.dispose()
      s.dispose()
    }
  }
}
