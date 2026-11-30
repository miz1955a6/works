import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router'
import { paths } from '../lib/paths'
import { WinterSky } from './WinterSky'

export function Layout() {
  return (
    <>
      <WinterSky />
      <a className="skip-link" href="#main">
        本文へ移動
      </a>
      <header className="site-header">
        <Link to={paths.home} className="site-title">
          miz <em>— works</em>
        </Link>
        <nav aria-label="サイト">
          <ul className="site-nav">
            <li>
              <NavLink to={paths.projects}>作品</NavLink>
            </li>
            <li>
              <NavLink to={paths.process}>作り方</NavLink>
            </li>
          </ul>
        </nav>
      </header>
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="site-footer">
        <p>miz — works, winter 2026</p>
      </footer>
      <ScrollRestoration />
    </>
  )
}
