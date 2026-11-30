import { describe, expect, it } from 'vitest'
import { kanjiNumber } from './kanjiNumber'

describe('kanjiNumber', () => {
  it.each([
    [1, '壱'],
    [4, '肆'],
    [10, '拾'],
    [12, '拾弐'],
    [20, '弐拾'],
    [35, '参拾伍'],
  ])('%i → %s', (n, s) => {
    expect(kanjiNumber(n)).toBe(s)
  })

  it('範囲外はそのまま数字で返す', () => {
    expect(kanjiNumber(0)).toBe('0')
    expect(kanjiNumber(100)).toBe('100')
    expect(kanjiNumber(1.5)).toBe('1.5')
  })
})
