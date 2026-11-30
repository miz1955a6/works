import { describe, expect, it } from 'vitest'
import { findWork, groupedWorks, neighbors, TIERS, works } from '.'

// public/ に置いたファイルの一覧（中身は読み込まない）
const publicFiles = new Set([
  ...Object.keys(import.meta.glob('/public/works/**/*')),
  ...Object.keys(import.meta.glob('/public/demo/*/index.html')),
])

describe('作品データ', () => {
  it('slug が重複せず、URL に使える形になっている', () => {
    const slugs = works.map((w) => w.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
  })

  it('主な作品は PunchLog・untrodden・PictureEditor・TypeScript 入門の4件', () => {
    const featured = works.filter((w) => w.tier === 'featured').map((w) => w.title)
    expect(featured).toEqual(['PunchLog', 'untrodden', 'PictureEditor', 'TypeScript 入門'])
  })

  it('すべての作品に、一言・概要・使用技術・AIの使い方がある', () => {
    for (const w of works) {
      expect(w.tagline, w.slug).not.toBe('')
      expect(w.summary.length, w.slug).toBeGreaterThan(0)
      expect(w.tech.length, w.slug).toBeGreaterThan(0)
      expect(w.ai.tools.length, w.slug).toBeGreaterThan(0)
      expect(w.ai.description.length, w.slug).toBeGreaterThan(0)
    }
  })

  it('主な作品は、設計・役割・品質まで書いてある', () => {
    for (const w of works.filter((x) => x.tier === 'featured')) {
      expect(w.decisions?.length, w.slug).toBeGreaterThan(0)
      expect(w.role?.length, w.slug).toBeGreaterThan(0)
      expect(w.quality?.length, w.slug).toBeGreaterThan(0)
    }
  })

  it('画面のパスは public/ からの相対パス', () => {
    for (const w of works) {
      for (const m of w.media ?? []) {
        expect(m.src, w.slug).not.toMatch(/^\//)
        expect(m.alt, w.slug).not.toBe('')
      }
    }
  })

  it('外部リンクは https のみ', () => {
    for (const w of works) {
      for (const l of w.links ?? []) expect(l.url, w.slug).toMatch(/^https:\/\//)
    }
  })

  it('公開しないリポジトリへのリンクを載せていない', () => {
    const repoLinks = works
      .flatMap((w) => w.links ?? [])
      .filter((l) => l.url.includes('github.com'))
    expect(repoLinks.map((l) => l.url)).toEqual(['https://github.com/miz1955a6/untrodden'])
  })

  it('一覧は区分の順に並ぶ', () => {
    const tiers = groupedWorks().map((g) => g.tier)
    expect(tiers).toEqual([...TIERS])
  })

  it('findWork は存在しない slug で undefined を返す', () => {
    expect(findWork('punchlog')?.title).toBe('PunchLog')
    expect(findWork('nope')).toBeUndefined()
  })

  it('前後の作品は一覧の並び順になる', () => {
    expect(neighbors('punchlog').prev).toBeUndefined()
    expect(neighbors('punchlog').next?.slug).toBe('untrodden')
    const last = groupedWorks().at(-1)?.works.at(-1)
    expect(last && neighbors(last.slug).next).toBeUndefined()
    expect(neighbors('nope')).toEqual({})
  })

  it('画面の画像・動画のファイルが public/ にあり、説明文が付いている', () => {
    for (const w of works)
      for (const m of w.media ?? []) {
        expect(publicFiles.has(`/public/${m.src}`), m.src).toBe(true)
        expect(m.src.startsWith(`works/${w.slug}/`), m.src).toBe(true)
        expect(m.alt.length).toBeGreaterThan(4)
      }
  })

  it('サムネイルのファイルが public/ にあり、主な作品には必ずある', () => {
    for (const w of works) {
      if (w.thumb) expect(publicFiles.has(`/public/${w.thumb}`), w.thumb).toBe(true)
      if (w.tier === 'featured') expect(w.thumb, w.slug).toBeDefined()
    }
  })

  it('そのほかの作品は、見どころの多い順に並ぶ', () => {
    expect(works.filter((w) => w.tier === 'listed').map((w) => w.slug)).toEqual([
      'code-analyser',
      'book-management-system',
      'fxsim',
      'laravel-handson',
      'natsu-yoi',
      'kotodama-tower',
      'dsstudy',
      'yoigatari',
      'ore-gacha',
      'gemlith',
    ])
  })

  it('サイト内のデモは public/ に実在する', () => {
    const demos = works.filter((w) => w.demo)
    expect(demos.map((w) => w.slug)).toEqual(['natsu-yoi', 'kotodama-tower', 'yoigatari'])
    for (const w of demos) {
      expect(w.demo).toMatch(/^demo\/[a-z0-9-]+\/$/)
      expect(publicFiles.has(`/public/${w.demo ?? ''}index.html`), w.slug).toBe(true)
    }
  })
})
