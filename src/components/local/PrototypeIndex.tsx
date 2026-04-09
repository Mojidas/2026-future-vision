import { Link } from 'react-router'
import type { prototypes as prototypeCollection } from '@content'

type Prototype = (typeof prototypeCollection)[number]

export default function PrototypeIndex({ flows }: { flows: Prototype[] }) {
  return (
    <div className="space-y-6">
      <header className="border border-border bg-background p-8 ring-1 ring-ring/20 max-lg:p-6">
        <div className="max-w-2xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-foreground/40">adidas GTS</p>
          <h1 className="type-heading-lg text-3xl font-bold tracking-tight">2026 Future Vision</h1>
          <p className="mt-3 text-sm leading-6 text-foreground/70">
            Prototype workspace exploring future vision concepts for 2026. Each flow represents a distinct product experience designed to support the funding pitch.
          </p>
        </div>
      </header>

      <section className="space-y-4">
        {flows.map((flow) => {
          const num = flow.name.match(/^Flow (\d+)/)?.[1]
          const title = flow.name.replace(/^Flow \d+ — /, '')
          return (
            <Link
              key={flow.slug}
              to={`/prototype/${flow.slug}`}
              className="group flex items-start gap-6 border border-border bg-background px-8 py-6 ring-1 ring-ring/20 transition-colors hover:bg-foreground/[0.04] hover:border-foreground/20 max-lg:px-6"
            >
              {num && (
                <span className="shrink-0 text-2xl font-bold text-foreground/20 leading-none mt-0.5 w-6 text-right">
                  {num}
                </span>
              )}
              <div className="min-w-0">
                <h2 className="text-xl font-semibold tracking-tight text-foreground">{title}</h2>
                <p className="mt-3 max-w-3xl text-sm leading-6 text-foreground/70">{flow.description}</p>
              </div>
            </Link>
          )
        })}
      </section>
    </div>
  )
}
