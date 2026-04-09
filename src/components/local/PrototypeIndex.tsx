import { Link } from 'react-router'
import type { prototypes as prototypeCollection } from '@content'

type Prototype = (typeof prototypeCollection)[number]

const STATUS_CLASSES = {
  ready: 'text-foreground/80',
  draft: 'text-foreground/40',
  archived: 'text-foreground/30',
}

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
        {flows.map((flow) => (
          <article
            key={flow.slug}
            className="group relative border border-border bg-background px-8 py-6 ring-1 ring-ring/20 transition-colors hover:bg-foreground/[0.02] max-lg:px-6"
          >
            <Link
              to={`/prototype/${flow.slug}`}
              aria-label={`Open ${flow.name}`}
              className="absolute inset-0"
            />
            <div className="relative z-10 min-w-0">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">{flow.name}</h2>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-foreground/70">{flow.description}</p>
              <p className={`mt-4 text-xs uppercase tracking-[0.12em] ${STATUS_CLASSES[flow.status]}`}>
                {flow.status}
              </p>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
