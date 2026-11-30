import { Link } from 'react-router'
import { paths } from '../lib/paths'
import { pageTitle } from '../lib/title'

export function NotFoundPage() {
  return (
    <div className="container page">
      <title>{pageTitle('ページが見つかりません')}</title>
      <h1>ページが見つかりません</h1>
      <p>
        URL が変わったか、ページが削除された可能性があります。
        <Link to={paths.projects}>作品一覧</Link>から探してください。
      </p>
    </div>
  )
}
