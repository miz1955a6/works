import { WorkCard } from '../components/WorkCard'
import { groupedWorks, TIER_LABELS } from '../data'
import { pageTitle } from '../lib/title'

export function WorksPage() {
  return (
    <div className="container page">
      <title>{pageTitle('作品一覧')}</title>
      <h1>作品一覧</h1>
      <p className="page__lead">
        すべての作品で、使った AI ツールと任せた工程、自分が決めたことを書いています。
      </p>
      {groupedWorks().map(({ tier, works }) => (
        <section key={tier} className="section" aria-labelledby={`tier-${tier}`}>
          <h2 id={`tier-${tier}`}>{TIER_LABELS[tier].title}</h2>
          <p className="section__desc">{TIER_LABELS[tier].description}</p>
          <div className={tier === 'featured' ? 'grid grid--featured' : 'grid'}>
            {works.map((w) => (
              <WorkCard key={w.slug} work={w} large={tier === 'featured'} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
