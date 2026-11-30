import { aiDevIntro, aiDevSections } from '../data/aiDev'
import { pageTitle } from '../lib/title'

export function AiDevPage() {
  return (
    <article className="container page ai-dev">
      <title>{pageTitle('AI駆動開発の進め方')}</title>
      <p className="eyebrow">AI駆動開発の進め方</p>
      <h1>{aiDevIntro.title}</h1>
      {aiDevIntro.paragraphs.map((p) => (
        <p key={p} className="page__lead">
          {p}
        </p>
      ))}

      <nav className="toc" aria-label="目次">
        <ol>
          {aiDevSections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`}>{s.title}</a>
            </li>
          ))}
        </ol>
      </nav>

      {aiDevSections.map((s, i) => (
        <section key={s.id} id={s.id} className="detail-block">
          <h2>
            <span className="step-no">{i + 1}</span>
            {s.title}
          </h2>
          {s.lead && <p>{s.lead}</p>}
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
            <ul className="bullets">
              {s.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
          {s.extra && (
            <>
              <h3>{s.extra.title}</h3>
              <ul className="bullets">
                {s.extra.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </>
          )}
          {s.after?.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>
      ))}
      <p className="sources">
        根拠にした記録: 開発標準（v1.12.1、振り返り3件、決定記録19件）、PunchLog と DSStudy
        の振り返り
      </p>
    </article>
  )
}
