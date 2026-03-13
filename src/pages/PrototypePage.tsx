import { lazy, Suspense } from 'react'
import { Link, useParams } from 'react-router'

const PROTOTYPES: Record<string, React.LazyExoticComponent<() => React.ReactElement>> = {
  v1: lazy(() => import('../prototypes/v1/index').then((m) => ({ default: m.PrototypeV1 }))),
  'product-grid': lazy(() => import('../prototypes/product-grid/index').then((m) => ({ default: m.PrototypeProductGrid }))),
  'size-selector': lazy(() => import('../prototypes/size-selector/index').then((m) => ({ default: m.PrototypeSizeSelector }))),
}

export default function PrototypePage() {
  const { name } = useParams<{ name: string }>()
  const Prototype = name ? PROTOTYPES[name] : undefined

  return (
    <div className="flex flex-col min-h-screen bg-muted text-foreground">
      <nav className="border-b border-border bg-background px-6 py-3 flex items-center gap-4">
        <Link to={name ? `/prototype/${name}` : '/'} className="text-sm text-foreground/70 hover:text-foreground transition-colors">
          ← Details
        </Link>
        {name && <span className="text-sm font-medium text-foreground/50">/</span>}
        {name && <span className="text-sm font-medium text-foreground capitalize">{name}</span>}
      </nav>
      <div className="flex-1">
        {Prototype ? (
          <Suspense fallback={
            <div className="flex items-center justify-center min-h-[400px] text-foreground/50 text-sm">
              Loading prototype...
            </div>
          }>
            <Prototype />
          </Suspense>
        ) : (
          <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
            <p className="text-foreground/60">Prototype &ldquo;{name}&rdquo; not found.</p>
            <Link to="/" className="text-sm text-foreground/70 hover:text-foreground underline">
              Back to Hub
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
