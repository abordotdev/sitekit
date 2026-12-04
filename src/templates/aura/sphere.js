import * as THREE from 'three'

/** Kula z kawałków — przy scrollu składa się w całość (czarno-niebieska). */
export function createAssembleSphere(canvas) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
  renderer.setClearColor(0x000000, 0)
  renderer.outputColorSpace = THREE.SRGBColorSpace

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 40)
  camera.position.set(0, 0.2, 5.2)

  scene.add(new THREE.AmbientLight(0xffffff, 0.35))
  const key = new THREE.DirectionalLight(0xbdd7ff, 1.4)
  key.position.set(3, 4, 5)
  scene.add(key)
  const blue = new THREE.PointLight(0x3b82f6, 40, 12, 1.4)
  blue.position.set(-2, 1, 3)
  scene.add(blue)
  const cyan = new THREE.PointLight(0x38bdf8, 22, 8, 1.6)
  cyan.position.set(2, -1, 2)
  scene.add(cyan)

  const COUNT = 160
  const radius = 1.55
  const pieceGeo = new THREE.TetrahedronGeometry(0.12, 0)
  const matDark = new THREE.MeshPhysicalMaterial({
    color: 0x0b1220,
    metalness: 0.9,
    roughness: 0.22,
    clearcoat: 0.5,
    emissive: 0x102a56,
    emissiveIntensity: 0.35,
  })
  const matEdge = new THREE.MeshPhysicalMaterial({
    color: 0x1e3a8a,
    metalness: 0.85,
    roughness: 0.18,
    clearcoat: 0.6,
    emissive: 0x2563eb,
    emissiveIntensity: 0.55,
  })

  const pieces = []
  const starts = []
  const ends = []
  const group = new THREE.Group()
  scene.add(group)

  for (let i = 0; i < COUNT; i++) {
    const mesh = new THREE.Mesh(pieceGeo, i % 3 === 0 ? matEdge : matDark)
    const phi = Math.acos(1 - (2 * (i + 0.5)) / COUNT)
    const theta = Math.PI * (1 + Math.sqrt(5)) * i
    const ex = radius * Math.sin(phi) * Math.cos(theta)
    const ey = radius * Math.cos(phi)
    const ez = radius * Math.sin(phi) * Math.sin(theta)
    ends.push({ x: ex, y: ey, z: ez })

    const spread = 2.8 + Math.random() * 2.4
    starts.push({
      x: ex * spread + (Math.random() - 0.5) * 1.8,
      y: ey * spread + (Math.random() - 0.5) * 1.8,
      z: ez * spread + (Math.random() - 0.5) * 1.8,
      rx: Math.random() * Math.PI * 2,
      ry: Math.random() * Math.PI * 2,
      rz: Math.random() * Math.PI * 2,
    })
    mesh.position.set(starts[i].x, starts[i].y, starts[i].z)
    mesh.rotation.set(starts[i].rx, starts[i].ry, starts[i].rz)
    group.add(mesh)
    pieces.push(mesh)
  }

  // bez obręczy — sama kula z kawałków

  let progress = 0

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
    const e = progress * progress * (3 - 2 * progress)
    for (let i = 0; i < COUNT; i++) {
      const s = starts[i]
      const t = ends[i]
      pieces[i].position.set(
        s.x + (t.x - s.x) * e,
        s.y + (t.y - s.y) * e,
        s.z + (t.z - s.z) * e,
      )
      pieces[i].rotation.set(
        s.rx * (1 - e),
        s.ry * (1 - e) + e * (thetaOf(i) * 0.15),
        s.rz * (1 - e),
      )
      pieces[i].scale.setScalar(0.75 + e * 0.35)
    }
  }

  function thetaOf(i) {
    return Math.PI * (1 + Math.sqrt(5)) * i
  }

  function frame(t = 0) {
    group.rotation.y = t * 0.00025 + progress * 0.6
    blue.intensity = 36 + Math.sin(t * 0.001) * 6
    renderer.render(scene, camera)
  }

  function destroy() {
    pieceGeo.dispose()
    matDark.dispose()
    matEdge.dispose()
    renderer.dispose()
  }

  resize()
  setProgress(0)

  return { resize, setProgress, frame, destroy }
}
