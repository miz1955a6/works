import { describe, expect, it } from 'vitest'
import {
  flakeAlpha,
  flakeCount,
  gust,
  makeFlake,
  makeStars,
  mix,
  ridge,
  seededRng,
  stepSnow,
} from './winter'

describe('winter', () => {
  it('稜線は 0..1 に正規化され、同じ種なら同じ形になる', () => {
    const a = ridge(100, 0.55, seededRng(1))
    expect(a).toHaveLength(129)
    expect(Math.min(...a)).toBe(0)
    expect(Math.max(...a)).toBe(1)
    expect(ridge(100, 0.55, seededRng(1))).toEqual(a)
  })

  it('雪は下へ落ち、画面の下を出ると上から降り直す', () => {
    const rng = seededRng(2)
    const f = { ...makeFlake(300, 200, rng), x: 50, y: 100 }
    const [moved] = stepSnow([f], 0.5, 0, 300, 200, 0, rng)
    expect(moved?.y).toBeGreaterThan(100)
    const [reborn] = stepSnow([{ ...f, y: 300 }], 0.1, 0, 300, 200, 0, rng)
    expect(reborn?.y).toBeLessThan(0)
  })

  it('雪は横に流れても画面の幅に収まる', () => {
    const rng = seededRng(3)
    let flakes = Array.from({ length: 50 }, () => makeFlake(300, 200, rng))
    for (let i = 0; i < 200; i++) flakes = stepSnow(flakes, 0.05, i * 0.05, 300, 200, 80, rng)
    expect(flakes).toHaveLength(50)
    expect(flakes.every((f) => f.x >= 0 && f.x <= 320)).toBe(true)
  })

  it('風花は舞い上がり、寿命が尽きると消える', () => {
    const rng = seededRng(4)
    const g = gust(100, 100, rng, 10)
    expect(g).toHaveLength(10)
    expect(g.every((f) => f.life !== undefined)).toBe(true)
    expect(stepSnow(g, 5, 0, 300, 200, 0, rng)).toHaveLength(0)
    expect(flakeAlpha({ ...makeFlake(10, 10, rng) })).toBe(1)
    const first = g[0]
    expect(first && flakeAlpha({ ...first, life: 0.6 })).toBeCloseTo(0.5)
  })

  it('雪の数は画面の広さに比例し、上限がある', () => {
    expect(flakeCount(1280, 800)).toBeGreaterThan(flakeCount(390, 844))
    expect(flakeCount(10000, 10000)).toBe(420)
  })

  it('星は指定の範囲に置かれる', () => {
    const stars = makeStars(80, 300, 100, seededRng(5))
    expect(stars).toHaveLength(80)
    expect(stars.every((s) => s.x >= 0 && s.x <= 300 && s.y >= 0 && s.y <= 100)).toBe(true)
  })

  it('色を混ぜる', () => {
    expect(mix([0, 0, 0], [100, 200, 50], 0)).toBe('rgb(0, 0, 0)')
    expect(mix([0, 0, 0], [100, 200, 50], 0.5)).toBe('rgb(50, 100, 25)')
    expect(mix([0, 0, 0], [100, 200, 50], 2)).toBe('rgb(100, 200, 50)')
  })
})
