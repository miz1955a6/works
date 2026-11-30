/**
 * 花火の粒子シミュレーション。描画や DOM に依存しない純粋な関数だけを置く。
 * 乱数は引数で受け取り、テストで結果を固定できるようにする。
 */

export type Rng = () => number

export interface Shell {
  kind: 'shell'
  x: number
  y: number
  vy: number
  targetY: number
  hue: number
}

export interface Spark {
  kind: 'spark'
  x: number
  y: number
  vx: number
  vy: number
  /** 残り寿命（秒） */
  life: number
  maxLife: number
  hue: number
}

export type Particle = Shell | Spark

export interface Star {
  x: number
  y: number
  r: number
  phase: number
}

export const GRAVITY = 60 // px/s^2
export const DRAG = 0.985 // 1/60 秒あたりの速度の減衰
export const SHELL_SPEED = 420 // px/s

/** 打ち上げ玉を作る。startY から targetY まで上がって開く */
export function launch(x: number, startY: number, targetY: number, hue: number): Shell {
  return { kind: 'shell', x, y: startY, vy: -SHELL_SPEED, targetY, hue }
}

/** (x, y) で開く花火の火花を作る */
export function burst(x: number, y: number, hue: number, rng: Rng, count = 72): Spark[] {
  const sparks: Spark[] = []
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + rng() * 0.08
    const speed = 90 + rng() * 70
    const maxLife = 1.4 + rng() * 0.8
    sparks.push({
      kind: 'spark',
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: maxLife,
      maxLife,
      hue: hue + (rng() - 0.5) * 24,
    })
  }
  return sparks
}

/** dt 秒だけ進める。開いた玉は火花に置き換え、寿命の尽きた火花は消す */
export function step(particles: readonly Particle[], dt: number, rng: Rng): Particle[] {
  const next: Particle[] = []
  const drag = Math.pow(DRAG, dt * 60)
  for (const p of particles) {
    if (p.kind === 'shell') {
      const y = p.y + p.vy * dt
      if (y <= p.targetY) {
        next.push(...burst(p.x, p.targetY, p.hue, rng))
      } else {
        next.push({ ...p, y })
      }
      continue
    }
    const life = p.life - dt
    if (life <= 0) continue
    const vx = p.vx * drag
    const vy = p.vy * drag + GRAVITY * dt
    next.push({ ...p, x: p.x + vx * dt, y: p.y + vy * dt, vx, vy, life })
  }
  return next
}

/** 火花の明るさ（0〜1）。寿命の終わりに向けて暗くなる */
export function sparkAlpha(s: Spark): number {
  return Math.max(0, Math.min(1, s.life / s.maxLife))
}

export function makeStars(count: number, width: number, height: number, rng: Rng): Star[] {
  return Array.from({ length: count }, () => ({
    x: rng() * width,
    y: rng() * height,
    r: 0.4 + rng() * 1.1,
    phase: rng() * Math.PI * 2,
  }))
}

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
