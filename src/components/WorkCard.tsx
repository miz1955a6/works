import { Link } from 'react-router'
import type { Work } from '../data'
import { paths } from '../lib/paths'
import { TechList } from './TechList'

export function WorkCard({ work, large = false }: { work: Work; large?: boolean }) {
  return (
    <article className={`work-card${large ? ' work-card--large' : ''}`}>
      <div className="work-card__body">
        <h3 className="work-card__title">
          <Link to={paths.project(work.slug)}>{work.title}</Link>
        </h3>
        {work.subtitle && <p className="work-card__subtitle">{work.subtitle}</p>}
        <p className="work-card__tagline">{work.tagline}</p>
        <p className="work-card__ai">
          <span className="badge">{work.ai.tools.join(' / ')}</span>
        </p>
        <TechList items={work.tech} limit={large ? 6 : 4} />
      </div>
    </article>
  )
}
