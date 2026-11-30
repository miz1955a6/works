import type { RouteObject } from 'react-router'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ProcessPage } from './pages/ProcessPage'
import { ProjectsPage } from './pages/ProjectsPage'
import { WorkDetailPage } from './pages/WorkDetailPage'

export const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'projects', element: <ProjectsPage /> },
      { path: 'projects/:slug', element: <WorkDetailPage /> },
      { path: 'process', element: <ProcessPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]
