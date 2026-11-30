import { assetUrl, type Media } from '../data'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

/**
 * 作品の画面。最初の1枚を大きく、残りを並べる。
 * 操作の動画は音なしで繰り返し再生する（動きを減らす設定のときは止めて操作ボタンを出す）。
 * 画像・動画が無いときは、開発中だけ差し込み先の枠を出す（公開版では何も出さない）。
 */
export function MediaGallery({
  slug,
  media,
  showPlaceholder = import.meta.env.DEV,
}: {
  slug: string
  media?: readonly Media[]
  showPlaceholder?: boolean
}) {
  const reduced = usePrefersReducedMotion()
  if (!media || media.length === 0) {
    if (!showPlaceholder) return null
    return (
      <div className="media-placeholder" role="note">
        画面はまだありません。public/works/{slug}/ に画像か動画を置き、作品データの media
        に追加してください。
      </div>
    )
  }
  return (
    <div className="media-gallery" data-reveal>
      {media.map((m) => (
        <figure key={m.src} className="media-gallery__item">
          {m.kind === 'video' ? (
            <video
              src={assetUrl(m.src)}
              muted
              loop
              playsInline
              autoPlay={!reduced}
              controls={reduced}
              preload={reduced ? 'metadata' : 'auto'}
              aria-label={m.alt}
            />
          ) : (
            <a href={assetUrl(m.src)} target="_blank" rel="noreferrer">
              <img src={assetUrl(m.src)} alt={m.alt} loading="lazy" />
            </a>
          )}
          {m.caption && <figcaption>{m.caption}</figcaption>}
        </figure>
      ))}
    </div>
  )
}
