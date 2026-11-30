import { SectionLabel } from '../components/SectionLabel'
import { processIntro, processSections } from '../data/process'
import { useReveal } from '../hooks/useReveal'
import { kanjiNumber } from '../lib/kanjiNumber'
import { pageTitle } from '../lib/title'

export function ProcessPage() {
  const ref = useReveal<HTMLElement>()
  return (
    <article ref={ref} className="page">
      <title>{pageTitle('作り方')}</title>
      <header className="chapter chapter--head">
        <SectionLabel num="覚え書き" title="作り方" en="process" as="h1" />
        <div className="chapter__body">
          <p className="lead" data-reveal>
            {processIntro.title}
          </p>
          {processIntro.paragraphs.map((p) => (
            <p key={p} className="text" data-reveal>
              {p}
            </p>
          ))}
          <nav className="toc" aria-label="目次" data-reveal>
            <ol>
              {processSections.map((s, i) => (
                <li key={s.id}>
                  <span aria-hidden="true">{kanjiNumber(i + 1)}</span>
                  <a href={`#${s.id}`}>{s.title}</a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </header>

      <div className="chapter chapter--tight">
        <div className="chapter__aside" />
        <div className="chapter__body">
          {processSections.map((s, i) => (
            <section key={s.id} id={s.id} className="block" data-reveal>
              <h2 className="block__title">
                <span className="block__num">{kanjiNumber(i + 1)}</span>
                {s.title}
              </h2>
              {s.lead && <p className="text">{s.lead}</p>}
              {s.flow && (
                <ol className="flow" aria-label="作業の流れ">
                  {s.flow.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ol>
              )}
              {s.table && (
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">{s.table.head[0]}</th>
                        <th scope="col">{s.table.head[1]}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {s.table.rows.map(([a, b]) => (
                        <tr key={a}>
                          <td>{a}</td>
                          <td>{b}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {s.bullets && (
                <ul className="lines">
                  {s.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              {s.extra && (
                <>
                  <h3 className="subhead subhead--small">{s.extra.title}</h3>
                  <ul className="lines">
                    {s.extra.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </>
              )}
              {s.after?.map((p) => (
                <p key={p} className="text">
                  {p}
                </p>
              ))}
            </section>
          ))}
          <p className="small">
            記録 — 開発の標準（v1.12.1、振り返り3件、決定記録19件）、PunchLog と DSStudy の振り返り
          </p>
        </div>
      </div>
    </article>
  )
}
