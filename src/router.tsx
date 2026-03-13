import { lazy } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import HubPage from './pages/HubPage'

const PrototypeDetailPage = lazy(() => import('./pages/PrototypeDetailPage'))
const PrototypePage = lazy(() => import('./pages/PrototypePage'))
const DocPage = lazy(() => import('./pages/DocPage'))

const router = createBrowserRouter([
  { path: '/', element: <HubPage /> },
  { path: '/prototype/:name', element: <PrototypeDetailPage /> },
  { path: '/prototype/:name/run', element: <PrototypePage /> },
  { path: '/docs/:slug', element: <DocPage /> },
])

export default function Router() {
  return <RouterProvider router={router} />
}
