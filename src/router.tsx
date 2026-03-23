import { lazy } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import AppLayout from './components/local/AppLayout'
import HomePage from './pages/HomePage'

const PrototypeDetailPage = lazy(() => import('./pages/PrototypeDetailPage'))
const PrototypePage = lazy(() => import('./pages/PrototypePage'))
const DocPage = lazy(() => import('./pages/DocPage'))
const ProjectPage = lazy(() => import('./pages/ProjectPage'))

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/project/:slug', element: <ProjectPage /> },
      { path: '/prototype/:username/:name', element: <PrototypeDetailPage /> },
      { path: '/docs/:slug', element: <DocPage /> },
    ],
  },
  { path: '/prototype/:username/:name/run', element: <PrototypePage /> },
])

export default function Router() {
  return <RouterProvider router={router} />
}
