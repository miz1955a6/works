/**
 * 冬の夜の景色を作る純粋な関数。描画や DOM に依存しない。
 * 乱数は引数で受け取り、テストで結果を固定できるようにする。
 */

export type Rng = () => number

/** 再現できる乱数（mulberry32） */
export function seededRng(seed: number): Rng {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** 中点変位法で 0..1 の稜線を作る（点の数は 2^n + 1） */
export function ridge(points: number, roughness: number, rng: Rng): number[] {
  const n = 1 << Math.ceil(Math.log2(Math.max(2, points)))
  const h = new Array<number>(n + 1).fill(0)
  h[0] = rng()
  h[n] = rng()
  let amp = 1
  for (let step = n; step > 1; step >>= 1) {
    const half = step >> 1
    for (let i = half; i < n; i += step) {
      h[i] = ((h[i - half] ?? 0) + (h[i + half] ?? 0)) / 2 + (rng() - 0.5) * amp
    }
    amp *= roughness
  }
  const min = Math.min(...h)
  const max = Math.max(...h)
  return h.map((v) => (v - min) / (max - min || 1))
}

export interface Flake {
  x: number
  y: number
  /** 半径 */
  r: number
  /** 落ちる速さ（px/s） */
  vy: number
  /** 横揺れの位相と幅 */
  phase: number
  sway: number
  /** 奥行き 0（遠い）〜 1（近い） */
  depth: number
  /** 風花（クリックで舞わせた雪）だけが持つ寿命 */
  life?: number
  vx?: number
}

export function makeFlake(width: number, height: number, rng: Rng, anywhere = true): Flake {
  const depth = rng()
  return {
    x: rng() * width,
    y: anywhere ? rng() * height : -10,
    r: 0.5 + depth * 2.1,
    vy: 14 + depth * 46,
    phase: rng() * Math.PI * 2,
    sway: 6 + depth * 18,
    depth,
  }
}

/** 画面の広さに合った雪の数 */
export function flakeCount(width: number, height: number): number {
  return Math.round(Math.min(420, (width * height) / 5200))
}

/** (x, y) から舞い上がる風花 */
export function gust(x: number, y: number, rng: Rng, count = 28): Flake[] {
  return Array.from({ length: count }, () => {
    const angle = -Math.PI / 2 + (rng() - 0.5) * Math.PI * 1.4
    const speed = 30 + rng() * 90
    const depth = 0.4 + rng() * 0.6
    return {
      x,
      y,
      r: 0.8 + depth * 1.8,
      vy: Math.sin(angle) * speed,
      vx: Math.cos(angle) * speed,
      phase: rng() * Math.PI * 2,
      sway: 4 + rng() * 8,
      depth,
      life: 2.4 + rng() * 1.6,
    }
  })
}

/**
 * dt 秒だけ雪を進める。画面の下へ出た雪は上から降らせ直し、寿命の尽きた風花は消す。
 * wind は横向きの風（px/s）。
 */
export function stepSnow(
  flakes: readonly Flake[],
  dt: number,
  time: number,
  width: number,
  height: number,
  wind: number,
  rng: Rng,
): Flake[] {
  const next: Flake[] = []
  for (const f of flakes) {
    if (f.life !== undefined) {
      const life = f.life - dt
      if (life <= 0) continue
      const vx = (f.vx ?? 0) * Math.pow(0.4, dt) + wind * f.depth * dt
      const vy = f.vy * Math.pow(0.4, dt) + 22 * dt
      next.push({ ...f, x: f.x + vx * dt, y: f.y + vy * dt, vx, vy, life })
      continue
    }
    const x = f.x + (wind * f.depth + Math.cos(time * 0.8 + f.phase) * f.sway * 0.6) * dt
    const y = f.y + f.vy * dt
    if (y > height + 8) {
      next.push(makeFlake(width, height, rng, false))
    } else {
      next.push({ ...f, x: ((x % (width + 20)) + width + 20) % (width + 20), y })
    }
  }
  return next
}

/** 風花の明るさ（寿命の終わりに向けて薄くなる）。ふつうの雪は 1 */
export function flakeAlpha(f: Flake): number {
  if (f.life === undefined) return 1
  return Math.max(0, Math.min(1, f.life / 1.2))
}

export interface Star {
  x: number
  y: number
  r: number
  phase: number
}

export function makeStars(count: number, width: number, height: number, rng: Rng): Star[] {
  return Array.from({ length: count }, () => ({
    x: rng() * width,
    y: rng() * height,
    r: 0.3 + rng() * rng() * 1.4,
    phase: rng() * Math.PI * 2,
  }))
}

/** 0..1 の進み具合で、2色の間をとる */
export function mix(
  a: readonly [number, number, number],
  b: readonly [number, number, number],
  t: number,
): string {
  const k = Math.max(0, Math.min(1, t))
  const c = a.map((v, i) => Math.round(v + ((b[i] ?? v) - v) * k))
  return `rgb(${c.join(', ')})`
}
