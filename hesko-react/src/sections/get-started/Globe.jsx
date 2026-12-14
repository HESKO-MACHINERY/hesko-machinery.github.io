import { useEffect, useRef } from 'react'
import { MASK, MASK_COLS, MASK_ROWS } from './land.js'

/* Particle Earth on a 2D canvas: land as scattered glowing dots that brighten toward the limb,
   sparks over the ocean, a dusty shell around the planet, two orbit rings, and light beams
   that rise from port cities. The dots are drawn on their own layer and bloomed with a blur.
   Drag to turn it; it spins slowly on its own unless the user prefers reduced motion. */

const RAD = Math.PI / 180
const HOME = [40.98, 28.87] // Bakırköy, İstanbul
// Unlabelled port and industrial cities, used only as beam sources.
const HUBS = [
  [51.92, 4.48], [53.55, 9.99], [31.23, 121.47], [1.29, 103.85], [25.27, 55.3], [18.95, 72.83],
  [33.74, -118.26], [40.68, -74.04], [-23.96, -46.33], [6.45, 3.39], [-29.87, 31.03], [-33.86, 151.21],
  [35.65, 139.84], [35.1, 129.04], [44.72, 37.77], [31.2, 29.92], [36.8, 34.63], [40.41, 49.87],
  [43.24, 76.89], [41.3, 69.24], [55.75, 37.62], [43.12, 131.89], [29.76, -95.37], [8.95, -79.57],
  [-34.6, -58.38], [21.49, 39.19], [24.86, 67.01], [6.93, 79.85], [-31.95, 115.86], [59.93, 30.31],
]
const VIEW_TILT = 24 * RAD
const SPIN_SPEED = 5 * RAD // per second
const BEAM_MAX = 0.36 // beam length as a share of the radius; keeps every tip inside the canvas

function random(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

let landGrid
function isLand(lat, lon) {
  if (!landGrid) {
    landGrid = new Uint8Array(MASK_COLS * MASK_ROWS)
    MASK.split(',').forEach((row, r) => {
      for (let i = 0; i + 3 < row.length; i += 4) {
        landGrid.fill(1, r * MASK_COLS + parseInt(row.slice(i, i + 2), 36), r * MASK_COLS + parseInt(row.slice(i + 2, i + 4), 36))
      }
    })
  }
  const r = Math.min(MASK_ROWS - 1, Math.floor(((90 - lat) / 180) * MASK_ROWS))
  const c = (((Math.floor(((lon + 180) / 360) * MASK_COLS)) % MASK_COLS) + MASK_COLS) % MASK_COLS
  return landGrid[r * MASK_COLS + c] === 1
}

const unit = (lat, lon) => [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)]

/* Evenly spread but irregular points: a latitude/longitude lattice `step` degrees apart with every
   point nudged at random inside its cell. Packed as x, y, z and a random brightness 0..1. */
function scatter(step, keep, rnd) {
  const out = []
  for (let lat = -90 + step / 2; lat < 90; lat += step) {
    const n = Math.max(1, Math.round((360 * Math.cos(lat * RAD)) / step))
    for (let k = 0; k < n; k++) {
      const la = Math.max(-89.9, Math.min(89.9, lat + (rnd() - 0.5) * step))
      const lo = -180 + ((k + rnd()) * 360) / n
      const glow = rnd()
      if (keep(la, lo)) out.push(...unit(la, lo), glow)
    }
  }
  return new Float32Array(out)
}

const LEVELS = 8
const LAND_COLORS = Array.from({ length: LEVELS }, (_, i) => {
  const f = i / (LEVELS - 1), a = [52, 112, 168], b = [228, 246, 255]
  return `rgb(${a.map((v, k) => Math.round(v + (b[k] - v) * f)).join(',')})`
})

