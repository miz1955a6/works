import { describe, expect, it } from 'vitest'
import { diagramsBySlug } from '../data/diagrams'
import { works } from '../data/works'
import { layoutDiagram, textUnits, wrapText, type Diagram } from './diagram'

const flow: Diagram = {
  kind: 'flow',
  title: 't',
  lanes: [{ title: 'a', nodes: [{ label: '一' }, { label: '二' }, { label: '三' }] }],
}

describe('textUnits / wrapText', () => {
  it('全角は 1、半角は約半分で数える', () => {
    expect(textUnits('あい')).toBe(2)
    expect(textUnits('ab')).toBeCloseTo(1.12)
  })

  it('幅に収まるように折り返し、半角の語は切らない', () => {
    expect(wrapText('あいうえお', 2)).toEqual(['あい', 'うえ', 'お'])
    expect(wrapText('React ページ', 4)).toEqual(['React', 'ページ'])
  })
})

describe('layoutDiagram', () => {
  it('flow は広い幅で横に並べ、箱の間を矢印でつなぐ', () => {
    const l = layoutDiagram(flow, 700)
    expect(l.boxes).toHaveLength(3)
    expect(new Set(l.boxes.map((b) => b.y)).size).toBe(1)
    expect(l.arrows).toHaveLength(2)
  })

  it('flow は狭い幅で縦一列にする', () => {
    const l = layoutDiagram(flow, 360)
    expect(new Set(l.boxes.map((b) => b.x)).size).toBe(1)
    expect(l.arrows).toHaveLength(2)
  })

  it('layers は段の間に矢印を引く', () => {
    const d: Diagram = {
      kind: 'layers',
      title: 't',
      lanes: [
        { title: 'a', nodes: [{ label: 'x' }] },
        { title: 'b', nodes: [{ label: 'y' }] },
      ],
    }
    const l = layoutDiagram(d, 600)
    expect(l.arrows).toHaveLength(1)
    expect(l.titles.map((t) => t.text)).toEqual(['a', 'b'])
  })

  it.each([320, 480, 640, 900])('すべての設計図が幅 %ipx の中に収まる', (width) => {
    for (const list of Object.values(diagramsBySlug)) {
      for (const d of list) {
        const l = layoutDiagram(d, width)
        for (const b of l.boxes) {
          expect(b.x).toBeGreaterThanOrEqual(-0.01)
          expect(b.x + b.w).toBeLessThanOrEqual(width + 0.01)
        }
        // 箱どうしが重ならない
        for (const a of l.boxes)
          for (const b of l.boxes) {
            if (a === b) continue
            const overlap = a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h
            expect(overlap).toBe(false)
          }
      }
    }
  })
})

describe('diagramsBySlug', () => {
  it('実在する作品にだけ設計図を付ける', () => {
    const slugs = new Set(works.map((w) => w.slug))
    for (const slug of Object.keys(diagramsBySlug)) expect(slugs.has(slug)).toBe(true)
  })

  it('主な作品には構成図と流れの図がある', () => {
    for (const w of works.filter((x) => x.tier === 'featured')) {
      const kinds = (diagramsBySlug[w.slug] ?? []).map((d) => d.kind)
      expect(kinds).toContain('layers')
      expect(kinds).toContain('flow')
    }
  })
})
