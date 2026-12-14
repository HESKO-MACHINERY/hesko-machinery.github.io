import { useEffect, useRef } from 'react'
import { shapeTargets } from '../announcement-and-navigation/shapes.js'

/* One of the hero silhouettes drawn in glowing dots on a dark tile. The dots gather into the shape
   the first time the tile comes into view; with reduced motion the finished picture is drawn at once. */
export default function DotPicture({ shape, className = '', count = 760 }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const target = shapeTargets(shape, count)
    const n = target.pts.length / 2

    let seed = shape.length * 977 + 13
    const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646
    const from = new Float32Array(n * 2), wait = new Float32Array(n), glow = new Float32Array(n)
    for (let i = 0; i < n; i++) {
      const a = rnd() * Math.PI * 2, r = 0.55 + rnd() * 0.5
      from[2 * i] = Math.cos(a) * r; from[2 * i + 1] = Math.sin(a) * r * 0.8
      wait[i] = rnd() * 0.35
      glow[i] = rnd()
    }

    let W = 0, H = 0, dpr = 1, progress = reduced ? 1 : 0, started = reduced, frame = 0, last = 0
    const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2)

    function draw() {
      if (!W) return
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, W, H)
      const scale = Math.min((W * 0.74) / target.w, (H * 0.62) / target.h)
      const cx = W / 2, cy = H * 0.52
      const xs = new Float32Array(n), ys = new Float32Array(n), done = new Uint8Array(n)
      for (let i = 0; i < n; i++) {
        const t = Math.min(1, Math.max(0, (progress - wait[i]) / 0.65)), e = ease(t)
        const fx = cx + from[2 * i] * W * 0.6, fy = cy + from[2 * i + 1] * H * 0.6
        xs[i] = fx + (cx + target.pts[2 * i] * scale - fx) * e
        ys[i] = fy + (cy + target.pts[2 * i + 1] * scale - fy) * e
        done[i] = t >= 1 ? 1 : 0
      }
      // The outline is joined into lines once both neighbours have arrived.
      const lines = new Path2D()
      for (let i = 0; i < n; i++) {
        const j = target.next[i]
        if (j < 0 || !done[i] || !done[j]) continue
        lines.moveTo(xs[i], ys[i]); lines.lineTo(xs[j], ys[j])
      }
      ctx.strokeStyle = '#a7d1ee'; ctx.globalAlpha = 0.45; ctx.lineWidth = 0.9; ctx.lineCap = 'round'
      ctx.stroke(lines)
      const bright = new Path2D(), soft = new Path2D()
      for (let i = 0; i < n; i++) {
        const edge = target.edge[i], s = edge ? 1.5 : 1.1
        ;(edge || glow[i] > 0.85 ? bright : soft).rect(xs[i] - s / 2, ys[i] - s / 2, s, s)
      }
      ctx.globalAlpha = 1
      ctx.fillStyle = '#5f9fd0'; ctx.fill(soft)
      ctx.shadowColor = '#7fc8ff'; ctx.shadowBlur = 6
      ctx.fillStyle = '#dff1ff'; ctx.fill(bright)
      ctx.shadowBlur = 0
    }

    function tick(now) {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0
      last = now
      progress = Math.min(1, progress + dt / 1.7)
      draw()
      frame = progress < 1 ? requestAnimationFrame(tick) : 0
    }

    function resize() {
      const box = canvas.getBoundingClientRect()
      if (!box.width) return
      dpr = Math.min(2, devicePixelRatio || 1)
      W = box.width; H = box.height
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr)
      draw()
    }

    const sizer = new ResizeObserver(resize)
    sizer.observe(canvas)
    const watcher = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || started) return
      started = true; watcher.disconnect()
      frame = requestAnimationFrame(tick)
    }, { threshold: 0.35 })
    watcher.observe(canvas)
    return () => { cancelAnimationFrame(frame); sizer.disconnect(); watcher.disconnect() }
  }, [shape, count])

  return <span className={'dot-picture ' + className} aria-hidden="true"><canvas ref={ref} /></span>
}