export default function Globe({ label }) {
  const canvasRef = useRef(null)
  const labelRef = useRef(label)
  const redrawRef = useRef(null)
  labelRef.current = label
  useEffect(() => { redrawRef.current?.() }, [label])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const rnd = random(2050)

    const hubs = HUBS.map(([lat, lon]) => ({ v: unit(lat, lon), len: 0.12 + rnd() * 0.2, phase: rnd() * 6.28, speed: 0.25 + rnd() * 0.2 }))
    hubs.push({ v: unit(...HOME), len: BEAM_MAX, phase: 0, speed: 0.4, home: true })
    const markers = Array.from({ length: 34 }, () => {
      const lat = Math.asin(rnd() * 1.7 - 0.85) / RAD, lon = rnd() * 360 - 180
      return { v: unit(lat, lon), r: 0.012 + rnd() * 0.014 }
    })
    const stars = Array.from({ length: 150 }, () => ({ x: rnd(), y: rnd(), a: 0.15 + rnd() * 0.5, s: rnd() < 0.15 ? 1.4 : 0.9, phase: rnd() * 6.28 }))
    const rings = [
      { k: 1.2, tilt: 0.3, roll: -0.42, sats: [0, 2.4] },
      { k: 1.34, tilt: -0.2, roll: 0.6, sats: [1.2] },
    ]

    // A loose cloud of dust around the planet, turning with it.
    const shell = new Float32Array(1700 * 4)
    for (let i = 0; i < shell.length; i += 4) {
      const lat = Math.asin(rnd() * 2 - 1) / RAD, lon = rnd() * 360 - 180
      const lift = 1.025 + 0.2 * rnd() ** 2.2 + 0.035 * Math.sin(lon * RAD * 3 + lat * RAD * 2)
      const [x, y, z] = unit(lat, lon)
      shell[i] = x * lift; shell[i + 1] = y * lift; shell[i + 2] = z * lift; shell[i + 3] = rnd()
    }
    const bloom = 'filter' in ctx

    let W = 0, H = 0, dpr = 1, R = 0, step = 0, land, ocean, under, over, dots, dctx
    let spin = -55 * RAD, tilt = VIEW_TILT, velocity = 0
    let drag = null, frame = 0, visible = true, last = performance.now(), clock = 0

    function resize() {
      const box = canvas.getBoundingClientRect()
      if (!box.width) return
      dpr = Math.min(2, devicePixelRatio || 1)
      W = box.width; H = box.height
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr)
      R = Math.min(W, H) * 0.36
      // About 3.2 CSS px between dots at the centre of the disc, rounded so small resizes reuse the points.
      const next = Math.min(1.6, Math.max(0.8, Math.round(((3.2 / R) / RAD) * 10) / 10))
      if (next !== step) {
        step = next
        const seeded = random(7)
        land = scatter(step, isLand, seeded)
        ocean = scatter(step * 2.4, (lat, lon) => !isLand(lat, lon), seeded)
      }
      paintLayers()
      draw()
    }

    // The halo, the planet's body and the bright limb never move, so they are painted once per size.
    function layer(paint) {
      const c = document.createElement('canvas')
      c.width = canvas.width; c.height = canvas.height
      const g = c.getContext('2d')
      g.setTransform(dpr, 0, 0, dpr, 0, 0)
      paint(g, W / 2, H / 2)
      return c
    }
    function paintLayers() {
      dots = layer(() => {})
      dctx = dots.getContext('2d')
      under = layer((g, cx, cy) => {
        const halo = g.createRadialGradient(cx, cy, R * 0.95, cx, cy, R * 1.32)
        halo.addColorStop(0, 'rgba(90,160,230,.16)'); halo.addColorStop(1, 'rgba(90,160,230,0)')
        g.fillStyle = halo
        g.beginPath(); g.arc(cx, cy, R * 1.32, 0, Math.PI * 2); g.fill()
        const body = g.createRadialGradient(cx - R * 0.3, cy - R * 0.35, R * 0.1, cx, cy, R)
        body.addColorStop(0, '#0c1c2e'); body.addColorStop(1, '#040a14')
        g.fillStyle = body
        g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.fill()
      })
      over = layer((g, cx, cy) => {
        const rim = g.createRadialGradient(cx, cy, R * 0.8, cx, cy, R * 1.08)
        rim.addColorStop(0, 'rgba(127,200,255,0)')
        rim.addColorStop(0.55, 'rgba(127,200,255,.08)')
        rim.addColorStop(0.69, 'rgba(160,215,255,.3)')
        rim.addColorStop(0.715, 'rgba(210,238,255,.5)')
        rim.addColorStop(0.76, 'rgba(127,200,255,.18)')
        rim.addColorStop(1, 'rgba(127,200,255,0)')
        g.fillStyle = rim
        g.beginPath(); g.arc(cx, cy, R * 1.08, 0, Math.PI * 2); g.fill()
      })
    }

    // Rotate a unit vector by the current spin (around the axis) and tilt (toward the viewer).
    const cs = { s: 0, c: 1, ts: 0, tc: 1 }
    function turn(x, y, z, out) {
      const x1 = x * cs.c + z * cs.s, z1 = z * cs.c - x * cs.s
      out[0] = x1; out[1] = y * cs.tc - z1 * cs.ts; out[2] = y * cs.ts + z1 * cs.tc
      return out
    }

    const p = [0, 0, 0]
    function ellipseOnSurface(v, r) {
      const [x, y, z] = v
      const cx = W / 2 + R * x, cy = H / 2 - R * y, turnTo = Math.atan2(-y, x), rx = Math.max(0.01, R * r * z)
      ctx.moveTo(cx + rx * Math.cos(turnTo), cy + rx * Math.sin(turnTo))
      ctx.ellipse(cx, cy, rx, R * r, turnTo, 0, Math.PI * 2)
    }

    function ringPoint(ring, a) {
      const x0 = Math.cos(a), z0 = Math.sin(a)
      const y1 = -z0 * Math.sin(ring.tilt), z1 = z0 * Math.cos(ring.tilt)
      const x2 = x0 * Math.cos(ring.roll) - y1 * Math.sin(ring.roll), y2 = x0 * Math.sin(ring.roll) + y1 * Math.cos(ring.roll)
      return [x2 * ring.k, y2 * ring.k, z1 * ring.k]
    }

    function drawRings(front) {
      const n = 160
      ctx.lineWidth = 1
      for (const ring of rings) {
        ctx.beginPath()
        for (let i = 0; i < n; i++) {
          const a = ringPoint(ring, (i / n) * Math.PI * 2), b = ringPoint(ring, ((i + 1) / n) * Math.PI * 2)
          if ((a[2] + b[2] >= 0) !== front) continue
          ctx.moveTo(W / 2 + R * a[0], H / 2 - R * a[1]); ctx.lineTo(W / 2 + R * b[0], H / 2 - R * b[1])
        }
        ctx.strokeStyle = front ? 'rgba(127,200,255,.34)' : 'rgba(127,200,255,.12)'
        ctx.stroke()
        for (const s of ring.sats) {
          const q = ringPoint(ring, s + clock * 0.08 * (ring.k > 1.3 ? -1 : 1))
          if ((q[2] >= 0) !== front) continue
          ctx.fillStyle = front ? '#e5f5ff' : 'rgba(127,200,255,.4)'
          ctx.fillRect(W / 2 + R * q[0] - 1.5, H / 2 - R * q[1] - 1.5, 3, 3)
        }
      }
    }

    function drawBeams(front) {
      for (const h of hubs) {
        turn(h.v[0], h.v[1], h.v[2], p)
        if ((p[2] >= 0) !== front || p[2] < -0.55) continue
        const breathe = reduced ? 0.9 : 0.82 + 0.18 * Math.sin(clock * 0.9 + h.phase)
        const len = h.len * breathe
        const x0 = W / 2 + R * p[0], y0 = H / 2 - R * p[1]
        const x1 = W / 2 + R * (1 + len) * p[0], y1 = H / 2 - R * (1 + len) * p[1]
        if (Math.hypot(x1 - x0, y1 - y0) < 1) continue
        const fade = front ? 1 : Math.min(1, (p[2] + 0.55) / 0.3)
        const g = ctx.createLinearGradient(x0, y0, x1, y1)
        g.addColorStop(0, `rgba(255,255,255,${0.95 * fade})`)
        g.addColorStop(0.25, `rgba(196,232,255,${0.7 * fade})`)
        g.addColorStop(1, 'rgba(127,200,255,0)')
        ctx.strokeStyle = g
        ctx.lineCap = 'round'
        ctx.globalAlpha = 0.28; ctx.lineWidth = h.home ? 7 : 5
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke()
        ctx.globalAlpha = 1; ctx.lineWidth = h.home ? 2 : 1.4
        ctx.stroke()
        if (!reduced) {
          // A brighter packet runs up each beam now and then.
          const run = (clock * h.speed + h.phase) % 1.8
          if (run < 1) {
            const e = run * run
            ctx.fillStyle = `rgba(255,255,255,${(1 - run) * fade})`
            ctx.beginPath(); ctx.arc(x0 + (x1 - x0) * e, y0 + (y1 - y0) * e, h.home ? 2.2 : 1.6, 0, Math.PI * 2); ctx.fill()
          }
        }
      }
    }

    function draw() {
      if (!W) return
      cs.s = Math.sin(spin); cs.c = Math.cos(spin); cs.ts = Math.sin(tilt); cs.tc = Math.cos(tilt)
      const cx = W / 2, cy = H / 2
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, W, H)

      for (const s of stars) {
        ctx.globalAlpha = reduced ? s.a : s.a * (0.6 + 0.4 * Math.sin(clock * 1.3 + s.phase))
        ctx.fillStyle = '#cfe9ff'
        ctx.fillRect(s.x * W, s.y * H, s.s, s.s)
      }
      ctx.globalAlpha = 1

      // The hot loops: rotation is written out inline and the back half is rejected on depth alone.
      const { s: sn, c: cn, ts, tc } = cs
      const dust = [new Path2D(), new Path2D()], dustBack = new Path2D()
      for (let i = 0; i < shell.length; i += 4) {
        const x = shell[i], y = shell[i + 1], z = shell[i + 2], z1 = z * cn - x * sn
        const sx = cx + R * (x * cn + z * sn), sy = cy - R * (y * tc - z1 * ts), size = shell[i + 3] > 0.85 ? 1.6 : 1.1
        ;(y * ts + z1 * tc >= 0 ? dust[shell[i + 3] > 0.6 ? 1 : 0] : dustBack).rect(sx - size / 2, sy - size / 2, size, size)
      }

      // Everything behind the planet is drawn first, so the opaque disc hides it.
      drawRings(false)
      drawBeams(false)
      ctx.fillStyle = 'rgba(150,205,245,.32)'
      ctx.fill(dustBack)
      ctx.drawImage(under, 0, 0, W, H)

      dctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      dctx.clearRect(0, 0, W, H)
      const sparks = [new Path2D(), new Path2D()]
      for (let i = 0; i < ocean.length; i += 4) {
        const x = ocean[i], y = ocean[i + 1], z = ocean[i + 2], z1 = z * cn - x * sn
        if (y * ts + z1 * tc <= 0.03) continue
        const bright = ocean[i + 3] > 0.9, size = bright ? 1.5 : 1.1
        sparks[bright ? 1 : 0].rect(cx + R * (x * cn + z * sn) - size / 2, cy - R * (y * tc - z1 * ts) - size / 2, size, size)
      }
      dctx.fillStyle = 'rgba(102,166,212,.28)'; dctx.fill(sparks[0])
      dctx.fillStyle = 'rgba(200,235,255,.8)'; dctx.fill(sparks[1])

      // Each dot is two crossed bars: at this size that reads as a round point and costs little more than a square.
      const size = Math.max(1.2, R * step * RAD * 0.48), half = size / 2, side = size * 0.62, inset = side / 2
      const paths = Array.from({ length: LEVELS }, () => new Path2D())
      for (let i = 0; i < land.length; i += 4) {
        const x = land[i], y = land[i + 1], z = land[i + 2], z1 = z * cn - x * sn
        const depth = y * ts + z1 * tc
        if (depth <= 0.01) continue
        // Bright everywhere, brighter toward the limb, and every dot a little different.
        const f = 1 - depth, px = cx + R * (x * cn + z * sn), py = cy - R * (y * tc - z1 * ts)
        const path = paths[Math.min(LEVELS - 1, (f * f * 5 + land[i + 3] * 3.2) | 0)]
        path.rect(px - half, py - inset, size, side)
        path.rect(px - inset, py - half, side, size)
      }
      paths.forEach((path, level) => { dctx.fillStyle = LAND_COLORS[level]; dctx.fill(path) })
      dctx.fillStyle = 'rgba(150,205,245,.45)'; dctx.fill(dust[0])
      dctx.fillStyle = 'rgba(214,240,255,.85)'; dctx.fill(dust[1])

      // Draw the dots, then bloom them: a tight blur for the glow on every dot, a wide one for the haze.
      ctx.save()
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.drawImage(dots, 0, 0)
      if (bloom) {
        ctx.globalCompositeOperation = 'lighter'
        ctx.filter = `blur(${1.5 * dpr}px)`; ctx.globalAlpha = 0.85; ctx.drawImage(dots, 0, 0)
        ctx.filter = `blur(${6 * dpr}px)`; ctx.globalAlpha = 0.5; ctx.drawImage(dots, 0, 0)
      }
      ctx.restore()

      ctx.strokeStyle = 'rgba(127,200,255,.22)'
      ctx.lineWidth = 1
      ctx.beginPath()
      for (const m of markers) {
        const v = turn(m.v[0], m.v[1], m.v[2], [0, 0, 0])
        if (v[2] >= 0.15) ellipseOnSurface(v, m.r)
      }
      ctx.stroke()

      ctx.globalCompositeOperation = 'lighter'
      ctx.drawImage(over, 0, 0, W, H)

      for (const h of hubs) {
        const v = turn(h.v[0], h.v[1], h.v[2], [0, 0, 0])
        if (v[2] < 0.02) continue
        const x = cx + R * v[0], y = cy - R * v[1], r = h.home ? 9 : 5
        const glow = ctx.createRadialGradient(x, y, 0, x, y, r)
        glow.addColorStop(0, `rgba(255,255,255,${0.9 * Math.min(1, v[2] * 4)})`); glow.addColorStop(1, 'rgba(127,200,255,0)')
        ctx.fillStyle = glow
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill()
      }
      drawBeams(true)
      ctx.globalCompositeOperation = 'source-over'

      // İstanbul: a ring marker on the surface, a pulse, and its name.
      const home = hubs[hubs.length - 1]
      const v = turn(home.v[0], home.v[1], home.v[2], [0, 0, 0])
      if (v[2] > 0.02) {
        const x = cx + R * v[0], y = cy - R * v[1], show = Math.min(1, v[2] * 4)
        ctx.lineWidth = 1.5
        ctx.strokeStyle = `rgba(229,245,255,${show})`
        ctx.beginPath(); ellipseOnSurface(v, 0.03); ctx.stroke()
        if (!reduced) {
          const pulse = (clock * 0.45) % 1
          ctx.strokeStyle = `rgba(127,200,255,${(1 - pulse) * 0.8 * show})`
          ctx.beginPath(); ellipseOnSurface(v, 0.03 + pulse * 0.09); ctx.stroke()
        }
        if (labelRef.current && v[2] > 0.12) {
          ctx.globalAlpha = Math.min(1, (v[2] - 0.12) * 4)
          ctx.font = '500 11px "JetBrains Mono", ui-monospace, monospace'
          ctx.textBaseline = 'middle'
          const text = labelRef.current.toLocaleUpperCase()
          const left = v[0] > 0.45
          ctx.textAlign = left ? 'right' : 'left'
          const tx = x + (left ? -16 : 16), ty = y + 14
          ctx.fillStyle = 'rgba(3,7,16,.7)'
          const w = ctx.measureText(text).width
          ctx.fillRect(left ? tx - w - 6 : tx - 6, ty - 9, w + 12, 18)
          ctx.fillStyle = '#e5f5ff'
          ctx.fillText(text, tx, ty + 0.5)
          ctx.globalAlpha = 1
        }
      }

      drawRings(true)
    }

    function tick(now) {
      frame = 0
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (!reduced) clock += dt
      if (!drag) {
        spin += velocity * dt + (reduced ? 0 : SPIN_SPEED * dt)
        velocity *= Math.exp(-dt * 2.5)
        if (Math.abs(velocity) < 0.002) velocity = 0
        tilt += (VIEW_TILT - tilt) * Math.min(1, dt * 1.2)
      }
      draw()
      const settled = !drag && velocity === 0 && Math.abs(VIEW_TILT - tilt) < 0.001
      if (visible && !(reduced && settled)) frame = requestAnimationFrame(tick)
    }
    function wake() {
      if (!frame && visible) { last = performance.now(); frame = requestAnimationFrame(tick) }
    }

    function down(e) {
      if (e.button !== 0) return
      drag = { x: e.clientX, y: e.clientY, t: performance.now() }
      velocity = 0
      canvas.setPointerCapture(e.pointerId)
      canvas.classList.add('is-dragging')
      wake()
    }
    function move(e) {
      if (!drag) return
      const now = performance.now(), dx = e.clientX - drag.x, dy = e.clientY - drag.y
      spin += dx / R
      tilt = Math.max(-0.6, Math.min(1.1, tilt + dy / R))
      velocity = (dx / R) / Math.max(0.016, (now - drag.t) / 1000)
      drag = { x: e.clientX, y: e.clientY, t: now }
    }
    function up() {
      if (!drag) return
      if (performance.now() - drag.t > 80) velocity = 0
      velocity = Math.max(-4, Math.min(4, velocity))
      drag = null
      canvas.classList.remove('is-dragging')
      wake()
    }

    canvas.addEventListener('pointerdown', down)
    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerup', up)
    canvas.addEventListener('pointercancel', up)
    const sizer = new ResizeObserver(() => { resize(); wake() })
    sizer.observe(canvas)
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && !document.hidden
      if (visible) wake()
    })
    watcher.observe(canvas)
    const onVisibility = () => { visible = !document.hidden; if (visible) wake() }
    document.addEventListener('visibilitychange', onVisibility)
    document.fonts?.ready.then(draw)
    redrawRef.current = draw

    return () => {
      redrawRef.current = null
      cancelAnimationFrame(frame)
      sizer.disconnect(); watcher.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      canvas.removeEventListener('pointerdown', down)
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerup', up)
      canvas.removeEventListener('pointercancel', up)
    }
  }, [])

  return <canvas ref={canvasRef} className="globe" aria-hidden="true" />
}
