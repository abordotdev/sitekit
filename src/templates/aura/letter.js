import * as THREE from 'three'
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js'
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js'

/** Litera A — mocna głębia 3D, czarny korpus, niebieskie wnętrze. */
export async function createLetterScene(canvas) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.setClearColor(0x000000, 0)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.2

  const scene = new THREE.Scene()
  // szerszy FOV + niski kąt = mocniejsze wrażenie przestrzeni
  const camera = new THREE.PerspectiveCamera(48, 1, 0.05, 100)
  camera.position.set(-1.55, -0.45, 4.9)

  scene.add(new THREE.AmbientLight(0xffffff, 0.32))

  // Główne światło z przodu-góry — mocne, żeby widać 3D kształt
  const key = new THREE.DirectionalLight(0xffffff, 1.6)
  key.position.set(4, 5, 5)
  scene.add(key)

  // Fill z lewej — podświetla boczną ścianę
  const fill = new THREE.DirectionalLight(0xb8c7e6, 0.85)
  fill.position.set(-4, 1, 3)
  scene.add(fill)

  // Rim z tyłu — kontur/krawędź
  const rim = new THREE.DirectionalLight(0xffffff, 1.1)
  rim.position.set(2, 3, -5)
  scene.add(rim)

  // Boczny niebieski glow — podkreśla 3D z boku
  const sideGlow = new THREE.DirectionalLight(0x4d88ff, 1.2)
  sideGlow.position.set(-5, 0.5, -1)
  scene.add(sideGlow)

  // Dodatkowe światło z prawego boku — żeby druga strona też miała 3D
  const rightFill = new THREE.DirectionalLight(0xc8d6f0, 0.65)
  rightFill.position.set(6, 1, 1)
  scene.add(rightFill)

  // Spotlight z góry-przodu — delikatny połysk na bocznej ścianie
  const topSpot = new THREE.SpotLight(0xddeeff, 2.2, 18, Math.PI * 0.18, 0.65, 1.2)
  topSpot.position.set(-1.5, 5.5, 3.5)
  topSpot.target.position.set(1.0, 0, 0)
  scene.add(topSpot)
  scene.add(topSpot.target)

  // Lekka poświata tylko na boczną ścianę A (nie rozjaśnia całego korpusu)
  const faceAura = new THREE.SpotLight(0xa8c8ff, 2.4, 12, Math.PI * 0.16, 0.7, 1.3)
  faceAura.position.set(-3.2, 2.2, 2.8)
  faceAura.target.position.set(0.8, 0.4, 0)
  scene.add(faceAura)
  scene.add(faceAura.target)

  const faceSheen = new THREE.PointLight(0xb8d4ff, 18, 4.2, 2.2)
  faceSheen.position.set(-0.4, 1.1, 2.0)
  scene.add(faceSheen)

  const underGlow = new THREE.PointLight(0x2a6fff, 34, 10, 1.9)
  underGlow.position.set(1.2, -2.1, 1.6)
  scene.add(underGlow)

  // niebieskie światło w otworze A
  const blue = new THREE.PointLight(0x2f7bff, 55, 10, 1.25)
  blue.position.set(0.15, 0.4, 0.35)
  scene.add(blue)
  const blueDeep = new THREE.PointLight(0x1560e8, 32, 7, 1.5)
  blueDeep.position.set(-0.1, 0.1, -0.4)
  scene.add(blueDeep)
  const blueGlow = new THREE.PointLight(0x66aaff, 14, 4, 2)
  blueGlow.position.set(0, 0.55, 0.9)
  scene.add(blueGlow)

  // Dodatkowe, “między nogami” podświetlenie wnętrza litery A
  const holeGlow = new THREE.PointLight(0x2f7bff, 70, 6, 2)
  holeGlow.position.set(1.05, 0.2, 0.7)
  scene.add(holeGlow)

  const font = await new Promise((resolve, reject) => {
    new FontLoader().load(
      'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/fonts/helvetiker_bold.typeface.json',
      resolve,
      undefined,
      reject,
    )
  })

  const geo = new TextGeometry('A', {
    font,
    size: 3.4,
    depth: 2.15,
    curveSegments: 16,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.055,
    bevelOffset: 0,
    bevelSegments: 6,
  })
  geo.computeBoundingBox()
  geo.center()

  const mat = new THREE.MeshPhysicalMaterial({
    color: 0x11141a,
    metalness: 0.85,
    roughness: 0.16,
    clearcoat: 0.55,
    clearcoatRoughness: 0.28,
    reflectivity: 0.7,
    emissive: 0x06090f,
    emissiveIntensity: 0.28,
  })
  const mesh = new THREE.Mesh(geo, mat)
  // lekki obrót — widać boczną ścianę i grubość
  mesh.rotation.set(-0.12, 0.48, 0.04)
  mesh.position.set(1.05, 0.35, 0)
  scene.add(mesh)

  // Dopasuj światła do położenia litery (żeby podświetlenie było “w środku A”).
  blue.position.set(mesh.position.x + 0.03, mesh.position.y + 0.02, 0.35)
  blueDeep.position.set(mesh.position.x - 0.1, mesh.position.y + 0.12, -0.4)
  blueGlow.position.set(mesh.position.x, mesh.position.y + 0.62, 0.9)
  sideGlow.position.set(mesh.position.x - 5.0, mesh.position.y + 0.25, -1.2)
  rim.position.set(mesh.position.x + 1.2, mesh.position.y + 2.0, -5)
  underGlow.position.set(mesh.position.x + 0.06, mesh.position.y - 2.05, 1.6)
  holeGlow.position.set(mesh.position.x + 0.06, mesh.position.y - 0.05, 0.7)
  faceAura.target.position.set(mesh.position.x - 0.35, mesh.position.y + 0.35, 0.2)
  faceSheen.position.set(mesh.position.x - 0.85, mesh.position.y + 0.85, 1.7)

  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(geo, 28),
    new THREE.LineBasicMaterial({
      color: 0x7aa9ff,
      transparent: true,
      opacity: 0.18,
    }),
  )
  edges.position.copy(mesh.position)
  edges.rotation.copy(mesh.rotation)
  scene.add(edges)

  // subtelne odbicie „podłogi”
  const mirrorGeo = new THREE.PlaneGeometry(8, 4)
  const mirrorMat = new THREE.MeshStandardMaterial({
    color: 0x000000,
    metalness: 0.9,
    roughness: 0.35,
    transparent: true,
    opacity: 0.35,
  })
  const floor = new THREE.Mesh(mirrorGeo, mirrorMat)
  floor.rotation.x = -Math.PI / 2
  floor.position.set(1.0, -1.35, 0.2)
  scene.add(floor)

  let progress = 0
  const startCam = { x: -1.55, y: -0.45, z: 4.9 }
  const endCam = { x: 0.05, y: 0.42, z: -1.6 }

  function resize() {
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }

  function setProgress(p) {
    progress = Math.max(0, Math.min(1, p))
    const e = progress * progress * (3 - 2 * progress) // smoothstep
    // Faza 1 (0–0.5): kamera podjeżdża + lekki tilt w prawo
    // Faza 2 (0.5–1): wlatujemy do środka litery
    const phase2 = Math.max(0, (e - 0.4) / 0.6)

    camera.position.set(
      startCam.x + (endCam.x - startCam.x) * e,
      startCam.y + (endCam.y - startCam.y) * e + Math.sin(e * Math.PI) * 0.25,
      startCam.z + (endCam.z - startCam.z) * e,
    )
    // Delikatny tilt kamery przy scrollu — "lot" a nie "jazda"
    camera.rotation.z = Math.sin(e * Math.PI) * 0.04
    camera.lookAt(0.4 - e * 0.35, 0.1 + Math.sin(e * Math.PI) * 0.12, -e * 1.8)

    // Litera obraca się bardziej dynamicznie
    mesh.rotation.y = 0.48 - e * 0.42
    mesh.rotation.x = -0.12 + e * 0.08
    mesh.rotation.z = 0.04 - e * 0.06
    edges.rotation.copy(mesh.rotation)

    // Światła narastają mocniej w fazie 2 (wnętrze A)
    blue.intensity = 55 + e * 70 + phase2 * 40
    blueDeep.intensity = 32 + e * 40 + phase2 * 25
    sideGlow.intensity = 0.95 + e * 0.6
    underGlow.intensity = 46 + e * 34
    holeGlow.intensity = (55 + e * 95 + phase2 * 60) * (0.9 + e * 0.3)

    // Spotlight połysk — tylko boczna ściana
    topSpot.intensity = 2.0 + Math.sin(e * Math.PI) * 0.9
    faceAura.intensity = 2.0 + Math.sin(e * Math.PI) * 0.8
    faceSheen.intensity = 14 + e * 10

    renderer.toneMappingExposure = 1.15 + phase2 * 0.2
  }

  function frame(t = 0) {
    // lekki „oddech” światła — żywsze 3D
    const pulse = 1 + Math.sin(t * 0.0012) * 0.04
    blue.intensity = (55 + progress * 70) * pulse
    blueDeep.intensity = (32 + progress * 40) * (1 + Math.cos(t * 0.001) * 0.03)
    underGlow.intensity = (46 + progress * 34) * (1 + Math.sin(t * 0.0009) * 0.06)
    holeGlow.intensity = (65 + progress * 95) * pulse
    faceSheen.intensity = (16 + progress * 8) * (1 + Math.sin(t * 0.0014) * 0.06)
    renderer.render(scene, camera)
  }

  function destroy() {
    geo.dispose()
    mat.dispose()
    edges.geometry.dispose()
    edges.material.dispose()
    mirrorGeo.dispose()
    mirrorMat.dispose()
    renderer.dispose()
  }

  resize()
  setProgress(0)

  return {
    resize,
    setProgress,
    frame,
    destroy,
    get progress() {
      return progress
    },
  }
}
