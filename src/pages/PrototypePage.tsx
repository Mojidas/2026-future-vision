import { lazy, Suspense } from 'react'
import { Link, useParams } from 'react-router'

const PROTOTYPES: Record<string, React.LazyExoticComponent<() => React.ReactElement>> = {
  'jonny/v1': lazy(() => import('../prototypes/jonny/v1/index').then((m) => ({ default: m.PrototypeV1 }))),
  'jonny/v2': lazy(() => import('../prototypes/jonny/v2/index').then((m) => ({ default: m.PrototypeV2 }))),
  'jonny/v3': lazy(() => import('../prototypes/jonny/v3/index').then((m) => ({ default: m.PrototypeV3 }))),
  'jonny/logo-sizing-baseline': lazy(() =>
    import('../prototypes/jonny/logo-sizing-baseline/index').then((m) => ({ default: m.PrototypeLogoSizingBaseline })),
  ),
  'jonny/logo-position-editor': lazy(() =>
    import('../prototypes/jonny/logo-position-editor/index').then((m) => ({ default: m.PrototypeLogoPositionEditor })),
  ),
}

export default function PrototypePage() {
  const { username, name } = useParams<{ username: string; name: string }>()
  const key = username && name ? `${username}/${name}` : undefined
  const Prototype = key ? PROTOTYPES[key] : undefined

  return (
    <div className="min-h-screen bg-muted text-foreground">
      {Prototype ? (
        <Suspense fallback={
          <div className="flex items-center justify-center min-h-screen text-foreground/50 text-sm">
            Loading prototype...
          </div>
        }>
          <Prototype />
        </Suspense>
      ) : (
        <div className="flex flex-col items-center justify-center min-h-screen gap-4">
          <p className="text-foreground/60">Prototype &ldquo;{key}&rdquo; not found.</p>
          <Link to="/" className="text-sm text-foreground/70 hover:text-foreground underline">
            Back to Hub
          </Link>
        </div>
      )}
    </div>
  )
}
