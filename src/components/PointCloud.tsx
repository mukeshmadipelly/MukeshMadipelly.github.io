import { useEffect, useRef, useState } from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"

const shapes = ["Trefoil knot", "Toroidal wave", "Figure eight"]
const { sin, cos, hypot, PI } = Math

function curve(t: number, shape: number) {
  if (shape === 0)
    return [
      sin(t) + 2 * sin(2 * t),
      cos(t) - 2 * cos(2 * t),
      -1.24 * sin(3 * t),
    ]
  const radius = 2 + (shape === 1 ? 0.38 : 0.9) * cos(3 * t)
  const angle = t * shape
  return [
    radius * cos(angle),
    radius * sin(angle),
    shape === 1 ? sin(3 * t) : sin(4 * t),
  ]
}

// Sweep a circle in the normal plane of each sample along the knot.
function cloud(shape: number, small: boolean) {
  const points = []
  const steps = small ? 320 : 480
  let seed = 382
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < steps; i++) {
    const t = (2 * PI * i) / steps
    const [x, y, z] = curve(t, shape)
    const [dx, dy, dz] = curve(t + 0.001, shape).map((v, k) => v - [x, y, z][k])
    const h = hypot(dx, dy)
    const len = hypot(h, dz)
    for (let j = 0; j < 80; j++) {
      const a = (j * PI) / 40 + t * 2
      const dust = random() < 0.11
      const r = (shape === 2 ? 0.51 : 0.76) + (dust ? random() ** 3 * 1.4 : 0)
      const u = cos(a) * r,
        v = sin(a) * r
      points.push({
        x: x + (-dy * u - (dx * dz * v) / len) / h,
        y: y + (dx * u - (dy * dz * v) / len) / h,
        z: z + (v * h) / len,
        light: dust ? random() * 0.5 : 0.55 + 0.45 * cos(a * 8 + t * 5) ** 2,
        size: dust ? random() * 1.6 : 0.65 + 0.45 * random(),
      })
    }
  }
  return points
}

export function PointCloud({ light }: { light: boolean }) {
  const [shape, setShape] = useState(0)
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    const reduced = matchMedia("(prefers-reduced-motion: reduce)")
    const points = cloud(shape, canvas.clientWidth < 480)
    let frame = 0,
      x = 0,
      y = 0
    function draw() {
      frame = 0
      if (!ctx) return
      const width = canvas.clientWidth
      const size = Math.round(width * Math.min(devicePixelRatio, 2))
      if (canvas.width !== size) canvas.width = canvas.height = size
      ctx.clearRect(0, 0, size, size)
      const scroll = reduced.matches ? 0 : Math.min(scrollY / innerHeight, 1)
      const a = -0.39 + scroll * 1.45 + (reduced.matches ? 0 : x)
      const b = -0.24 + scroll * 0.45 + (reduced.matches ? 0 : y)
      const ca = cos(a),
        sa = sin(a),
        cb = cos(b),
        sb = sin(b)
      const scale = size / (shape === 1 ? 7.4 : 8.55)
      ctx.globalCompositeOperation = light ? "source-over" : "lighter"
      const palette = light
        ? ["#015d62", "#00867b", "#008874"]
        : ["#087d83", "#23eac4", "#98ffdf"]
      for (const p of points) {
        const vx = ca * p.x - sa * p.y,
          vy = sa * p.x + ca * p.y
        const depth = sb * vy + cb * p.z
        const factor = 1 + depth * 0.055
        const dot = (size / 340) * p.size * factor
        ctx.fillStyle = palette[depth < -0.45 ? 0 : depth < 1 ? 1 : 2]
        ctx.globalAlpha =
          p.light * Math.min(1, Math.max(0.15, 0.61 + depth * 0.22))
        ctx.fillRect(
          size / 2 + vx * scale * factor,
          size * 0.48 + (vy * cb - p.z * sb) * scale * factor,
          dot,
          dot,
        )
      }
    }
    function update() {
      if (!frame && scrollY < innerHeight * 1.5)
        frame = requestAnimationFrame(draw)
    }
    function pointer(e: PointerEvent) {
      if (reduced.matches || e.pointerType !== "mouse") return
      x = (e.clientX / innerWidth - 0.5) * 0.6
      y = (e.clientY / innerHeight - 0.5) * 0.8
      update()
    }
    const resize = new ResizeObserver(update)
    resize.observe(canvas)
    reduced.addEventListener("change", update)
    window.addEventListener("pointermove", pointer)
    window.addEventListener("scroll", update)
    return () => {
      resize.disconnect()
      cancelAnimationFrame(frame)
      reduced.removeEventListener("change", update)
      window.removeEventListener("pointermove", pointer)
      window.removeEventListener("scroll", update)
    }
  }, [shape, light])
  return (
    <figure>
      <canvas ref={ref} aria-hidden="true" />
      <figcaption>
        <button
          aria-label="Previous shape"
          onClick={() => setShape((shape + 2) % 3)}
        >
          <ArrowLeft />
        </button>
        <span aria-live="polite">{shapes[shape]}</span>
        <button
          aria-label="Next shape"
          onClick={() => setShape((shape + 1) % 3)}
        >
          <ArrowRight />
        </button>
      </figcaption>
    </figure>
  )
}
