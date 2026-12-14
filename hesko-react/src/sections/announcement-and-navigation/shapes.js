/* Silhouettes the hero particles assemble into. Each one is drawn white on a 400×260 offscreen canvas;
   the filled pixels are then sampled into target points (outline = dense, interior = sparse).
   "cut" punches holes (windows, gaps, seams), so details show up as extra outlines. */

const W = 400, H = 260

const cut = (x, fn) => { x.save(); x.globalCompositeOperation = 'destination-out'; fn(); x.restore() }
const fill = (x, d) => x.fill(new Path2D(d))
const circle = (x, cx, cy, r) => { x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.fill() }
const rect = (x, a, b, w, h, r = 0) => { x.beginPath(); x.roundRect(a, b, w, h, r); x.fill() }
const line = (x, pts, w) => {
  x.lineWidth = w; x.lineCap = 'round'; x.lineJoin = 'round'
  x.beginPath(); x.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) x.lineTo(pts[i][0], pts[i][1]); x.stroke()
}
const ring = (x, cx, cy, r, w) => { x.lineWidth = w; x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.stroke() }

const DRAW = {
  /* Excavator, facing left */
  machinery(x) {
    rect(x, 150, 198, 222, 46, 23)
    cut(x, () => { circle(x, 173, 221, 13); circle(x, 347, 221, 13); for (let k = 0; k < 4; k++) circle(x, 214 + k * 30, 228, 6) })
    fill(x, 'M168 192 L168 150 Q168 142 176 142 L246 142 L246 98 Q246 92 252 92 L292 92 Q298 92 301 98 L318 142 L362 142 Q370 142 370 150 L370 192 Z')
    cut(x, () => fill(x, 'M256 101 L290 101 L304 138 L256 138 Z'))
    line(x, [[226, 146], [128, 50]], 20)
    line(x, [[128, 50], [62, 126]], 14)
    line(x, [[252, 130], [172, 82]], 6)
    fill(x, 'M40 122 L86 122 L92 150 Q76 178 46 170 L34 150 Z')
    fill(x, 'M36 160 L22 174 L44 170 Z')
    cut(x, () => circle(x, 128, 50, 5))
  },

  /* Sedan, facing right */
  automotive(x) {
    fill(x, 'M24 186 L24 162 Q26 142 56 136 L118 128 L166 92 Q178 84 198 84 L282 84 Q304 84 318 96 L352 128 L374 133 Q394 138 394 160 L394 186 Z')
    cut(x, () => {
      circle(x, 106, 186, 33); circle(x, 316, 186, 33)
      fill(x, 'M134 126 L172 96 L230 96 L230 126 Z')
      fill(x, 'M242 96 L298 96 Q310 98 320 110 L334 126 L242 126 Z')
      line(x, [[236, 134], [236, 176]], 3)
      rect(x, 378, 146, 12, 8, 3)
    })
    circle(x, 106, 186, 27); circle(x, 316, 186, 27)
    cut(x, () => { circle(x, 106, 186, 11); circle(x, 316, 186, 11) })
  },

  /* Gear */
  parts(x) {
    const teeth = 12, cx = 200, cy = 130, ro = 112, ri = 92, tw = (Math.PI * 2) / teeth
    x.beginPath()
    for (let t = 0; t < teeth; t++) {
      const a = t * tw
      const pts = [[ri, a - tw * 0.5], [ro, a - tw * 0.22], [ro, a + tw * 0.22], [ri, a + tw * 0.5]]
      pts.forEach(([r, ang], k) => { const px = cx + r * Math.cos(ang), py = cy + r * Math.sin(ang); (t === 0 && k === 0) ? x.moveTo(px, py) : x.lineTo(px, py) })
    }
    x.closePath(); x.fill()
    cut(x, () => { circle(x, cx, cy, 46); for (let k = 0; k < 6; k++) circle(x, cx + 70 * Math.cos(k * Math.PI / 3), cy + 70 * Math.sin(k * Math.PI / 3), 11) })
    circle(x, cx, cy, 30)
    cut(x, () => circle(x, cx, cy, 13))
  },

  /* Tower crane with a crate on the hook */
  construction(x) {
    line(x, [[180, 46], [180, 234]], 5); line(x, [[204, 46], [204, 234]], 5)
    const zig = []; for (let k = 0; k <= 9; k++) zig.push([k % 2 ? 204 : 180, 46 + k * 20]); line(x, zig, 3)
    line(x, [[24, 58], [352, 58]], 5); line(x, [[40, 42], [352, 42]], 4)
    const jz = []; for (let k = 0; k <= 17; k++) jz.push([40 + k * 18, k % 2 ? 58 : 42]); line(x, jz, 2.5)
    line(x, [[192, 6], [192, 42]], 5)
    line(x, [[192, 8], [40, 42]], 2.5); line(x, [[192, 8], [344, 42]], 2.5)
    rect(x, 298, 60, 46, 28, 2)
    rect(x, 208, 60, 24, 20, 2)
    line(x, [[92, 58], [92, 150]], 2.5)
    rect(x, 68, 150, 48, 36, 2)
    cut(x, () => { line(x, [[70, 152], [114, 184]], 3); line(x, [[114, 152], [70, 184]], 3) })
    rect(x, 154, 234, 76, 12, 2)
  },

  /* Wrench crossed with a hammer */
  tools(x) {
    x.save(); x.translate(200, 130); x.rotate(-Math.PI / 4)
    rect(x, -122, -13, 196, 26, 13)
    circle(x, 96, 0, 42)
    cut(x, () => { rect(x, 82, -15, 70, 30); circle(x, -106, 0, 7) })
    x.restore()
    x.save(); x.translate(200, 130); x.rotate(Math.PI / 4)
    cut(x, () => rect(x, -114, -16, 210, 32, 16))
    rect(x, -110, -9, 202, 18, 9)
    rect(x, -142, -38, 38, 76, 6)
    x.restore()
  },

  /* Stack of boxes */
  goods(x) {
    const cube = (cx, top, s) => {
      const hex = [[cx, top], [cx + s, top + s / 2], [cx + s, top + 1.5 * s], [cx, top + 2 * s], [cx - s, top + 1.5 * s], [cx - s, top + s / 2]]
      cut(x, () => { line(x, [...hex, hex[0]], 5) })
      x.beginPath(); hex.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath(); x.fill()
      cut(x, () => { line(x, [[cx - s, top + s / 2], [cx, top + s], [cx + s, top + s / 2]], 3.5); line(x, [[cx, top + s], [cx, top + 2 * s]], 3.5) })
    }
    cube(136, 112, 62); cube(264, 112, 62); cube(200, 18, 62)
  },

  /* Container ship, bow to the left */
  sea(x) {
    fill(x, 'M14 168 L392 168 L374 214 Q372 222 362 222 L58 222 Q44 222 36 210 Z')
    cut(x, () => line(x, [[44, 196], [380, 196]], 3))
    for (let r = 0; r < 2; r++) for (let c = 0; c < 9; c++) rect(x, 44 + c * 28, 119 + r * 25, 26, 23, 1)
    for (let c = 2; c < 7; c++) rect(x, 44 + c * 28, 94, 26, 23, 1)
    rect(x, 318, 84, 44, 84, 3)
    cut(x, () => { rect(x, 324, 92, 32, 8, 2); rect(x, 324, 108, 32, 6, 2) })
    rect(x, 336, 56, 10, 26, 2)
  },

  /* Truck with trailer, facing right */
  road(x) {
    rect(x, 14, 62, 262, 122, 4)
    cut(x, () => { for (let k = 1; k <= 4; k++) line(x, [[14 + k * 52.4, 70], [14 + k * 52.4, 176]], 3) })
    fill(x, 'M284 184 L284 96 Q284 88 292 88 L338 88 Q350 88 358 100 L386 142 Q390 148 390 156 L390 184 Z')
    cut(x, () => fill(x, 'M296 100 L336 100 Q342 100 346 106 L366 140 L296 140 Z'))
    rect(x, 14, 184, 376, 12, 2)
    cut(x, () => [64, 118, 232, 346].forEach((cx) => circle(x, cx, 200, 25)))
    ;[64, 118, 232, 346].forEach((cx) => circle(x, cx, 200, 20))
    cut(x, () => [64, 118, 232, 346].forEach((cx) => circle(x, cx, 200, 7)))
  },

  /* Locomotive on rails, facing right */
  rail(x) {
    fill(x, 'M20 182 L20 82 Q20 66 36 66 L320 66 Q352 66 368 92 L388 140 Q392 150 392 160 L392 182 Z')
    cut(x, () => {
      fill(x, 'M330 80 L352 80 Q360 82 364 92 L378 124 L330 124 Z')
      for (let k = 0; k < 4; k++) rect(x, 50 + k * 64, 86, 42, 28, 3)
      line(x, [[24, 146], [388, 146]], 4)
    })
    rect(x, 40, 182, 340, 12, 2)
    ;[76, 122, 284, 330].forEach((cx) => circle(x, cx, 206, 16))
    cut(x, () => [76, 122, 284, 330].forEach((cx) => circle(x, cx, 206, 6)))
    rect(x, 8, 226, 392, 6, 2)
  },

  /* Plane, top view, nose to the right */
  air(x) {
    rect(x, 36, 114, 330, 32, 16)
    fill(x, 'M350 114 Q394 120 396 130 Q394 140 350 146 Z')
    fill(x, 'M236 118 L150 14 L126 14 L176 118 Z')
    fill(x, 'M236 142 L150 246 L126 246 L176 142 Z')
    fill(x, 'M80 118 L46 68 L30 68 L50 118 Z')
    fill(x, 'M80 142 L46 192 L30 192 L50 142 Z')
    rect(x, 172, 62, 32, 14, 7); rect(x, 172, 184, 32, 14, 7)
    cut(x, () => { fill(x, 'M354 122 L372 125 L372 135 L354 138 Z'); line(x, [[60, 130], [330, 130]], 2.5) })
  },

  /* Document with a stamp */
  customs(x) {
    fill(x, 'M96 18 L244 18 L296 70 L296 244 L96 244 Z')
    cut(x, () => {
      line(x, [[244, 18], [244, 70], [296, 70]], 3)
      for (let k = 0; k < 6; k++) rect(x, 120, 92 + k * 22, k % 2 ? 110 : 148, 6, 3)
      circle(x, 278, 198, 64)
    })
    ring(x, 278, 198, 54, 7)
    ring(x, 278, 198, 41, 3)
    line(x, [[258, 198], [273, 213], [300, 184]], 7)
  },

  /* Map pin standing in a ring on the ground */
  pin(x) {
    const PIN = 'M200 10 C258 10 300 52 300 108 C300 166 236 212 200 240 C164 212 100 166 100 108 C100 52 142 10 200 10 Z'
    x.save(); x.translate(200, 226); x.scale(1, .22); ring(x, 0, 0, 128, 18); x.restore()
    cut(x, () => { x.lineWidth = 16; x.lineJoin = 'round'; x.stroke(new Path2D(PIN)) })
    fill(x, PIN)
    cut(x, () => circle(x, 200, 106, 40))
  },

  /* Shield with a check mark */
  quality(x) {
    fill(x, 'M200 16 L314 56 L314 132 Q314 206 200 246 Q86 206 86 132 L86 56 Z')
    cut(x, () => {
      x.lineWidth = 3; x.stroke(new Path2D('M200 36 L296 70 L296 132 Q296 192 200 226 Q104 192 104 132 L104 70 Z'))
      line(x, [[148, 134], [186, 172], [256, 98]], 18)
    })
  },
}

