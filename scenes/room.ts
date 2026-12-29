import * as THREE from 'three'
import { box, dragToTurn, mat, mesh, stage } from './kit'

/** Une chambre inventée, en coupe : murs à repeindre, meubles à déplacer. */
export function createRoom(canvas: HTMLCanvasElement, still: boolean) {
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(24, 1, 1, 60)
  const world = new THREE.Group()
  scene.add(world)

  const paint = mat('#e9e1d3')
  const accent = mat('#2f6f6a')
  const wood = mat('#c08a5c')
  const dark = mat('#4a3b33')
  const linen = mat('#fbf7ef', { flatShading: false })
  const target = { wall: new THREE.Color('#2f6f6a'), layout: 0 }

  world.add(box(5, 0.16, 4, dark, 0, -0.1, 0))
  for (let i = 0; i < 10; i++)
    world.add(
      box(
        0.48,
        0.05,
        3.96,
        i % 2 ? wood : mat('#b98052'),
        -2.25 + i * 0.5,
        0,
        0
      )
    )
  world.add(box(5, 2.6, 0.12, accent, 0, 1.3, -2))
  // Mur gauche percé d'une fenêtre
  world.add(box(0.12, 0.9, 4, paint, -2.5, 0.45, 0))
  world.add(box(0.12, 0.5, 4, paint, -2.5, 2.35, 0))
  world.add(box(0.12, 1.2, 1.3, paint, -2.5, 1.5, -1.35))
  world.add(box(0.12, 1.2, 1.1, paint, -2.5, 1.5, 1.45))
  world.add(box(0.06, 1.2, 0.06, linen, -2.5, 1.5, 0.1))
  world.add(box(2, 0.02, 1.5, mat('#e7c9a9'), 0.5, 0.035, 0.7))

  const bed = new THREE.Group()
  bed.add(box(1.7, 0.28, 2.1, wood, 0, 0.2, 0))
  bed.add(box(1.6, 0.22, 2.0, linen, 0, 0.44, 0))
  bed.add(box(1.64, 0.1, 1.25, mat('#e58a5f'), 0, 0.55, 0.4))
  bed.add(box(1.7, 0.95, 0.1, wood, 0, 0.55, -1.05))
  for (const x of [-0.4, 0.4])
    bed.add(box(0.62, 0.14, 0.38, linen, x, 0.62, -0.72))

  const desk = new THREE.Group()
  desk.add(box(1.3, 0.07, 0.6, wood, 0, 0.75, 0))
  for (const [x, z] of [
    [-0.58, -0.23],
    [0.58, -0.23],
    [-0.58, 0.23],
    [0.58, 0.23]
  ])
    desk.add(box(0.06, 0.75, 0.06, dark, x, 0.38, z))
  desk.add(box(0.6, 0.38, 0.04, dark, 0, 1.05, -0.15))
  desk.add(box(0.42, 0.08, 0.42, mat('#e58a5f'), 0, 0.45, 0.6))
  desk.add(box(0.1, 0.42, 0.1, dark, 0, 0.21, 0.6))

  const lamp = new THREE.Group()
  const shade = new THREE.MeshStandardMaterial({
    color: '#ffe2b0',
    emissive: '#ffb84d',
    side: THREE.DoubleSide
  })
  lamp.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.5, 6), dark, 0, 0.75))
  lamp.add(
    mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.04, 14), dark, 0, 0.04)
  )
  const top = mesh(
    new THREE.CylinderGeometry(0.14, 0.26, 0.32, 16, 1, true),
    shade,
    0,
    1.6
  )
  top.castShadow = false
  lamp.add(top)
  const glow = new THREE.PointLight('#ffb35c', 5, 6)
  glow.position.y = 1.55
  lamp.add(glow)

  const plant = new THREE.Group()
  plant.add(
    mesh(
      new THREE.CylinderGeometry(0.2, 0.15, 0.34, 12),
      mat('#e9e1d3'),
      0,
      0.2
    )
  )
  for (let i = 0; i < 7; i++) {
    const leaf = mesh(
      new THREE.ConeGeometry(0.09, 0.75, 5),
      mat('#4d8f4a'),
      0,
      0.7
    )
    leaf.rotation.set(Math.sin(i * 0.9) * 0.45, 0, Math.cos(i * 0.9) * 0.45)
    leaf.position.x = -Math.sin(leaf.rotation.z) * 0.3
    leaf.position.z = Math.sin(leaf.rotation.x) * 0.3
    plant.add(leaf)
  }
  world.add(bed, desk, lamp, plant)

  // x, z, rotation pour chaque agencement
  const layouts: [THREE.Group, [number, number, number][]][] = [
    [
      bed,
      [
        [0.3, -0.85, 0],
        [-1.35, -0.75, Math.PI / 2],
        [1.5, -0.85, 0]
      ]
    ],
    [
      desk,
      [
        [1.75, 1.2, -Math.PI / 2],
        [1.2, -1.6, 0],
        [-2.05, 0.1, Math.PI / 2]
      ]
    ],
    [
      lamp,
      [
        [1.55, -1.65, 0],
        [0.15, -1.65, 0],
        [0.3, -1.65, 0]
      ]
    ],
    [
      plant,
      [
        [-2.05, -1.55, 0],
        [2.15, -1.6, 0],
        [-2.05, -1.55, 0]
      ]
    ]
  ]
  for (const [g, p] of layouts) {
    g.position.set(p[0][0], 0, p[0][1])
    g.rotation.y = p[0][2]
  }

  const sun = new THREE.DirectionalLight('#fff1d6', 2.4)
  sun.position.set(-7, 7, 6)
  sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024)
  sun.shadow.normalBias = 0.03
  const hemi = new THREE.HemisphereLight('#e8f1ff', '#a58d68', 1.6)
  scene.add(sun, hemi)

  const turn = dragToTurn(canvas, () => s.refresh())
  const s = stage(
    canvas,
    scene,
    camera,
    still,
    (w, h) => {
      const d = Math.max(13.2, 18.5 / (w / h))
      camera.position.set(0.52, 0.55, 1).normalize().multiplyScalar(d)
      camera.lookAt(0, 0.75, 0)
    },
    (t, dt) => {
      const st = turn.state
      if (!st.held) {
        st.angle += st.speed
        st.speed *= 0.92
      }
      // Les murs ferment la pièce : on reste du côté ouvert.
      st.angle = THREE.MathUtils.clamp(st.angle, -0.55, 0.6)
      world.rotation.y = st.angle + Math.sin(t * 0.3) * 0.04
      const k = still ? 1 : 1 - Math.exp(-dt * 6)
      accent.color.lerp(target.wall, k)
      for (const [g, p] of layouts) {
        const [x, z, r] = p[target.layout]
        const left = Math.hypot(x - g.position.x, z - g.position.z)
        g.position.x += (x - g.position.x) * k
        g.position.z += (z - g.position.z) * k
        g.position.y = still ? 0 : Math.min(left * 0.5, 0.5)
        g.rotation.y += (r - g.rotation.y) * k
      }
    }
  )

  return {
    setWall(color: string) {
      target.wall.set(color)
      s.refresh()
    },
    setLayout(i: number) {
      target.layout = i
      s.refresh()
    },
    setNight(night: boolean) {
      sun.intensity = night ? 0.5 : 2.4
      sun.color.set(night ? '#8fb0ff' : '#fff1d6')
      hemi.intensity = night ? 0.75 : 1.6
      glow.intensity = night ? 9 : 1
      shade.emissiveIntensity = night ? 1.6 : 0.2
      s.refresh()
    },
    dispose() {
      turn.dispose()
      s.dispose()
    }
  }
}
