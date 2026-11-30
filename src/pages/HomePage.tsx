import { Link } from 'react-router'
import { SectionLabel } from '../components/SectionLabel'
import { WorkList } from '../components/WorkList'
import { groupedWorks, TIER_LABELS } from '../data'
import { useReveal } from '../hooks/useReveal'
import { paths } from '../lib/paths'
import { pageTitle } from '../lib/title'

const CHAPTERS = ['其の一', '其の二', '其の三'] as const

export function HomePage() {
  const ref = useReveal<HTMLDivElement>()
  const groups = groupedWorks()
  return (
    <div ref={ref}>
      <title>{pageTitle()}</title>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__name">
          <p className="hero__role">Web Developer</p>
          <h1 className="hero__title" id="hero-title">
            作品集
          </h1>
          <p className="hero__kana">さくひんしゅう</p>
        </div>
        <p className="hero__verse">
          <span>降る雪に</span>
          <span>灯をひとつずつ</span>
          <span>置いてゆく</span>
        </p>
        <p className="hero__latin">
          miz
          <br />
          <em>— works, winter 2026</em>
        </p>
        <div className="hero__cue" aria-hidden="true">
          <span>下へ</span>
          <i />
        </div>
      </section>

      {groups.map(({ tier, works }, i) => (
        <section key={tier} className="chapter" aria-labelledby={`tier-${tier}`}>
          <SectionLabel
            num={CHAPTERS[i] ?? ''}
            title={TIER_LABELS[tier].title}
            en={TIER_LABELS[tier].en}
            id={`tier-${tier}`}
          />
          <div className="chapter__body">
            <p className="text" data-reveal>
              {TIER_LABELS[tier].description}
            </p>
            <WorkList works={works} />
          </div>
        </section>
      ))}

      <section className="chapter chapter--last" aria-labelledby="process-title">
        <SectionLabel num="其の四" title="作り方" en="process" id="process-title" />
        <div className="chapter__body">
          <p className="lead" data-reveal>
            決めてから任せ、
            <br />
            確かめてから出す。
          </p>
          <p className="text" data-reveal>
            何を作り、どこまでを道具に任せ、出来たものをどう確かめるか。作品づくりで続けている進め方と、そこから学んだことをまとめました。
          </p>
          <p data-reveal>
            <Link to={paths.process} className="quiet-link">
              作り方を読む
            </Link>
          </p>
        </div>
      </section>
    </div>
  )
}
