import { Link } from 'react-router'
import { assetUrl, type Work } from '../data'
import { kanjiNumber } from '../lib/kanjiNumber'
import { paths } from '../lib/paths'

function Thumb({ work }: { work: Work }) {
  if (work.thumb) {
    // 題名と一言がすぐ隣にあるので、画像は飾りとして読み上げない
    return (
      <span className="work__thumb">
        <img src={assetUrl(work.thumb)} alt="" loading="lazy" width="640" height="400" />
      </span>
    )
  }
  return (
    <span className="work__thumb work__thumb--blank" aria-hidden="true">
      <span>{work.title.slice(0, 1)}</span>
    </span>
  )
}

/** 作品の目録。1行に1作品 */
export function WorkList({ works }: { works: readonly Work[] }) {
  return (
    <ol className="works">
      {works.map((w, i) => (
        <li key={w.slug} data-reveal>
          <Link to={paths.project(w.slug)} className="work">
            <span className="work__num" aria-hidden="true">
              {kanjiNumber(i + 1)}
            </span>
            <Thumb work={w} />
            <span className="work__main">
              <span className="work__title">
                {w.title}
                {(w.demo ?? w.links?.length) && <span className="work__badge">demo</span>}
              </span>
              <span className="work__note">{w.tagline}</span>
              <span className="work__meta">{w.tech.slice(0, 3).join(' · ')}</span>
            </span>
          </Link>
        </li>
      ))}
    </ol>
  )
}
