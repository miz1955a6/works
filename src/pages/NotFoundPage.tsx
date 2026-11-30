import { Link } from 'react-router'
import { paths } from '../lib/paths'
import { pageTitle } from '../lib/title'

export function NotFoundPage() {
  return (
    <div className="page">
      <title>{pageTitle('ページが見つかりません')}</title>
      <section className="chapter chapter--head chapter--last">
        <div className="chapter__aside" />
        <div className="chapter__body">
          <h1 className="lead">ページが見つかりません</h1>
          <p className="text">
            雪に埋もれてしまったようです。<Link to={paths.projects}>作品の目録</Link>
            から探してください。
          </p>
        </div>
      </section>
    </div>
  )
}
