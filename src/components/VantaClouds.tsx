import { useEffect, useRef } from "react"
import * as THREE from "three"

interface VantaCloudsProps {
  isDark: boolean
}

const VERTEX_SHADER = `
void main() {
  gl_Position = vec4(position, 1.0);
}
`

// Volumetric raymarched cloud shader from Vanta.js CLOUDS
const FRAGMENT_SHADER = `
uniform vec2 iResolution;
uniform vec2 iMouse;
uniform float iTime;

uniform float speed;
uniform vec3 skyColor;
uniform vec3 cloudColor;
uniform vec3 cloudShadowColor;
uniform vec3 sunColor;
uniform vec3 sunlightColor;
uniform vec3 sunGlareColor;
uniform vec3 backgroundColor;

float hash(float p) {
  p = fract(p * 0.011);
  p *= (p + 7.5);
  p *= (p + p);
  return fract(p);
}

float noise(vec3 x) {
  vec3 p = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  float n = p.x + p.y * 57.0 + 113.0 * p.z;
  return mix(
    mix(mix(hash(n + 0.0), hash(n + 1.0), f.x),
        mix(hash(n + 57.0), hash(n + 58.0), f.x), f.y),
    mix(mix(hash(n + 113.0), hash(n + 114.0), f.x),
        mix(hash(n + 170.0), hash(n + 171.0), f.x), f.y),
    f.z
  );
}

const float constantTime = 1000.0;

float map5(in vec3 p) {
  vec3 speed1 = vec3(0.5, 0.01, 1.0) * 0.5 * speed;
  vec3 q = p - speed1 * (iTime + constantTime);
  float f;
  f  = 0.50000 * noise(q); q = q * 2.02;
  f += 0.25000 * noise(q); q = q * 2.03;
  f += 0.12500 * noise(q); q = q * 2.01;
  f += 0.06250 * noise(q); q = q * 2.02;
  f += 0.03125 * noise(q);
  return clamp(1.5 - p.y - 2.0 + 1.75 * f, 0.0, 1.0);
}

float map4(in vec3 p) {
  vec3 speed1 = vec3(0.5, 0.01, 1.0) * 0.5 * speed;
  vec3 q = p - speed1 * (iTime + constantTime);
  float f;
  f  = 0.50000 * noise(q); q = q * 2.02;
  f += 0.25000 * noise(q); q = q * 2.03;
  f += 0.12500 * noise(q); q = q * 2.01;
  f += 0.06250 * noise(q);
  return clamp(1.5 - p.y - 2.0 + 1.75 * f, 0.0, 1.0);
}

float map3(in vec3 p) {
  vec3 speed1 = vec3(0.5, 0.01, 1.0) * 0.5 * speed;
  vec3 q = p - speed1 * (iTime + constantTime);
  float f;
  f  = 0.50000 * noise(q); q = q * 2.02;
  f += 0.25000 * noise(q); q = q * 2.03;
  f += 0.12500 * noise(q);
  return clamp(1.5 - p.y - 2.0 + 1.75 * f, 0.0, 1.0);
}

float map2(in vec3 p) {
  vec3 speed1 = vec3(0.5, 0.01, 1.0) * 0.5 * speed;
  vec3 q = p - speed1 * (iTime + constantTime);
  float f;
  f  = 0.50000 * noise(q); q = q * 2.02;
  f += 0.25000 * noise(q);
  return clamp(1.5 - p.y - 2.0 + 1.75 * f, 0.0, 1.0);
}

vec3 sundir = normalize(vec3(-1.0, 0.0, -1.0));

vec4 integrate(in vec4 sum, in float dif, in float den, in vec3 bgcol, in float t) {
  vec3 lin = cloudColor * 1.4 + sunlightColor * dif;
  vec4 col = vec4(mix(vec3(1.0, 0.95, 0.8), cloudShadowColor, den), den);
  col.xyz *= lin;
  col.xyz = mix(col.xyz, bgcol, 1.0 - exp(-0.003 * t * t));
  col.a *= 0.4;
  col.rgb *= col.a;
  return sum + col * (1.0 - sum.a);
}

#define MARCH(STEPS, MAPLOD) for (int i = 0; i < STEPS; i++) { vec3 pos = ro + t * rd; if (pos.y < -3.0 || pos.y > 2.0 || sum.a > 0.99) break; float den = MAPLOD(pos); if (den > 0.01) { float dif = clamp((den - MAPLOD(pos + 0.3 * sundir)) / 0.6, 0.0, 1.0); sum = integrate(sum, dif, den, bgcol, t); } t += max(0.075, 0.02 * t); }

vec4 raymarch(in vec3 ro, in vec3 rd, in vec3 bgcol) {
  vec4 sum = vec4(0.0);
  float t = 0.0;
  MARCH(20, map5);
  MARCH(25, map4);
  MARCH(30, map3);
  MARCH(40, map2);
  return clamp(sum, 0.0, 1.0);
}

mat3 setCamera(in vec3 ro, in vec3 ta, float cr) {
  vec3 cw = normalize(ta - ro);
  vec3 cp = vec3(sin(cr), cos(cr), 0.0);
  vec3 cu = normalize(cross(cw, cp));
  vec3 cv = normalize(cross(cu, cw));
  return mat3(cu, cv, cw);
}

vec4 render(in vec3 ro, in vec3 rd) {
  float sun = clamp(dot(sundir, rd), 0.0, 1.0);
  vec3 col = skyColor - rd.y * 0.2 * vec3(1.0, 0.5, 1.0) + 0.15 * 0.5;
  col += 0.2 * sunColor * pow(sun, 8.0);

  vec4 res = raymarch(ro, rd, col);
  col = col * (1.0 - res.w) + res.xyz;

  col += 0.2 * sunGlareColor * pow(sun, 3.0);
  return vec4(col, 1.0);
}

void main() {
  vec2 p = (-iResolution.xy + 2.0 * gl_FragCoord.xy) / iResolution.y;

  vec2 m = iMouse.xy / iResolution.xy;
  m.y = (1.0 - m.y) * 0.33 + 0.28;
  m.x *= 0.25;
  m.x += sin(iTime * 0.1 + 3.1415) * 0.25 + 0.25;

  vec3 ro = 4.0 * normalize(vec3(sin(3.0 * m.x), 0.4 * m.y, cos(3.0 * m.x)));
  vec3 ta = vec3(0.0, -1.0, 0.0);
  mat3 ca = setCamera(ro, ta, 0.0);
  vec3 rd = ca * normalize(vec3(p.xy, 1.5));

  gl_FragColor = render(ro, rd);
}
`

