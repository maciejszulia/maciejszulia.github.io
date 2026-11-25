// Hero background: one fragment shader on a full-screen quad. Loaded lazily by HeroBackground (src/fx.tsx).
import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Vector3 } from 'three'

const vertexShader = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`

const fragmentShader = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uAspect;
uniform vec3 uBg;
uniform vec3 uA;
uniform vec3 uB;
varying vec2 vUv;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + 0.17; a *= 0.5; }
  return v;
}
void main() {
  vec2 p = vec2(vUv.x * uAspect, vUv.y);
  float t = uTime * 0.05;
  vec2 q = vec2(fbm(p * 1.4 + vec2(0.0, t)), fbm(p * 1.4 + vec2(5.2, -t)));
  float n = fbm(p * 1.2 + q * 1.6 + vec2(t * 0.6, 0.0));
  float bands = 0.5 + 0.5 * sin((p.y * 3.0 + p.x * 1.3 + n * 4.0 - t * 2.0) * 3.14159);
  float w = smoothstep(0.5, 1.0, bands) * smoothstep(0.15, 0.7, n);
  vec3 col = mix(uBg, mix(uA, uB, q.x), w);
  col = mix(uBg, col, 0.25 + 0.75 * smoothstep(0.05, 0.6, vUv.x));
  gl_FragColor = vec4(col, 1.0);
}`

// sRGB values converted from OKLCH. Dark: background oklch(0.16 0.01 260), bands oklch(0.35 0.10 130) and
// oklch(0.28 0.07 150), so no pixel is lighter than OKLCH 0.35. Light: pale bands on the light background.
const PALETTE = {
  dark: { bg: [0.042, 0.052, 0.069], a: [0.158, 0.266, 0.0], b: [0.025, 0.196, 0.082] },
  light: { bg: [0.983, 0.981, 0.969], a: [0.858, 0.943, 0.779], b: [0.865, 0.967, 0.881] },
} as const

type Theme = keyof typeof PALETTE
const readTheme = (): Theme => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')

// One hero per page, so one module-level set of uniforms.
const uniforms = { uTime: { value: 0 }, uAspect: { value: 1 }, uBg: { value: new Vector3() }, uA: { value: new Vector3() }, uB: { value: new Vector3() } }

function Bands({ theme }: { theme: Theme }) {
  useEffect(() => {
    const p = PALETTE[theme]
    uniforms.uBg.value.fromArray(p.bg)
    uniforms.uA.value.fromArray(p.a)
    uniforms.uB.value.fromArray(p.b)
  }, [theme])
  useFrame(({ size }, delta) => {
    uniforms.uTime.value += Math.min(delta, 0.1)
    uniforms.uAspect.value = size.width / size.height
  })
  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial vertexShader={vertexShader} fragmentShader={fragmentShader} uniforms={uniforms} depthWrite={false} depthTest={false} />
    </mesh>
  )
}

export default function HeroCanvas() {
  const wrap = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)
  const [hidden, setHidden] = useState(false)
  const [ready, setReady] = useState(false)
  const [theme, setTheme] = useState<Theme>(readTheme)
  useEffect(() => {
    // Rendering stops while the hero is off screen or the tab is hidden.
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    if (wrap.current) io.observe(wrap.current)
    const onVisibility = () => setHidden(document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    const mo = new MutationObserver(() => setTheme(readTheme()))
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => {
      io.disconnect()
      mo.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])
  return (
    <div ref={wrap} aria-hidden="true" className={`hero-canvas absolute inset-0 -z-10 transition-opacity duration-1000 ${ready ? 'opacity-100' : 'opacity-0'}`}>
      <Canvas
        frameloop={visible && !hidden ? 'always' : 'never'}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: false, powerPreference: 'low-power' }}
        onCreated={({ gl }) => {
          gl.domElement.setAttribute('aria-hidden', 'true')
          setReady(true)
        }}
      >
        <Bands theme={theme} />
      </Canvas>
    </div>
  )
}
