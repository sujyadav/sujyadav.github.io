'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

/**
 * A clear practice lock (pin tumbler) in 3D.
 * - Idle: the lock sways slowly; after a pause it picks itself.
 * - Hover: the pick follows the pointer and sets the pin under it.
 * - All five pins set: the plug turns and `onUnlock` fires (the page shows a detection log line).
 *
 * Built to sleep: the loop pauses off-screen and in hidden tabs, and under reduced motion
 * it renders one still frame.
 */

export type LockHandle = { pick: () => void }

type Props = {
  onUnlock?: (ms: number) => void
  onReset?: () => void
  registerHandle?: (h: LockHandle) => void
}

const BRASS = 0xc9a45c
const STEEL = 0xb7bdc3
const INK = 0x1f1c17
const PINS = 5
const PIN_X = [-1.2, -0.6, 0, 0.6, 1.2]
const CUT = [0.32, 0.18, 0.4, 0.24, 0.3] // how far each key pin must rise to reach the shear line
const KEY_LEN = [0.62, 0.5, 0.7, 0.55, 0.6]
const SHEAR = 0.78 // plug radius: top of the plug is the shear line
const DRIVER_LEN = 0.5
const TOP = 2.15 // top of the pin chambers

function easeOutBack(t: number) {
  const c1 = 1.4, c3 = c1 + 1
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2)
}

