import { Link } from 'react-router'
import type { Work } from '../data'
import { kanjiNumber } from '../lib/kanjiNumber'
import { paths } from '../lib/paths'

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
            <span className="work__main">
              <span className="work__title">{w.title}</span>
              <span className="work__note">{w.tagline}</span>
            </span>
            <span className="work__meta">{w.tech.slice(0, 3).join(' · ')}</span>
          </Link>
        </li>
      ))}
    </ol>
  )
}
