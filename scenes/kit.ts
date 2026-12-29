import * as THREE from 'three'

export const mat = (
  color: string,
  extra: THREE.MeshStandardMaterialParameters = {}
) =>
  new THREE.MeshStandardMaterial({
    color,
    roughness: 0.85,
    flatShading: true,
    ...extra
  })

export function mesh(
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
  x = 0,
  y = 0,
  z = 0
) {
  const m = new THREE.Mesh(geometry, material)
  m.position.set(x, y, z)
  m.castShadow = true
  m.receiveShadow = true
  return m
}

export const box = (
  w: number,
  h: number,
  d: number,
  material: THREE.Material,
  x = 0,
  y = 0,
  z = 0
) => mesh(new THREE.BoxGeometry(w, h, d), material, x, y, z)

/** Hasard reproductible : l'île est la même à chaque visite. */
export function random(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
}

/** Rendu, taille, boucle suspendue hors écran, nettoyage. */
export function stage(
  canvas: HTMLCanvasElement,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera,
  still: boolean,
  onSize: (w: number, h: number) => void,
  onFrame: (t: number, dt: number) => void
) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true
  })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  renderer.toneMapping = THREE.ACESFilmicToneMapping

  let visible = false
  let raf = 0
  let last = 0
  let elapsed = 0
  const draw = (dt: number) => {
    elapsed += dt
    onFrame(elapsed, dt)
    renderer.render(scene, camera)
  }
  const loop = (now: number) => {
    const dt = Math.min((now - last) / 1000, 0.05)
    last = now
    draw(dt)
    raf = requestAnimationFrame(loop)
  }
  const sync = () => {
    cancelAnimationFrame(raf)
    if (!visible || document.hidden) return
    last = performance.now()
    if (still) draw(0)
    else raf = requestAnimationFrame(loop)
  }
  const size = () => {
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    onSize(w, h)
    camera.updateProjectionMatrix()
    draw(0)
  }
  const seen = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    sync()
  })
  seen.observe(canvas)
  const sized = new ResizeObserver(size)
  sized.observe(canvas)
  document.addEventListener('visibilitychange', sync)

  return {
    renderer,
    /** À appeler après un changement d'état : redessine si l'animation est coupée. */
    refresh: () => still && draw(0),
    dispose() {
      cancelAnimationFrame(raf)
      seen.disconnect()
      sized.disconnect()
      document.removeEventListener('visibilitychange', sync)
      scene.traverse(o => {
        const m = o as THREE.Mesh
        m.geometry?.dispose()
        for (const x of [m.material].flat()) x?.dispose()
      })
      renderer.dispose()
    }
  }
}

/** Glisser horizontalement pour tourner ; le défilement vertical reste libre. */
export function dragToTurn(canvas: HTMLCanvasElement, refresh: () => void) {
  const state = { angle: 0, speed: 0, held: false }
  let x = 0
  const down = (e: PointerEvent) => {
    state.held = true
    x = e.clientX
    canvas.setPointerCapture(e.pointerId)
  }
  const move = (e: PointerEvent) => {
    if (!state.held) return
    state.speed = (e.clientX - x) * 0.006
    state.angle += state.speed
    x = e.clientX
    refresh()
  }
  const up = () => (state.held = false)
  canvas.addEventListener('pointerdown', down)
  canvas.addEventListener('pointermove', move)
  canvas.addEventListener('pointerup', up)
  canvas.addEventListener('pointercancel', up)
  return {
    state,
    dispose() {
      canvas.removeEventListener('pointerdown', down)
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerup', up)
      canvas.removeEventListener('pointercancel', up)
    }
  }
}
