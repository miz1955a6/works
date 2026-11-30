import { assetUrl, type Media } from '../data'

/**
 * 作品の画面。画像・動画が無いときは、開発中だけ差し込み先の枠を出す（公開版では何も出さない）。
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
    <div className="media-gallery">
      {media.map((m) => (
        <figure key={m.src} className="media-gallery__item">
          {m.kind === 'video' ? (
            <video
              src={assetUrl(m.src)}
              controls
              muted
              playsInline
              preload="metadata"
              aria-label={m.alt}
            />
          ) : (
            <img src={assetUrl(m.src)} alt={m.alt} loading="lazy" />
          )}
          {m.caption && <figcaption>{m.caption}</figcaption>}
        </figure>
      ))}
    </div>
  )
}