export default function LockScene({ onUnlock, onReset, registerHandle }: Props) {
  const hostRef = useRef<HTMLDivElement>(null)
  const cb = useRef({ onUnlock, onReset })
  cb.current = { onUnlock, onReset }

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch {
      return
    }
    renderer.setClearColor(0x000000, 0)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.05
    const canvas = renderer.domElement
    canvas.style.display = 'block'
    canvas.style.width = '100%'
    canvas.style.height = '100%'
    canvas.style.touchAction = 'pan-y'
    host.appendChild(canvas)

    const scene = new THREE.Scene()
    const pmrem = new THREE.PMREMGenerator(renderer)
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = env

    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100)
    camera.position.set(7.2, 3.8, 6.4)
    camera.lookAt(0.55, 0.55, 0)

    const key = new THREE.DirectionalLight(0xfff1dc, 1.6)
    key.position.set(4, 6, 5)
    scene.add(key, new THREE.AmbientLight(0xffffff, 0.25))

    // ── Materials ───────────────────────────────────────
    const brass = new THREE.MeshStandardMaterial({ color: BRASS, metalness: 1, roughness: 0.32 })
    const steel = new THREE.MeshStandardMaterial({ color: STEEL, metalness: 1, roughness: 0.28 })
    const darkSteel = new THREE.MeshStandardMaterial({ color: 0x3a3f45, metalness: 0.9, roughness: 0.45 })
    const brassCut = new THREE.MeshStandardMaterial({ color: 0x8c6b33, metalness: 0.9, roughness: 0.55, side: THREE.DoubleSide })
    const holeMat = new THREE.MeshStandardMaterial({ color: 0x2a2418, metalness: 0.6, roughness: 0.7 })
    const acrylic = new THREE.MeshPhysicalMaterial({
      color: 0xffffff, metalness: 0, roughness: 0.08, transparent: true, opacity: 0.16,
      clearcoat: 1, clearcoatRoughness: 0.05, depthWrite: false, side: THREE.DoubleSide,
    })
    const edgeMat = new THREE.LineBasicMaterial({ color: INK, transparent: true, opacity: 0.42 })
    const faintEdge = new THREE.LineBasicMaterial({ color: INK, transparent: true, opacity: 0.2 })

    const lock = new THREE.Group()
    let frameX = -0.5
    lock.position.x = frameX
    scene.add(lock)
    const disposables: { dispose: () => void }[] = [brass, brassCut, holeMat, steel, darkSteel, acrylic, edgeMat, faintEdge, env, pmrem]
    const add = <T extends THREE.BufferGeometry>(g: T) => (disposables.push(g), g)

    // ── Housing: clear acrylic body + pin block, drawn with its edges ──
    const bodyGeo = add(new THREE.CylinderGeometry(1.12, 1.12, 3.4, 64, 1, true))
    bodyGeo.rotateZ(Math.PI / 2)
    const body = new THREE.Mesh(bodyGeo, acrylic)
    const bodyEdges = new THREE.LineSegments(add(new THREE.EdgesGeometry(bodyGeo, 30)), faintEdge)
    const blockGeo = add(new THREE.BoxGeometry(3.4, TOP - 0.55, 1.0))
    blockGeo.translate(0, (TOP + 0.55) / 2, 0)
    const block = new THREE.Mesh(blockGeo, acrylic)
    const blockEdges = new THREE.LineSegments(add(new THREE.EdgesGeometry(blockGeo)), edgeMat)
    // outline rings at both ends of the body
    const ringGeo = add(new THREE.TorusGeometry(1.12, 0.008, 8, 96))
    ringGeo.rotateY(Math.PI / 2)
    const ringA = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: INK, transparent: true, opacity: 0.4 }))
    disposables.push(ringA.material as THREE.Material)
    ringA.position.x = 1.7
    const ringB = ringA.clone()
    ringB.position.x = -1.7
    lock.add(body, bodyEdges, block, blockEdges, ringA, ringB)

    // pin chambers (vertical guides)
    for (const x of PIN_X) {
      const g = add(new THREE.CylinderGeometry(0.15, 0.15, TOP - SHEAR + 0.6, 24, 1, true))
      g.translate(x, (TOP + SHEAR - 0.6) / 2, 0)
      lock.add(new THREE.LineSegments(add(new THREE.EdgesGeometry(g, 40)), faintEdge))
    }

    // ── Plug (turns when the lock opens) ────────────────
    const plug = new THREE.Group()
    lock.add(plug)
    // Cutaway: the half of the plug facing the viewer is removed, so the key pins show
    // against the brass cross-section, like a sectioned demo lock.
    const plugGeo = add(new THREE.CylinderGeometry(SHEAR, SHEAR, 3.5, 64, 1, false, Math.PI / 2, Math.PI))
    plugGeo.rotateZ(Math.PI / 2)
    plug.add(new THREE.Mesh(plugGeo, brass))
    const cutGeo = add(new THREE.PlaneGeometry(3.5, SHEAR * 2))
    const cutFace = new THREE.Mesh(cutGeo, brassCut)
    plug.add(cutFace)
    // pin holes drilled through the plug, drawn on the cut face
    for (const x of PIN_X) {
      const hg = add(new THREE.PlaneGeometry(0.26, SHEAR))
      hg.translate(x, SHEAR / 2, 0.002)
      plug.add(new THREE.Mesh(hg, holeMat))
    }
    // keyway channel along the plug, seen in section
    const chanGeo = add(new THREE.PlaneGeometry(3.5, 0.26))
    chanGeo.translate(0, -0.42, 0.003)
    plug.add(new THREE.Mesh(chanGeo, holeMat))
    // keyway face on the front
    const kw = new THREE.Shape()
    kw.moveTo(-0.08, -0.55); kw.lineTo(0.08, -0.55); kw.lineTo(0.08, -0.05); kw.lineTo(0.16, 0.1)
    kw.lineTo(0.06, 0.25); kw.lineTo(0.08, 0.5); kw.lineTo(-0.06, 0.5); kw.lineTo(-0.1, 0.1); kw.lineTo(-0.04, -0.1); kw.lineTo(-0.08, -0.55)
    const kwGeo = add(new THREE.ShapeGeometry(kw))
    kwGeo.rotateY(Math.PI / 2)
    const keyway = new THREE.Mesh(kwGeo, new THREE.MeshBasicMaterial({ color: 0x0b0c0d }))
    disposables.push(keyway.material as THREE.Material)
    keyway.position.x = 1.752
    plug.add(keyway)
    // index mark on the plug face
    const markGeo = add(new THREE.BoxGeometry(0.01, 0.16, 0.03))
    const mark = new THREE.Mesh(markGeo, new THREE.MeshBasicMaterial({ color: INK }))
    disposables.push(mark.material as THREE.Material)
    mark.position.set(1.755, 0.62, 0)
    plug.add(mark)

    // ── Pins and springs ────────────────────────────────
    type Pin = { keyPin: THREE.Mesh; driver: THREE.Mesh; spring: THREE.Mesh; lift: number; target: number; v: number }
    const pins: Pin[] = []
    const helix = (turns: number, r: number, h: number) => {
      const pts: THREE.Vector3[] = []
      for (let i = 0; i <= turns * 24; i++) {
        const t = i / (turns * 24)
        pts.push(new THREE.Vector3(Math.cos(t * turns * Math.PI * 2) * r, t * h, Math.sin(t * turns * Math.PI * 2) * r))
      }
      return add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), turns * 24, 0.018, 6, false))
    }
    for (let i = 0; i < PINS; i++) {
      const x = PIN_X[i]
      // key pin: brass with a pointed tip, lives in the plug so it turns with it
      const kg = add(new THREE.CylinderGeometry(0.11, 0.11, KEY_LEN[i] - 0.1, 24))
      kg.translate(0, (KEY_LEN[i] - 0.1) / 2 + 0.1, 0)
      const tip = add(new THREE.ConeGeometry(0.11, 0.1, 24))
      tip.rotateX(Math.PI)
      tip.translate(0, 0.05, 0)
      const keyPin = new THREE.Mesh(kg, brass)
      keyPin.add(new THREE.Mesh(tip, brass))
      // driver pin: steel, crosses the shear line at rest (that's what blocks the turn)
      const dg = add(new THREE.CylinderGeometry(0.115, 0.115, DRIVER_LEN, 24))
      dg.translate(0, DRIVER_LEN / 2, 0)
      const driver = new THREE.Mesh(dg, steel)
      const spring = new THREE.Mesh(helix(7, 0.1, 1), darkSteel)
      keyPin.position.set(x, 0, 0.0)
      driver.position.x = x
      spring.position.x = x
      plug.add(keyPin)
      lock.add(driver, spring)
      pins.push({ keyPin, driver, spring, lift: 0, target: 0, v: 0 })
    }

    // ── Tension wrench + hook pick ──────────────────────
    const tool = new THREE.Group()
    lock.add(tool)
    const wrenchGeo = add(new THREE.BoxGeometry(1.2, 0.06, 0.12))
    wrenchGeo.translate(2.3, -0.5, 0)
    const wrenchFootGeo = add(new THREE.BoxGeometry(0.06, 0.5, 0.12))
    wrenchFootGeo.translate(2.9, -0.75, 0)
    tool.add(new THREE.Mesh(wrenchGeo, steel), new THREE.Mesh(wrenchFootGeo, steel))
    const pick = new THREE.Group()
    const shaftGeo = add(new THREE.BoxGeometry(2.8, 0.05, 0.05))
    shaftGeo.translate(1.4, 0, 0)
    const hookGeo = add(new THREE.BoxGeometry(0.05, 0.22, 0.05))
    hookGeo.translate(0, 0.11, 0)
    const handleGeo = add(new THREE.BoxGeometry(0.9, 0.16, 0.1))
    handleGeo.translate(3.2, 0, 0)
    pick.add(new THREE.Mesh(shaftGeo, steel), new THREE.Mesh(hookGeo, steel), new THREE.Mesh(handleGeo, darkSteel))
    lock.add(pick)

    // ── State ───────────────────────────────────────────
    let width = 1, height = 1
    let raf = 0, running = false, visible = true
    let pickX = 2.0, pickXTarget = 2.0, pickLift = 0
    let plugAngle = 0, plugFrom = 0, plugTo = 0, plugT = 1
    let phase: 'picking' | 'open' | 'resetting' = 'picking'
    let openedAt = 0, startedAt = 0
    let lastInput = performance.now()
    let autoTimer = 0
    let autoQueue: number[] = []
    let hovering = false
    const pointer = { x: 0, y: 0 }
    const tilt = { x: 0, y: 0 }
    let lastFrame = performance.now()

    const setPin = (i: number) => {
      if (phase !== 'picking' || pins[i].target > 0) return
      if (!startedAt) startedAt = performance.now()
      pins[i].target = CUT[i]
      pickXTarget = PIN_X[i]
      pickLift = 1
      if (pins.every((p) => p.target > 0)) {
        phase = 'open'
        openedAt = performance.now()
        plugFrom = plugAngle; plugTo = -Math.PI / 2; plugT = 0
        cb.current.onUnlock?.(openedAt - startedAt)
      }
    }

    const reset = () => {
      phase = 'resetting'
      plugFrom = plugAngle; plugTo = 0; plugT = 0
      autoQueue = []
      window.setTimeout(() => {
        pins.forEach((p, i) => window.setTimeout(() => (p.target = 0), i * 90))
        window.setTimeout(() => {
          phase = 'picking'
          startedAt = 0
          pickXTarget = 2.0
          cb.current.onReset?.()
        }, PINS * 90 + 300)
      }, 520)
    }

    const runAuto = () => {
      if (phase !== 'picking') return
      autoQueue = [3, 1, 4, 0, 2].filter((i) => pins[i].target === 0)
    }

    registerHandle?.({ pick: () => { lastInput = performance.now(); runAuto(); if (reduce) { pins.forEach((_, i) => setPin(i)); renderStill() } } })

    const project = new THREE.Vector3()
    const nearestPin = (clientX: number) => {
      const rect = canvas.getBoundingClientRect()
      let best = 0, bestD = Infinity
      for (let i = 0; i < PINS; i++) {
        project.set(PIN_X[i], SHEAR, 0)
        lock.localToWorld(project)
        project.project(camera)
        const sx = rect.left + ((project.x + 1) / 2) * rect.width
        const d = Math.abs(sx - clientX)
        if (d < bestD) { bestD = d; best = i }
      }
      return { index: best, near: bestD < rect.width * 0.12 }
    }

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      pointer.y = ((e.clientY - rect.top) / rect.height) * 2 - 1
      hovering = true
      lastInput = performance.now()
      autoQueue = []
      const { index, near } = nearestPin(e.clientX)
      if (near) setPin(index)
      else pickXTarget = PIN_X[index]
      start()
    }
    const onLeave = () => { hovering = false }
    const onTap = () => { lastInput = performance.now(); runAuto(); start() }
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerleave', onLeave)
    canvas.addEventListener('click', onTap)

    const resize = () => {
      width = Math.max(1, host.clientWidth)
      height = Math.max(1, host.clientHeight)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      // keep the whole lock in frame on narrow screens
      const portrait = width / height < 1
      frameX = -0.65
      camera.position.setLength(portrait ? 15.2 : 11.3)
      camera.updateProjectionMatrix()
      renderer.render(scene, camera)
    }

    const update = (dt: number, now: number) => {
      // sway + pointer tilt
      const t = now / 1000
      tilt.x += ((hovering ? pointer.x * 0.18 : 0) - tilt.x) * Math.min(1, dt * 4)
      tilt.y += ((hovering ? pointer.y * 0.08 : 0) - tilt.y) * Math.min(1, dt * 4)
      lock.rotation.y = Math.sin(t * 0.35) * 0.22 + tilt.x
      lock.rotation.x = tilt.y
      lock.position.y = Math.sin(t * 0.8) * 0.04
      lock.position.x = frameX

      // idle self-picking
      if (phase === 'picking' && !hovering && now - lastInput > 4500 && autoQueue.length === 0 && pins.every((p) => p.target === 0)) runAuto()
      if (autoQueue.length && now > autoTimer) {
        setPin(autoQueue.shift()!)
        autoTimer = now + 480
      }
      if (phase === 'open' && now - openedAt > 2600) reset()

      // pick follows its target; the hook lifts briefly when it sets a pin
      pickX += (pickXTarget - pickX) * Math.min(1, dt * 10)
      pickLift = Math.max(0, pickLift - dt * 3)
      pick.position.set(pickX, -0.42 + pickLift * 0.08, 0)

      // pins: spring toward target
      for (let i = 0; i < PINS; i++) {
        const p = pins[i]
        const k = 160, damp = 16
        p.v += ((p.target - p.lift) * k - p.v * damp) * dt
        p.lift += p.v * dt
        const keyTop = SHEAR - CUT[i] + p.lift
        p.keyPin.position.y = keyTop - KEY_LEN[i]
        p.driver.position.y = keyTop
        const sBottom = keyTop + DRIVER_LEN
        p.spring.position.y = sBottom
        p.spring.scale.y = Math.max(0.05, TOP - sBottom)
      }

      // plug turn
      if (plugT < 1) {
        plugT = Math.min(1, plugT + dt / 0.6)
        plugAngle = plugFrom + (plugTo - plugFrom) * (plugTo === 0 ? 1 - Math.pow(1 - plugT, 3) : easeOutBack(plugT))
        plug.rotation.x = plugAngle
      }
    }

    const renderStill = () => {
      update(0.016, 0)
      for (let n = 0; n < 60; n++) update(0.016, 0) // settle springs
      renderer.render(scene, camera)
    }

    // While nobody is interacting, the idle sway renders at ~30 fps to halve GPU work.
    const loop = () => {
      raf = requestAnimationFrame(loop)
      const now = performance.now()
      const busy = hovering || autoQueue.length > 0 || phase !== 'picking' || pins.some((p) => Math.abs(p.v) > 0.001)
      if (!busy && now - lastFrame < 32) return
      const dt = Math.min((now - lastFrame) / 1000, 1 / 30)
      lastFrame = now
      update(dt, now)
      renderer.render(scene, camera)
    }
    function start() {
      if (running || reduce || !visible || document.hidden) return
      running = true
      lastFrame = performance.now()
      raf = requestAnimationFrame(loop)
    }
    const stop = () => { running = false; cancelAnimationFrame(raf) }

    const ro = new ResizeObserver(resize)
    ro.observe(host)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start(); else stop()
    })
    io.observe(host)
    const onVis = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', onVis)

    resize()
    if (reduce) renderStill()
    else start()

    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerleave', onLeave)
      canvas.removeEventListener('click', onTap)
      disposables.forEach((d) => d.dispose())
      renderer.dispose()
      canvas.remove()
    }
  }, [registerHandle])

  return <div ref={hostRef} className="absolute inset-0" />
}
