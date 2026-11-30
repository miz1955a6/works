import { NavLink, Outlet, ScrollRestoration } from 'react-router'
import { paths } from '../lib/paths'

export function Layout() {
  return (
    <>
      <a className="skip-link" href="#main">
        本文へ移動
      </a>
      <header className="site-header">
        <div className="container site-header__inner">
          <NavLink to={paths.home} className="site-title" end>
            miz の作品
          </NavLink>
          <nav aria-label="サイト">
            <ul className="site-nav">
              <li>
                <NavLink to={paths.projects}>作品一覧</NavLink>
              </li>
              <li>
                <NavLink to={paths.aiDev}>AI駆動開発の進め方</NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="container">
          <p>
            このサイトも Claude Code と作り、ESLint・Vitest・型検査を CI
            で通してから公開しています。
          </p>
        </div>
      </footer>
      <ScrollRestoration />
    </>
  )
}
