// The ridge scene behind the site footer (src/components/site/site-footer.tsx):
// a range of soft hills painted pixel by pixel into offscreen canvases, then
// composited each frame. Adapted from the "Meadow Rise Footer" in cta.md; these
// functions are pure (no DOM), so they can be tested directly.

/** mulberry32 — small, fast, deterministic. Returns floats in [0, 1). */
export function rfRng(seed: number) {
  let a = (seed | 0) ^ 0x9e3779b9
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** "#rgb" / "#rrggbb" to [r, g, b]; anything else is null so callers can fall back. */
export function rfHex(c: string) {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((c || "").trim())
  if (!m) return null
  let h = m[1]
  if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2]
  const n = parseInt(h, 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

export function rfClamp(x: number) {
  return x < 0 ? 0 : x > 1 ? 1 : x
}

export function rfSmooth(e0: number, e1: number, x: number) {
  const t = rfClamp((x - e0) / (e1 - e0))
  return t * t * (3 - 2 * t)
}

/** Quartic ease-out: quick to leave, long soft landing. */
export function rfEase(t: number) {
  const c = rfClamp(t)
  return 1 - (1 - c) * (1 - c) * (1 - c) * (1 - c)
}

/** 256 × 256 value noise that tiles in both directions, lattice every 8 cells. Values in [0, 1). */
export function rfNoiseTable(seed: number) {
  const rnd = rfRng(seed * 7919 + 17)
  const G = 32
  const lat = new Float32Array(G * G)
  for (let i = 0; i < lat.length; i++) lat[i] = rnd()
  const out = new Float32Array(65536)
  for (let y = 0; y < 256; y++) {
    const gy = y / 8
    const y0 = Math.floor(gy)
    const fy = gy - y0
    const sy = fy * fy * (3 - 2 * fy)
    const r0 = (y0 % G) * G
    const r1 = ((y0 + 1) % G) * G
    for (let x = 0; x < 256; x++) {
      const gx = x / 8
      const x0 = Math.floor(gx)
      const fx = gx - x0
      const sx = fx * fx * (3 - 2 * fx)
      const c0 = x0 % G
      const c1 = (x0 + 1) % G
      const a = lat[r0 + c0] + (lat[r0 + c1] - lat[r0 + c0]) * sx
      const b = lat[r1 + c0] + (lat[r1 + c1] - lat[r1 + c0]) * sx
      out[(y << 8) | x] = a + (b - a) * sy
    }
  }
  return out
}

/** Bilinear read of a noise table at a non-negative coordinate, wrapping. */
export function rfSample(t: Float32Array, x: number, y: number) {
  const x0 = x | 0
  const y0 = y | 0
  const fx = x - x0
  const fy = y - y0
  const xa = x0 & 255
  const xb = (x0 + 1) & 255
  const ya = (y0 & 255) << 8
  const yb = ((y0 + 1) & 255) << 8
  const a = t[ya | xa] + (t[ya | xb] - t[ya | xa]) * fx
  const b = t[yb | xa] + (t[yb | xb] - t[yb | xa]) * fx
  return a + (b - a) * fy
}

export interface RfDome {
  c: number
  w: number
  h: number
}

export interface RfLayerSpec {
  /** 0 for the farthest ridge, 1 for the nearest. */
  q: number
  /** Crest baseline, as a fraction of the hero height. */
  base: number
  /** How tall the domes stand, as a fraction of the hero height. */
  amp: number
  domes: RfDome[]
  waves: { f: number; p: number; a: number }[]
  /** Depth of the hill face that the shading runs over, as a fraction of the hero height. */
  depth: number
  /** Aerial haze mixed into the whole ridge. */
  haze: number
}

/** The shape of ridge i of n: a soft union of grassy domes over a slow undulation. */
export function rfLayerSpec(i: number, n: number, seed: number) {
  const q = n > 1 ? i / (n - 1) : 1
  const rnd = rfRng(seed * 977 + i * 131 + 7)
  const count = q > 0.9 ? 2 : 3 + Math.floor(rnd() * 1.6)
  const domes = [] as RfDome[]
  const span = 2.8 / count
  // Alternate the tall side layer to layer, so ridges overlap like real valleys.
  const lean = i % 2 ? 1 : -1
  for (let k = 0; k < count; k++) {
    const c = -1.4 + (k + 0.15 + rnd() * 0.7) * span
    domes.push({
      c,
      w: (0.3 + rnd() * 0.32) * (1 + q * 0.7),
      h: 0.42 + rnd() * 0.42 + 0.16 * Math.max(0, Math.min(1, 0.5 + c * lean * 0.6)),
    })
  }
  const spec: RfLayerSpec = {
    q,
    base: 0.68 + q * 0.29,
    amp: 0.27 - q * 0.17,
    domes,
    waves: [
      { f: 1.6 + rnd() * 1.4, p: rnd() * 6.2832, a: 0.07 },
      { f: 4.5 + rnd() * 3, p: rnd() * 6.2832, a: 0.025 },
    ],
    depth: 0.16 + q * 0.3,
    haze: 0.03 + 0.5 * Math.pow(1 - q, 1.7),
  }
  return spec
}

/** Crest height (CSS px from the top) of a ridge at x, for a scene W wide whose hero band is H tall. */
export function rfCrestAt(spec: RfLayerSpec, x: number, W: number, H: number) {
  // World units are 1000 CSS px wide and centred, so a narrow screen sees a
  // crop of the same range instead of a squashed one.
  const u = (x - W / 2) / 1000
  // Smooth max of the domes: rounded creases where one hill overlaps the next.
  let sum = 0
  for (let k = 0; k < spec.domes.length; k++) {
    const d = spec.domes[k]
    const z = (u - d.c) / d.w
    sum += Math.exp(14 * d.h * Math.exp(-z * z))
  }
  const top = Math.log(sum) / 14
  let wave = 0
  for (let k = 0; k < spec.waves.length; k++) {
    const o = spec.waves[k]
    wave += o.a * Math.sin(u * o.f * 6.2832 + o.p)
  }
  return H * (spec.base - spec.amp * (top + wave))
}

/** 0–1: how close x sits to a crease where two domes of a ridge meet. */
export function rfSeamAt(spec: RfLayerSpec, x: number, W: number) {
  const u = (x - W / 2) / 1000
  let a = 0
  let b = 0
  for (let k = 0; k < spec.domes.length; k++) {
    const d = spec.domes[k]
    const z = (u - d.c) / d.w
    const v = d.h * Math.exp(-z * z)
    if (v > a) {
      b = a
      a = v
    } else if (v > b) b = v
  }
  const g = (a - b) / 0.07
  return b > 0.12 ? Math.exp(-g * g) : 0
}

const RF_L = (() => {
  const v = [0.42, 0.78, 0.46]
  const l = Math.hypot(v[0], v[1], v[2])
  return [v[0] / l, v[1] / l, v[2] / l]
})()

/**
 * Light on a hill face, 0–1. m is the crest slope (dy/dx, screen y down), t
 * runs from 0 at the crest to 1 deep in the face. Near the crest the surface
 * follows the silhouette; lower down it turns to face the viewer.
 */
export function rfShade(m: number, t: number) {
  const f = Math.pow(rfClamp(t), 0.6)
  const nx = m * 2.4 * (1 - f)
  const ny = 1 - f + 0.18
  const nz = 0.22 + f * 1.15
  const l = Math.hypot(nx, ny, nz)
  const d = (nx * RF_L[0] + ny * RF_L[1] + nz * RF_L[2]) / l
  return rfClamp(0.12 + 0.88 * d)
}

export interface RfPaintOptions {
  /** Device px per CSS px. */
  s: number
  /** Horizontal bleed on each side, CSS px. */
  mx: number
  /** CSS y of the buffer's first row. */
  top: number
  /** CSS y below which the ridge is always covered by nearer ones: plain fill from there down. */
  detailTo: number
  W: number
  H: number
  spec: RfLayerSpec
  lit: number[]
  shadow: number[]
  haze: number[]
  noise: Float32Array
}

const RF_STEPS = 64

/**
 * Paint columns c0…c1 of one ridge into an RGBA buffer w × h: clear sky above
 * the crest, shaded grass below. Column ranges let a caller spread the work
 * over frames.
 */
export function rfPaintLayer(px: Uint8ClampedArray, w: number, h: number, o: RfPaintOptions, c0 = 0, c1 = w) {
  const { s, mx, top, W, H, spec, lit, shadow, haze, noise } = o
  const out = new Uint32Array(px.buffer, px.byteOffset, w * h)
  const q = spec.q
  const depthPx = Math.max(1, spec.depth * H)
  const A1 = 0.32 + 0.2 * q
  const A2 = 0.08 + 0.2 * q
  const A3 = 0.05 + 0.13 * q
  const lane = q * 97 + 4096
  const detailRows = Math.max(0, Math.min(h, Math.ceil((o.detailTo - top) * s)))
  // Everything that depends only on depth below the crest, per device row of depth.
  const dn = Math.ceil(depthPx * s) + 2
  const hzL = new Float32Array(dn)
  const tL = new Uint8Array(dn)
  const darkL = new Float32Array(dn)
  const creaseL = new Float32Array(dn)
  for (let j = 0; j < dn; j++) {
    const d = j / s
    const t = rfClamp(d / depthPx)
    hzL[j] = rfClamp(spec.haze + 0.16 * (1 - q) * Math.exp(-d / 9) + 0.2 * (1 - q) * t * t)
    tL[j] = Math.round(t * (RF_STEPS - 1))
    darkL[j] = 1 - 0.3 * t * t
    creaseL[j] = 0.38 * (1 - t * 0.7)
  }
  // Light by slope and depth, tabulated once per ridge: slopes -2…2 in 128 steps.
  const shadeT = new Float32Array(128 * RF_STEPS)
  for (let mi = 0; mi < 128; mi++) {
    const mm = (mi / 127) * 4 - 2
    for (let k = 0; k < RF_STEPS; k++) shadeT[mi * RF_STEPS + k] = rfShade(mm, k / (RF_STEPS - 1))
  }
  const sR = shadow[0]
  const sG = shadow[1]
  const sB = shadow[2]
  const dR = lit[0] - sR
  const dG = lit[1] - sG
  const dB = lit[2] - sB
  const hR = haze[0]
  const hG = haze[1]
  const hB = haze[2]
  for (let c = Math.max(0, c0); c < Math.min(w, c1); c++) {
    const X = (c + 0.5) / s - mx
    const cy = rfCrestAt(spec, X, W, H)
    const m = ((rfCrestAt(spec, X + 1 / s, W, H) - rfCrestAt(spec, X - 1 / s, W, H)) * s) / 2
    // Creases between domes fall into shade, most of all just under the crest.
    const seam = rfSeamAt(spec, X, W)
    const row = Math.round((Math.max(-2, Math.min(2, m)) + 2) * 31.75) * RF_STEPS
    const cyRow = (cy - top) * s
    const start = Math.max(0, Math.floor(cyRow) - 1)
    const pX = X * 0.045 + lane
    const cX = X * 0.3 + 4096
    const yBase = (start + 0.5) / s + top
    for (let r = start; r < h; r++) {
      const dd = r + 0.5 - cyRow
      const cov = dd + 0.5
      if (cov <= 0) continue
      const j = dd < 0 ? 0 : dd >= dn ? dn - 1 : dd | 0
      const sh = shadeT[row + tL[j]] * darkL[j] * (1 - seam * creaseL[j])
      let R = sR + dR * sh
      let G = sG + dG * sh
      let B = sB + dB * sh
      if (r < detailRows) {
        // Grass: broad mottled patches, clumps that follow the hill's contour, and grain.
        const d = dd / s
        const Y = yBase + (r - start) / s
        const patch = rfSample(noise, pX, d * 0.09 + Y * 0.02 + lane) - 0.5
        const clump = rfSample(noise, cX, d * 1.25 + lane) - 0.5
        let g = Math.imul(c + 7919, 374761393) ^ Math.imul(r + 104729, 668265263)
        g = Math.imul(g ^ (g >>> 13), 1274126177)
        const grain = ((g ^ (g >>> 16)) >>> 0) / 4294967296 - 0.5
        const tex = 1 + patch * A1 + clump * A2 + grain * A3
        R *= tex
        G *= tex
        B *= tex
      }
      const hz = hzL[j]
      R += (hR - R) * hz
      G += (hG - G) * hz
      B += (hB - B) * hz
      const A = cov >= 1 ? 255 : (cov * 255) | 0
      // Little-endian RGBA, clamped by hand since the Uint32 view does not clamp.
      out[r * w + c] =
        ((A << 24) |
          ((B > 255 ? 255 : B < 0 ? 0 : B | 0) << 16) |
          ((G > 255 ? 255 : G < 0 ? 0 : G | 0) << 8) |
          (R > 255 ? 255 : R < 0 ? 0 : R | 0)) >>>
        0
    }
  }
}

/** A horizontally tiling band of mist alpha, w × h, values 0–1. */
export function rfMistBand(noise: Float32Array, w: number, h: number) {
  const out = new Float32Array(w * h)
  for (let y = 0; y < h; y++) {
    const v = (y + 0.5) / h
    const bell = Math.exp(-Math.pow((v - 0.55) / 0.22, 2))
    for (let x = 0; x < w; x++) {
      const nx = (x * 256) / w
      const a = noise[((((y * 96) / h) | 0) << 8) | (nx | 0)]
      const b = noise[(((((y * 40) / h) | 0) + 128) << 8) | (((nx * 2) | 0) & 255)]
      out[y * w + x] = rfClamp((a * 0.65 + b * 0.35 - 0.36) * 2.6) * bell
    }
  }
  return out
}

/** Where the page is relative to the footer: 0 as it enters the viewport, 1 once it has fully arrived. */
export function rfArrival(top: number, height: number, vh: number) {
  const end = Math.max(0, vh - height)
  return rfClamp((vh - top) / Math.max(1, vh - end))
}
