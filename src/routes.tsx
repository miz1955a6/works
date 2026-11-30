import type { RouteObject } from 'react-router'
import { Layout } from './components/Layout'
import { AiDevPage } from './pages/AiDevPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { WorkDetailPage } from './pages/WorkDetailPage'
import { WorksPage } from './pages/WorksPage'

export const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'projects', element: <WorksPage /> },
      { path: 'projects/:slug', element: <WorkDetailPage /> },
      { path: 'ai-driven-development', element: <AiDevPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]
