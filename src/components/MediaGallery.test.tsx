import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { MediaGallery } from './MediaGallery'

describe('MediaGallery', () => {
  it('画面が無いとき、公開版では何も出さない', () => {
    const { container } = render(<MediaGallery slug="x" showPlaceholder={false} />)
    expect(container).toBeEmptyDOMElement()
  })

  it('画面が無いとき、開発中は差し込み先を案内する', () => {
    render(<MediaGallery slug="x" showPlaceholder />)
    expect(screen.getByRole('note')).toHaveTextContent('public/works/x/')
  })

  it('画像と動画を出し分ける', () => {
    render(
      <MediaGallery
        slug="x"
        media={[
          { kind: 'image', src: 'works/x/a.webp', alt: '画面A', caption: 'A' },
          { kind: 'video', src: 'works/x/b.mp4', alt: '動画B' },
        ]}
      />,
    )
    expect(screen.getByRole('img', { name: '画面A' })).toHaveAttribute('src', '/works/x/a.webp')
    const video = screen.getByLabelText('動画B')
    expect(video.tagName).toBe('VIDEO')
    // 操作の動画は音なしで繰り返す
    expect(video).toHaveProperty('muted', true)
    expect(video).toHaveAttribute('loop')
    expect(screen.getByText('A')).toBeInTheDocument()
  })
})
