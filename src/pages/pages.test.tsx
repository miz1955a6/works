import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { works } from '../data'
import { renderAt } from '../test/render'

describe('トップ', () => {
  it('区分ごとの目録に、すべての作品が並ぶ', async () => {
    renderAt('/')
    expect(await screen.findByRole('heading', { level: 1, name: '作品集' })).toBeInTheDocument()
    const featured = screen.getByRole('region', { name: '主な作品' })
    expect(within(featured).getAllByRole('listitem')).toHaveLength(4)
    expect(within(featured).getByRole('link', { name: /PunchLog/ })).toHaveAttribute(
      'href',
      '/projects/punchlog',
    )
    const total = ['主な作品', 'そのほかの作品']
      .map((name) => within(screen.getByRole('region', { name })).getAllByRole('listitem').length)
      .reduce((a, b) => a + b, 0)
    expect(total).toBe(works.length)
  })

  it('作り方のページへ進める', async () => {
    const user = userEvent.setup()
    renderAt('/')
    await user.click(await screen.findByRole('link', { name: '作り方を読む' }))
    expect(await screen.findByRole('heading', { level: 1, name: '作り方' })).toBeInTheDocument()
  })

  it('目録から作品ページへ移動できる', async () => {
    const user = userEvent.setup()
    renderAt('/')
    await user.click(await screen.findByRole('link', { name: /untrodden/ }))
    expect(await screen.findByRole('heading', { level: 1, name: 'untrodden' })).toBeInTheDocument()
  })

  it('道具の名前を前面に出さない（作り方ページにだけ書く）', async () => {
    renderAt('/')
    await screen.findByRole('heading', { level: 1 })
    expect(document.body.textContent).not.toMatch(/Claude|Codex|ChatGPT|AI駆動/)
  })
})

describe('作品の目録', () => {
  it('すべての作品が区分ごとに並ぶ', async () => {
    renderAt('/projects')
    expect(await screen.findByRole('heading', { level: 1, name: '作品' })).toBeInTheDocument()
    expect(within(screen.getByRole('main')).getAllByRole('listitem')).toHaveLength(works.length)
    for (const name of ['主な作品', 'そのほかの作品']) {
      expect(screen.getByRole('heading', { level: 2, name: new RegExp(name) })).toBeInTheDocument()
    }
  })
})

describe('作品ページ', () => {
  it.each(works.map((w) => [w.slug, w] as const))('%s が表示できる', async (slug, w) => {
    renderAt(`/projects/${slug}`)
    expect(await screen.findByRole('heading', { level: 1, name: w.title })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /作り方/ })).toBeInTheDocument()
    expect(screen.getByText(w.tagline)).toBeInTheDocument()
  })

  it('主な作品は型どおりの見出しを持つ', async () => {
    renderAt('/projects/punchlog')
    await screen.findByRole('heading', { level: 1, name: 'PunchLog' })
    const headings = screen
      .getAllByRole('heading', { level: 2 })
      .map((h) => h.firstChild?.textContent)
    expect(headings).toEqual([
      '概要',
      '使った技術',
      '設計図',
      '設計で決めたこと',
      '自分の役割',
      '作り方',
      '品質の確かめ方',
      '確かめて直したこと',
    ])
  })

  it('設計図を、中身を読める SVG として出す', async () => {
    renderAt('/projects/punchlog')
    const fig = await screen.findByRole('img', { name: /^構成図:/ })
    expect(fig.tagName.toLowerCase()).toBe('svg')
    expect(fig).toHaveAccessibleName(/PostgreSQL/)
    expect(screen.getByRole('img', { name: /^業務の流れ:/ })).toBeInTheDocument()
  })

  it('サイト内のデモへの入口がある', async () => {
    renderAt('/projects/natsu-yoi')
    const link = await screen.findByRole('link', { name: 'デモを開く' })
    expect(link).toHaveAttribute('href', '/demo/natsu-yoi/')
    expect(link).toHaveAttribute('target', '_blank')
  })

  it('未完成の作品は現状を示す', async () => {
    renderAt('/projects/picture-editor')
    expect(await screen.findByText(/実機での受け入れ確認/)).toBeInTheDocument()
  })

  it('公開URLは新しいタブで開き、画面の画像がある', async () => {
    renderAt('/projects/untrodden')
    const link = await screen.findByRole('link', { name: 'アプリを開く' })
    expect(link).toHaveAttribute('href', 'https://miz1955a6.github.io/untrodden/')
    expect(link).toHaveAttribute('target', '_blank')
    expect(screen.getAllByRole('img').length).toBeGreaterThan(0)
  })

  it('前後の作品へ移ると、その作品が表示される', async () => {
    const user = userEvent.setup()
    renderAt('/projects/punchlog')
    await screen.findByRole('heading', { level: 1, name: 'PunchLog' })
    await user.click(screen.getByRole('link', { name: /next/ }))
    expect(await screen.findByRole('heading', { level: 1, name: 'untrodden' })).toBeInTheDocument()
  })

  it('存在しない作品は「見つかりません」を出す', async () => {
    renderAt('/projects/unknown')
    expect(
      await screen.findByRole('heading', { level: 1, name: 'ページが見つかりません' }),
    ).toBeInTheDocument()
  })
})

describe('作り方', () => {
  it('4つの節があり、目次から辿れる', async () => {
    renderAt('/process')
    await screen.findByRole('heading', { level: 1, name: '作り方' })
    const toc = screen.getByRole('navigation', { name: '目次' })
    const items = within(toc).getAllByRole('link')
    expect(items).toHaveLength(4)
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

  it('サイト内に AI ツールの署名めいた記述が無い', async () => {
    renderAt('/projects')
    await screen.findByRole('heading', { level: 1 })
    const footer = screen.getByRole('contentinfo')
    expect(footer.textContent).not.toMatch(/Claude|AI/)
  })
})