export const SHAPE_KEYS = Object.keys(DRAW)

const cache = {}

/* Closed outlines of the filled area, traced with marching squares over pixel centres.
   Returns loops of [x, y] points (half-pixel grid) in canvas pixels. */
function traceLoops(on) {
  const O = 4, key = (X, Y) => (X + O) * 4096 + (Y + O)          // X, Y are doubled coordinates
  const adj = new Map()
  const link = (a, b) => {
    ;(adj.get(a) || adj.set(a, []).get(a)).push(b)
    ;(adj.get(b) || adj.set(b, []).get(b)).push(a)
  }
  for (let y = -1; y < H; y++) for (let x = -1; x < W; x++) {
    const c = (on(x, y) ? 8 : 0) | (on(x + 1, y) ? 4 : 0) | (on(x + 1, y + 1) ? 2 : 0) | (on(x, y + 1) ? 1 : 0)
    if (c === 0 || c === 15) continue
    const T = key(2 * x + 1, 2 * y), R = key(2 * x + 2, 2 * y + 1), B = key(2 * x + 1, 2 * y + 2), L = key(2 * x, 2 * y + 1)
    switch (c) {
      case 1: case 14: link(L, B); break
      case 2: case 13: link(B, R); break
      case 3: case 12: link(L, R); break
      case 4: case 11: link(T, R); break
      case 6: case 9: link(T, B); break
      case 7: case 8: link(T, L); break
      case 5: link(T, R); link(L, B); break
      case 10: link(T, L); link(B, R); break
    }
  }
  const seen = new Set(), loops = []
  for (const start of adj.keys()) {
    if (seen.has(start)) continue
    const loop = []
    let prev = -1, cur = start
    while (!seen.has(cur)) {
      seen.add(cur)
      loop.push([Math.floor(cur / 4096) / 2 - O / 2, (cur % 4096) / 2 - O / 2])
      const [a, b] = adj.get(cur)
      const nxt = a !== prev ? a : b
      prev = cur; cur = nxt
    }
    if (loop.length > 6) loops.push(loop)
  }
  return loops
}

