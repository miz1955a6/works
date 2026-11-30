import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { works } from '../data'
import { renderAt } from '../test/render'

describe('トップ', () => {
  it('主な作品4件と、進め方ページへの入口がある', async () => {
    renderAt('/')
    const section = await screen.findByRole('region', { name: '主な作品' })
    expect(within(section).getAllByRole('article')).toHaveLength(4)
    expect(screen.getByRole('link', { name: '進め方を読む' })).toHaveAttribute(
      'href',
      '/ai-driven-development',
    )
  })

  it('作品カードから詳細ページへ移動できる', async () => {
    const user = userEvent.setup()
    renderAt('/')
    await user.click(await screen.findByRole('link', { name: 'PunchLog' }))
    expect(await screen.findByRole('heading', { level: 1, name: 'PunchLog' })).toBeInTheDocument()
  })
})

describe('作品一覧', () => {
  it('すべての作品が区分ごとに並ぶ', async () => {
    renderAt('/projects')
    expect(await screen.findByRole('heading', { level: 1, name: '作品一覧' })).toBeInTheDocument()
    expect(screen.getAllByRole('article')).toHaveLength(works.length)
    for (const name of ['主な作品', 'そのほかの作品', '紹介のみの作品']) {
      expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument()
    }
  })
})

describe('作品ページ', () => {
  it.each(works.map((w) => [w.slug, w] as const))('%s が表示できる', async (slug, w) => {
    renderAt(`/projects/${slug}`)
    expect(await screen.findByRole('heading', { level: 1, name: w.title })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'AIの使い方' })).toBeInTheDocument()
    expect(screen.getByText(w.tagline)).toBeInTheDocument()
  })

  it('主な作品は型どおりの見出しを持つ', async () => {
    renderAt('/projects/punchlog')
    await screen.findByRole('heading', { level: 1, name: 'PunchLog' })
    const headings = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)
    expect(headings).toEqual([
      '概要',
      '使用技術',
      '設計で決めたこと',
      '自分の役割',
      'AIの使い方',
      '品質の担保',
      'AIの出力を検証して直した例',
    ])
  })

  it('未完成の作品は現状を示す', async () => {
    renderAt('/projects/picture-editor')
    expect(await screen.findByText(/実機での受け入れ確認/)).toBeInTheDocument()
  })

  it('公開URLは新しいタブで開く', async () => {
    renderAt('/projects/untrodden')
    const link = await screen.findByRole('link', { name: 'アプリを開く' })
    expect(link).toHaveAttribute('href', 'https://miz1955a6.github.io/untrodden/')
    expect(link).toHaveAttribute('target', '_blank')
    expect(screen.getAllByRole('img').length).toBeGreaterThan(0)
  })

  it('存在しない作品は「見つかりません」を出す', async () => {
    renderAt('/projects/unknown')
    expect(
      await screen.findByRole('heading', { level: 1, name: 'ページが見つかりません' }),
    ).toBeInTheDocument()
  })
})

describe('AI駆動開発の進め方', () => {
  it('6つの手順と役割の節があり、目次から辿れる', async () => {
    renderAt('/ai-driven-development')
    await screen.findByRole('heading', { level: 1 })
    const toc = screen.getByRole('navigation', { name: '目次' })
    const items = within(toc).getAllByRole('link')
    expect(items).toHaveLength(7)
    for (const a of items) {
      const id = a.getAttribute('href')?.slice(1) ?? ''
      expect(document.getElementById(id)).not.toBeNull()
    }
  })
})

describe('その他', () => {
  it('知らない URL は「見つかりません」を出す', async () => {
    renderAt('/nowhere')
    expect(
      await screen.findByRole('heading', { level: 1, name: 'ページが見つかりません' }),
    ).toBeInTheDocument()
  })
})
