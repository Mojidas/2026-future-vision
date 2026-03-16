import { lazy, Suspense } from 'react'
import { Link, useParams } from 'react-router'

const PROTOTYPES: Record<string, React.LazyExoticComponent<() => React.ReactElement>> = {
  v1: lazy(() => import('../prototypes/v1/index').then((m) => ({ default: m.PrototypeV1 }))),
  v2: lazy(() => import('../prototypes/v2/index').then((m) => ({ default: m.PrototypeV2 }))),
  v3: lazy(() => import('../prototypes/v3/index').then((m) => ({ default: m.PrototypeV3 }))),
}

export default function PrototypePage() {
  const { name } = useParams<{ name: string }>()
  const Prototype = name ? PROTOTYPES[name] : undefined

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
          <p className="text-foreground/60">Prototype &ldquo;{name}&rdquo; not found.</p>
          <Link to="/" className="text-sm text-foreground/70 hover:text-foreground underline">
            Back to Hub
          </Link>
        </div>
      )}
    </div>
  )
}