/* Smooth the 45° staircase of a closed loop a little, then measure it. */
function smooth(loop) {
  let pts = loop
  for (let pass = 0; pass < 2; pass++) {
    const n = pts.length
    pts = pts.map((p, i) => {
      const a = pts[(i - 1 + n) % n], b = pts[(i + 1) % n]
      return [(a[0] + 2 * p[0] + b[0]) / 4, (a[1] + 2 * p[1] + b[1]) / 4]
    })
  }
  let len = 0
  for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; len += Math.hypot(b[0] - a[0], b[1] - a[1]) }
  return { pts, len }
}

/* `n` points spaced evenly along a closed loop. */
function resample({ pts, len }, n) {
  const out = [], step = len / n
  let i = 0, walked = 0, segStart = 0
  for (let k = 0; k < n; k++) {
    const want = k * step
    while (true) {
      const a = pts[i % pts.length], b = pts[(i + 1) % pts.length], seg = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (segStart + seg >= want || i > pts.length * 2) {
        const t = seg ? (want - segStart) / seg : 0
        out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); break
      }
      segStart += seg; i++
    }
  }
  void walked
  return out
}

/** Target points for one shape, relative to the shape's centre, in canvas pixels.
 *  The outline points are spaced evenly along each contour; next[k] is the neighbouring outline point
 *  along the same contour (or -1 for interior points), so the outline can be drawn as connected dots.
 *  Returns { pts: Float32Array(2·count), edge: Uint8Array(count), next: Int32Array(count), w, h }. */
