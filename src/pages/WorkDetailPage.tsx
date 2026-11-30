import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { DiagramFigure } from '../components/DiagramFigure'
import { MediaGallery } from '../components/MediaGallery'
import { diagramsBySlug } from '../data/diagrams'
import { assetUrl, findWork, neighbors, TIER_LABELS, type Work } from '../data'
import { useReveal } from '../hooks/useReveal'
import { paths } from '../lib/paths'
import { pageTitle } from '../lib/title'
import { NotFoundPage } from './NotFoundPage'

function Block({ title, en, children }: { title: string; en: string; children: ReactNode }) {
  return (
    <section className="block" data-reveal>
      <h2 className="block__title">
        {title}
        <em>{en}</em>
      </h2>
      {children}
    </section>
  )
}

function Lines({ items }: { items: readonly string[] }) {
  return (
    <ul className="lines">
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
  // slug ごとに作り直して、表示のフェードインをやり直す
  return <WorkDetail key={work.slug} work={work} />
}

function WorkDetail({ work }: { work: Work }) {
  const ref = useReveal<HTMLElement>()
  const { prev, next } = neighbors(work.slug)
  const diagrams = diagramsBySlug[work.slug]

  return (
    <article ref={ref} className="page detail">
      <title>{pageTitle(work.title)}</title>
      <header className="chapter chapter--head">
        <div className="label" data-reveal>
          <span className="label__num">{TIER_LABELS[work.tier].title}</span>
          <span className="label__en">{work.subtitle ?? ''}</span>
        </div>
        <div className="chapter__body">
          <p className="crumb" data-reveal>
            <Link to={paths.projects}>作品</Link>
          </p>
          <h1 className="detail__title" data-reveal>
            {work.title}
          </h1>
          <p className="lead lead--small" data-reveal>
            {work.tagline}
          </p>
          {(work.demo ?? work.links?.length) && (
            <ul className="detail__links" data-reveal>
              {work.demo && (
                <li>
                  <a
                    href={assetUrl(work.demo)}
                    target="_blank"
                    rel="noreferrer"
                    className="quiet-link"
                  >
                    デモを開く
                  </a>
                </li>
              )}
              {work.links?.map((l) => (
                <li key={l.url}>
                  <a href={l.url} target="_blank" rel="noreferrer" className="quiet-link">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </header>

      <div className="chapter chapter--tight">
        <div className="chapter__aside" />
        <div className="chapter__body">
          <MediaGallery slug={work.slug} media={work.media} />

          <Block title="概要" en="about">
            {work.summary.map((p) => (
              <p key={p} className="text">
                {p}
              </p>
            ))}
            {work.status && <p className="note">いまの状態 — {work.status}</p>}
          </Block>

          <Block title="使った技術" en="stack">
            <ul className="tags">
              {work.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </Block>

          {diagrams && diagrams.length > 0 && (
            <Block title="設計図" en="diagrams">
              {diagrams.map((d) => (
                <DiagramFigure key={d.title} diagram={d} />
              ))}
            </Block>
          )}

          {work.decisions && (
            <Block title="設計で決めたこと" en="decisions">
              <Lines items={work.decisions} />
            </Block>
          )}

          {work.role && (
            <Block title="自分の役割" en="role">
              <Lines items={work.role} />
            </Block>
          )}

          <Block title="作り方" en="process">
            {work.ai.description.map((p) => (
              <p key={p} className="text">
                {p}
              </p>
            ))}
            <p className="small">使った道具 — {work.ai.tools.join('、')}</p>
          </Block>

          {work.quality && (
            <Block title="品質の確かめ方" en="quality">
              <Lines items={work.quality} />
            </Block>
          )}

          {work.fixes && (
            <Block title="確かめて直したこと" en="corrections">
              <Lines items={work.fixes} />
            </Block>
          )}

          {work.sources && <p className="small">記録 — {work.sources.join('、')}</p>}

          <nav className="pager" aria-label="前後の作品">
            {prev ? (
              <Link to={paths.project(prev.slug)} rel="prev">
                <em>prev</em>
                {prev.title}
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link to={paths.project(next.slug)} rel="next" className="pager__next">
                <em>next</em>
                {next.title}
              </Link>
            )}
          </nav>
        </div>
      </div>
    </article>
  )
}
