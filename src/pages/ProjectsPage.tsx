import { SectionLabel } from '../components/SectionLabel'
import { WorkList } from '../components/WorkList'
import { groupedWorks, TIER_LABELS, works } from '../data'
import { useReveal } from '../hooks/useReveal'
import { pageTitle } from '../lib/title'

export function ProjectsPage() {
  const ref = useReveal<HTMLDivElement>()
  return (
    <div ref={ref} className="page">
      <title>{pageTitle('作品')}</title>
      <section className="chapter chapter--head" aria-labelledby="projects-title">
        <SectionLabel num="目録" title="作品" en="works" id="projects-title" as="h1" />
        <div className="chapter__body">
          <p className="lead" data-reveal>
            全{works.length}作品
          </p>
          <p className="text" data-reveal>
            業務アプリから、ゲーム、教材まで。それぞれのページで、作ったものと確かめ方を紹介しています。
          </p>
        </div>
      </section>
      {groupedWorks().map(({ tier, works: list }) => (
        <section key={tier} className="chapter chapter--tight" aria-labelledby={`tier-${tier}`}>
          <div className="chapter__aside" />
          <div className="chapter__body">
            <h2 className="subhead" id={`tier-${tier}`} data-reveal>
              {TIER_LABELS[tier].title}
              <em>{TIER_LABELS[tier].en}</em>
            </h2>
            <WorkList works={list} />
          </div>
        </section>
      ))}
    </div>
  )
}
