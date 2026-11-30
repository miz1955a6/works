import { describe, expect, it } from 'vitest'
import { burst, launch, makeStars, seededRng, sparkAlpha, step, type Spark } from './fireworks'

describe('fireworks', () => {
  it('打ち上げ玉は目標の高さに届くと火花に変わる', () => {
    const rng = seededRng(1)
    let ps = step([launch(100, 400, 200, 40)], 0.1, rng)
    expect(ps).toHaveLength(1)
    expect(ps[0]?.kind).toBe('shell')
    ps = step(ps, 1, rng)
    expect(ps.length).toBeGreaterThan(10)
    expect(ps.every((p) => p.kind === 'spark')).toBe(true)
    expect(ps.every((p) => p.x === 100 && p.y === 200)).toBe(true)
  })

  it('火花は重力で下に引かれ、寿命が尽きると消える', () => {
    const rng = seededRng(2)
    const spark: Spark = { kind: 'spark', x: 0, y: 0, vx: 0, vy: 0, life: 0.5, maxLife: 1, hue: 0 }
    const [moved] = step([spark], 0.1, rng)
    expect(moved?.y).toBeGreaterThan(0)
    expect(step([spark], 0.6, rng)).toHaveLength(0)
  })

  it('火花の明るさは寿命に比例し、0〜1に収まる', () => {
    const base = burst(0, 0, 0, seededRng(3), 1)[0]
    expect(base).toBeDefined()
    if (!base) return
    expect(sparkAlpha(base)).toBe(1)
    expect(sparkAlpha({ ...base, life: base.maxLife / 2 })).toBeCloseTo(0.5)
    expect(sparkAlpha({ ...base, life: -1 })).toBe(0)
  })

  it('同じ種なら同じ結果になる', () => {
    expect(burst(0, 0, 0, seededRng(9), 8)).toEqual(burst(0, 0, 0, seededRng(9), 8))
    const stars = makeStars(50, 300, 200, seededRng(4))
    expect(stars).toHaveLength(50)
    expect(stars.every((s) => s.x >= 0 && s.x <= 300 && s.y >= 0 && s.y <= 200)).toBe(true)
  })
})
