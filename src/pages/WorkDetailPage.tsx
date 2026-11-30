import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { MediaGallery } from '../components/MediaGallery'
import { TechList } from '../components/TechList'
import { findWork, neighbors, TIER_LABELS } from '../data'
import { paths } from '../lib/paths'
import { pageTitle } from '../lib/title'
import { NotFoundPage } from './NotFoundPage'

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="detail-block">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

function Bullets({ items }: { items: readonly string[] }) {
  return (
    <ul className="bullets">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  )
}

export function WorkDetailPage() {
  const { slug = '' } = useParams()
  const work = findWork(slug)
  if (!work) return <NotFoundPage />
  const { prev, next } = neighbors(work.slug)

  return (
    <article className="container page detail">
      <title>{pageTitle(work.title)}</title>
      <p className="breadcrumb">
        <Link to={paths.projects}>作品一覧</Link> / {TIER_LABELS[work.tier].title}
      </p>
      <header className="detail__header">
        <h1>{work.title}</h1>
        {work.subtitle && <p className="detail__subtitle">{work.subtitle}</p>}
        <p className="detail__tagline">{work.tagline}</p>
        {work.links && work.links.length > 0 && (
          <ul className="link-list">
            {work.links.map((l) => (
              <li key={l.url}>
                <a href={l.url} target="_blank" rel="noreferrer" className="button">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </header>

      <MediaGallery slug={work.slug} media={work.media} />

      <Block title="概要">
        {work.summary.map((p) => (
          <p key={p}>{p}</p>
        ))}
        {work.status && (
          <p className="status">
            <strong>現状: </strong>
            {work.status}
          </p>
        )}
      </Block>

      <Block title="使用技術">
        <TechList items={work.tech} />
      </Block>

      {work.decisions && (
        <Block title="設計で決めたこと">
          <Bullets items={work.decisions} />
        </Block>
      )}

      {work.role && (
        <Block title="自分の役割">
          <Bullets items={work.role} />
        </Block>
      )}

      <Block title="AIの使い方">
        <p>
          <span className="badge">{work.ai.tools.join(' / ')}</span>
        </p>
        {work.ai.description.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </Block>

      {work.quality && (
        <Block title="品質の担保">
          <Bullets items={work.quality} />
        </Block>
      )}

      {work.fixes && (
        <Block title="AIの出力を検証して直した例">
          <Bullets items={work.fixes} />
        </Block>
      )}

      {work.sources && <p className="sources">根拠にした記録: {work.sources.join('、')}</p>}

      <nav className="pager" aria-label="前後の作品">
        {prev ? (
          <Link to={paths.project(prev.slug)} rel="prev">
            ← {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={paths.project(next.slug)} rel="next">
            {next.title} →
          </Link>
        )}
      </nav>
    </article>
  )
}