const DAY_PALETTE = {
  skyColor: 0x87ceeb,
  cloudColor: 0xf0f7ff,
  cloudShadowColor: 0x6b9ac4,
  sunColor: 0xffb347,
  sunGlareColor: 0xff9a62,
  sunlightColor: 0xffc078,
  backgroundColor: 0xffffff,
}

const NIGHT_PALETTE = {
  skyColor: 0x0b132b,
  cloudColor: 0x2a3958,
  cloudShadowColor: 0x070b18,
  sunColor: 0x6366f1,
  sunGlareColor: 0x38bdf8,
  sunlightColor: 0x818cf8,
  backgroundColor: 0x050814,
}

function toVec3(hex: number) {
  const c = new THREE.Color(hex)
  return new THREE.Vector3(c.r, c.g, c.b)
}

export function VantaClouds({ isDark }: VantaCloudsProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const targetPaletteRef = useRef(isDark ? NIGHT_PALETTE : DAY_PALETTE)
  const uniformsRef = useRef<Record<string, THREE.IUniform> | null>(null)

  useEffect(() => {
    targetPaletteRef.current = isDark ? NIGHT_PALETTE : DAY_PALETTE
  }, [isDark])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    } catch {
      return
    }

    const scale = window.innerWidth < 600 ? 6 : 3
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2) / scale)
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.domElement.style.width = "100%"
    renderer.domElement.style.height = "100%"
    renderer.domElement.style.display = "block"
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.Camera()
    camera.position.z = 1

    const initial = isDark ? NIGHT_PALETTE : DAY_PALETTE
    const uniforms: Record<string, THREE.IUniform> = {
      iTime: { value: 1 },
      iResolution: { value: new THREE.Vector2(window.innerWidth / scale, window.innerHeight / scale) },
      iMouse: { value: new THREE.Vector2(window.innerWidth / (2 * scale), window.innerHeight / (2 * scale)) },
      speed: { value: 1.0 },
      skyColor: { value: toVec3(initial.skyColor) },
      cloudColor: { value: toVec3(initial.cloudColor) },
      cloudShadowColor: { value: toVec3(initial.cloudShadowColor) },
      sunColor: { value: toVec3(initial.sunColor) },
      sunGlareColor: { value: toVec3(initial.sunGlareColor) },
      sunlightColor: { value: toVec3(initial.sunlightColor) },
      backgroundColor: { value: toVec3(initial.backgroundColor) },
    }
    uniformsRef.current = uniforms

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
    })
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material)
    scene.add(mesh)

    let mouseX = window.innerWidth / 2
    let mouseY = window.innerHeight / 2
    let easeX = mouseX
    let easeY = mouseY
    let currentScale = scale

    const onResize = () => {
      currentScale = window.innerWidth < 600 ? 6 : 3
      renderer.setSize(window.innerWidth, window.innerHeight)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2) / currentScale)
      uniforms.iResolution.value.set(
        renderer.domElement.width,
        renderer.domElement.height
      )
    }

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    window.addEventListener("resize", onResize)
    window.addEventListener("mousemove", onMouseMove, { passive: true })
    onResize()

    let rafId = 0
    let prevNow = performance.now()
    let t2 = 0

    const animate = () => {
      const now = performance.now()
      let dt = (now - prevNow) / (1000 / 60)
      dt = Math.max(0.2, Math.min(dt, 5))
      prevNow = now
      t2 += dt
      uniforms.iTime.value = 0.016667 * t2

      // Smooth mouse ease
      easeX += 0.05 * (mouseX - easeX)
      easeY += 0.05 * (mouseY - easeY)
      const dpr = renderer.getPixelRatio()
      uniforms.iMouse.value.set(easeX * dpr, easeY * dpr)

      // Smoothly interpolate palette colors on theme toggle
      const target = targetPaletteRef.current
      const colorKeys = [
        "skyColor",
        "cloudColor",
        "cloudShadowColor",
        "sunColor",
        "sunGlareColor",
        "sunlightColor",
        "backgroundColor",
      ] as const
      for (const key of colorKeys) {
        ;(uniforms[key].value as THREE.Vector3).lerp(toVec3(target[key]), 0.06)
      }

      renderer.render(scene, camera)
      rafId = requestAnimationFrame(animate)
    }

    rafId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener("resize", onResize)
      window.removeEventListener("mousemove", onMouseMove)
      mesh.geometry.dispose()
      material.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none"
    />
  )
}
