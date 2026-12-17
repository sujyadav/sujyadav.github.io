'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { PORTRAIT_ASPECT as ASP, PORTRAIT_B64, PORTRAIT_N as N } from './portraitDots'

const SCALE = 2.0

export function HeroPortrait() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = ref.current
    if (!host) return
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches

    // decode dots
    const raw = atob(PORTRAIT_B64)
    const bytes = new Uint8Array(raw.length)
    for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i)
    const xq = new Uint16Array(bytes.buffer, 0, N)
    const yq = new Uint16Array(bytes.buffer, 2 * N, N)
    const sq = new Uint8Array(bytes.buffer, 4 * N, N)

    const pos = new Float32Array(N * 3)
    const rnd = new Float32Array(N)
    const shade = new Float32Array(N)
    for (let i = 0; i < N; i++) {
      const nx = xq[i] / 65535, ny = yq[i] / 65535, s = sq[i] / 255
      pos[i * 3] = (nx - 0.5) * ASP * SCALE
      pos[i * 3 + 1] = (0.5 - ny) * SCALE
      pos[i * 3 + 2] = (s - 0.4) * 0.14 + (Math.random() - 0.5) * 0.03
      rnd[i] = Math.random()
      shade[i] = s
    }

    const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance', alpha: true })
    renderer.setClearColor(0x000000, 0)
    const dpr = Math.min(devicePixelRatio || 1, 2)
    renderer.setPixelRatio(dpr)
    host.appendChild(renderer.domElement)
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.display = 'block'

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100)
    const root = new THREE.Group()
    scene.add(root)

    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    g.setAttribute('aRand', new THREE.BufferAttribute(rnd, 1))
    g.setAttribute('aShade', new THREE.BufferAttribute(shade, 1))
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 3)

    const uniforms = {
      uTime: { value: 0 }, uAssemble: { value: reduce ? 1 : 0 }, uSize: { value: 0.0075 },
      uPix: { value: 600 }, uShine: { value: 99 }, uLight: { value: new THREE.Vector2(-1.3, 1.0) },
      uDot: { value: new THREE.Color(0xe0b24a) }, uGlow: { value: new THREE.Color(0xffe79a) },
    }
    const mat = new THREE.ShaderMaterial({
      uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `
      attribute float aRand; attribute float aShade;
      uniform float uTime,uAssemble,uSize,uPix,uShine; uniform vec2 uLight;
      varying float vB; varying float vWarm; varying float vA;
      float easeIO(float t){ return t<0.5?4.0*t*t*t:1.0-pow(-2.0*t+2.0,3.0)/2.0; }
      void main(){
        vec3 home = position;
        home.z += sin(uTime*1.3 + aRand*60.0)*0.004;
        float t = clamp((uAssemble - aRand*0.4)/0.6, 0.0, 1.0);
        float e = easeIO(t);
        float ang = aRand*6.2831853;
        float rr = 1.15 + (fract(sin(aRand*91.7)*43758.5453)-0.5)*0.06;
        vec3 start = vec3(cos(ang)*rr, sin(ang)*rr, 0.0);
        vec3 p = mix(start, home, e);
        float r2 = fract(sin(aRand*53.3)*24634.6345);
        p.z += sin(e*3.14159)*(0.4+r2*0.5);
        float d = distance(p.xy, uLight);
        float boost = exp(-d*d*7.0);
        vWarm = boost;
        float band = (home.y - home.x*0.5) - uShine;
        float shine = exp(-band*band*4.0);
        float base = 0.40 + aShade*0.78;
        vB = base*(0.7+r2*0.5) + boost*1.15 + shine*1.0;
        vA = mix(0.6,1.0,e);
        vec4 mv = modelViewMatrix*vec4(p,1.0);
        float size = uSize*(0.5 + aShade*1.15 + r2*0.5)*(1.0+boost*1.3+shine*0.5);
        gl_PointSize = size*uPix/(-mv.z);
        gl_Position = projectionMatrix*mv;
      }`,
      fragmentShader: `
      precision highp float;
      varying float vB; varying float vWarm; varying float vA;
      uniform vec3 uDot,uGlow;
      void main(){
        vec2 c = gl_PointCoord-0.5; float r=length(c);
        if(r>0.5) discard;
        float a = exp(-16.0*r*r)*vA;
        vec3 col = mix(uDot,uGlow, clamp(vWarm,0.0,1.0)*0.9);
        gl_FragColor = vec4(col*vB, a);
      }`,
    })
    const points = new THREE.Points(g, mat)
    points.frustumCulled = false
    root.add(points)

    // dust
    const DN = 150
    const dp = new Float32Array(DN * 3), dr = new Float32Array(DN)
    for (let i = 0; i < DN; i++) {
      dp[i * 3] = (Math.random() - 0.5) * 4.4; dp[i * 3 + 1] = (Math.random() - 0.5) * 3.4
      dp[i * 3 + 2] = (Math.random() - 0.5) * 1.5 + 0.3; dr[i] = Math.random()
    }
    const dg = new THREE.BufferGeometry()
    dg.setAttribute('position', new THREE.BufferAttribute(dp, 3))
    dg.setAttribute('aRand', new THREE.BufferAttribute(dr, 1))
    dg.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 6)
    const dustOn = { value: reduce ? 1 : 0 }
    const dm = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uTime: uniforms.uTime, uDpr: { value: dpr }, uOn: dustOn },
      vertexShader: `uniform float uTime,uDpr,uOn; attribute float aRand; varying float vb;
       void main(){ vec3 p=position; p.y += mod(uTime*(0.03+aRand*0.05), 3.4); if(p.y>1.7)p.y-=3.4;
         p.x += sin(uTime*0.2+aRand*40.0)*0.12; vb=(0.08+aRand*0.14)*uOn;
         vec4 mv=modelViewMatrix*vec4(p,1.0); gl_PointSize=(1.6+aRand*2.6)*uDpr; gl_Position=projectionMatrix*mv; }`,
      fragmentShader: `precision highp float; varying float vb; void main(){ vec2 c=gl_PointCoord-0.5; float r=length(c); if(r>0.5)discard; gl_FragColor=vec4(vec3(0.95,0.85,0.58)*vb, exp(-16.0*r*r)*vb*3.0);} `,
    })
    const dust = new THREE.Points(dg, dm)
    dust.frustumCulled = false
    root.add(dust)

    let W = 1, H = 1
    function resize() {
      W = host!.clientWidth || 1; H = host!.clientHeight || 1
      renderer.setSize(W, H, false)
      camera.aspect = W / H
      const mobile = W / H < 1.1
      const fov = 32 * Math.PI / 180, tan = Math.tan(fov / 2)
      const mh = mobile ? 0.60 : 0.80, mw = mobile ? 0.70 : 0.84
      const portraitH = SCALE / mh, portraitW = SCALE * ASP / mw
      const dH = portraitH / (2 * tan), dW = portraitW / (2 * tan * (W / H))
      const dist = Math.max(dH, dW)
      camera.position.set(0, 0, dist)
      camera.lookAt(0, 0, 0)
      camera.updateProjectionMatrix()
      uniforms.uPix.value = (H * dpr) / (2 * tan)
      // on wide screens push the portrait right (text sits left);
      // on narrow screens drop it lower so the name clears the face.
      root.position.x = mobile ? 0 : 0.42
      root.position.y = mobile ? -0.5 : 0
    }
    const ro = new ResizeObserver(resize)
    ro.observe(host)
    resize()

    const light = uniforms.uLight.value
    const targetL = new THREE.Vector2(-1.1, 1.0)
    let tiltX = 0, tiltY = 0, tiltTX = 0, tiltTY = 0, lastMove = -10, hasPointer = false
    const ray = new THREE.Raycaster()
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -0.4)
    function onMove(ev: PointerEvent) {
      const rect = host!.getBoundingClientRect()
      const nx = ((ev.clientX - rect.left) / rect.width) * 2 - 1
      const ny = -((ev.clientY - rect.top) / rect.height) * 2 + 1
      ray.setFromCamera(new THREE.Vector2(nx, ny), camera)
      const hit = new THREE.Vector3()
      if (ray.ray.intersectPlane(plane, hit)) targetL.set(hit.x - root.position.x, hit.y)
      tiltTX = nx * 0.16; tiltTY = -ny * 0.1; hasPointer = true; lastMove = clock.getElapsedTime()
    }
    host.addEventListener('pointermove', onMove)
    host.addEventListener('pointerdown', onMove)

    const clock = new THREE.Clock()
    let assembleStart = reduce ? -999 : 0.25
    let shineStart = -1
    const lerp = (a: number, b: number, f: number) => a + (b - a) * f
    let raf = 0
    function frame() {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(clock.getDelta(), 0.05)
      const t = clock.getElapsedTime()
      uniforms.uTime.value = reduce ? 0 : t
      if (!reduce) {
        const a = Math.min(1, Math.max(0, (t - assembleStart) / 2.2))
        uniforms.uAssemble.value = a
        dustOn.value = lerp(dustOn.value, 1, 1 - Math.exp(-dt * 0.8))
        if (a >= 1 && shineStart < 0 && uniforms.uShine.value === 99) shineStart = t + 0.1
        if (shineStart > 0) {
          const s = (t - shineStart) / 2.0
          if (s >= 0 && s <= 1) uniforms.uShine.value = 1.6 - (1 - (1 - s) * (1 - s)) * 4.2
          else if (s > 1) { uniforms.uShine.value = 99; shineStart = -2 }
        }
        if (!hasPointer || (t - lastMove) > 1.8) {
          targetL.set(1.6 * Math.sin(t * 0.45), 0.5 + 0.7 * Math.cos(t * 0.33))
          tiltTX = 0.1 * Math.sin(t * 0.3); tiltTY = 0.06 * Math.cos(t * 0.27)
        }
        light.x = lerp(light.x, targetL.x, 1 - Math.exp(-dt * 5))
        light.y = lerp(light.y, targetL.y, 1 - Math.exp(-dt * 5))
        tiltX = lerp(tiltX, tiltTX, 1 - Math.exp(-dt * 3))
        tiltY = lerp(tiltY, tiltTY, 1 - Math.exp(-dt * 3))
        root.rotation.y = tiltX; root.rotation.x = tiltY
      } else {
        light.set(0.9, 0.6)
      }
      renderer.render(scene, camera)
    }
    frame()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerdown', onMove)
      g.dispose(); mat.dispose(); dg.dispose(); dm.dispose(); renderer.dispose()
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={ref} aria-hidden="true" className="absolute inset-0" />
}