export function shapeTargets(name, count, seed = 7) {
  const key = name + ':' + count
  if (cache[key]) return cache[key]
  const c = document.createElement('canvas'); c.width = W; c.height = H
  const x = c.getContext('2d', { willReadFrequently: true })
  x.fillStyle = '#fff'; x.strokeStyle = '#fff'
  DRAW[name](x)
  const data = x.getImageData(0, 0, W, H).data
  const on = (X, Y) => X >= 0 && Y >= 0 && X < W && Y < H && data[(Y * W + X) * 4 + 3] > 127

  const fills = []
  let minX = W, minY = H, maxX = 0, maxY = 0
  for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
    if (!on(X, Y)) continue
    if (X < minX) minX = X; if (X > maxX) maxX = X; if (Y < minY) minY = Y; if (Y > maxY) maxY = Y
    const inner = on(X - 1, Y) && on(X + 1, Y) && on(X, Y - 1) && on(X, Y + 1)
    if (inner && X % 5 === 0 && Y % 5 === 0) fills.push(X, Y)
  }

  // outline: two thirds of the points, shared between the loops by length
  const loops = traceLoops(on).map(smooth).filter((l) => l.len > 8)
  const total = loops.reduce((a, l) => a + l.len, 0)
  const budget = fills.length ? Math.round(count * 0.66) : count
  const sizes = loops.map((l) => Math.max(4, Math.round(l.len / total * budget)))
  let over = sizes.reduce((a, n) => a + n, 0) - count
  for (let i = 0; over > 0 && i < sizes.length; i++) { const cut = Math.min(over, sizes[i] - 4); sizes[i] -= cut; over -= cut }

  const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2
  const pts = new Float32Array(count * 2), edge = new Uint8Array(count), next = new Int32Array(count).fill(-1)
  let k = 0
  loops.forEach((l, li) => {
    const ring = resample(l, sizes[li]), first = k
    ring.forEach(([px, py], j) => {
      pts[2 * k] = px - cx; pts[2 * k + 1] = py - cy; edge[k] = 1
      next[k] = j === ring.length - 1 ? first : k + 1
      k++
    })
  })

  // interior: a sparse, lightly jittered grid
  let s = seed
  const rnd = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646 }
  for (let i = fills.length / 2 - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1))
    ;[fills[2 * i], fills[2 * j]] = [fills[2 * j], fills[2 * i]]; [fills[2 * i + 1], fills[2 * j + 1]] = [fills[2 * j + 1], fills[2 * i + 1]]
  }
  const nf = fills.length / 2
  for (let f = 0; k < count; k++, f++) {
    if (nf) { const j = f % nf; pts[2 * k] = fills[2 * j] - cx + (rnd() - 0.5) * 1.6; pts[2 * k + 1] = fills[2 * j + 1] - cy + (rnd() - 0.5) * 1.6 }
    else { const j = f % k; pts[2 * k] = pts[2 * j]; pts[2 * k + 1] = pts[2 * j + 1]; edge[k] = 1 }
  }
  return (cache[key] = { pts, edge, next, w: maxX - minX, h: maxY - minY })
}
