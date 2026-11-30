import { Link } from 'react-router'
import { NightSky } from '../components/NightSky'
import { WorkCard } from '../components/WorkCard'
import { works, worksByTier } from '../data'
import { paths } from '../lib/paths'
import { pageTitle } from '../lib/title'

export function HomePage() {
  const featured = worksByTier('featured')
  return (
    <>
      <title>{pageTitle()}</title>
      <section className="hero" aria-labelledby="hero-title">
        <NightSky />
        <div className="hero__text">
          <h1 id="hero-title">
            実装は AI に任せ、
            <br />
            何を作り、どう確かめるかを設計する。
          </h1>
          <p>
            AI コーディングエージェント（Claude Code、Codex）と、業務アプリから Web
            作品まで作っています。
          </p>
          <p className="hero__hint">夜空をクリックすると花火が上がります。</p>
        </div>
      </section>

      <section className="container section" aria-labelledby="featured-title">
        <div className="section__head">
          <h2 id="featured-title">主な作品</h2>
          <Link to={paths.projects} className="more-link">
            すべての作品（{works.length}件）を見る
          </Link>
        </div>
        <div className="grid grid--featured">
          {featured.map((w) => (
            <WorkCard key={w.slug} work={w} large />
          ))}
        </div>
      </section>

      <section className="container section" aria-labelledby="ai-title">
        <div className="callout">
          <h2 id="ai-title">AI駆動開発の進め方</h2>
          <p>
            作る前に決める、1 Issue = 1
            PR、任せる範囲を決める、ルールは機械で止める、別の目で確かめる、振り返りで標準を更新する。実際の作品の記録をもとに紹介します。
          </p>
          <Link to={paths.aiDev} className="button">
            進め方を読む
          </Link>
        </div>
      </section>
    </>
  )
}
