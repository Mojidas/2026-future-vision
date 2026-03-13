import { Link, useParams } from 'react-router'
import { Button } from 'gts-central-library'
import { prototypes } from '@content'
import MarkdownBody from '../components/MarkdownBody'

const STATUS_LABELS = { ready: 'Ready', draft: 'Draft', archived: 'Archived' }
const STATUS_CLASSES = {
  ready: 'border-border text-foreground/80',
  draft: 'border-border text-foreground/50',
  archived: 'border-border text-foreground/40',
}

export default function PrototypeDetailPage() {
  const { name } = useParams<{ name: string }>()
  const prototype = prototypes.find((p) => p.slug === name)

  if (!prototype) {
    return (
      <div className="min-h-screen bg-muted text-foreground flex flex-col">
        <nav className="border-b border-border bg-background px-6 py-3 flex items-center gap-4">
          <Link to="/" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
            ← Hub
          </Link>
        </nav>
        <div className="flex flex-col items-center justify-center flex-1 gap-4">
          <p className="text-foreground/60">Prototype &ldquo;{name}&rdquo; not found.</p>
          <Link to="/" className="text-sm text-foreground/70 hover:text-foreground underline">
            Back to Hub
          </Link>
        </div>
      </div>
    )
  }

  const { slug, status, description, body } = prototype

  return (
    <div className="min-h-screen bg-muted text-foreground">
      <nav className="border-b border-border bg-background px-6 py-3 flex items-center gap-4">
        <Link to="/" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
          ← Hub
        </Link>
        <span className="text-sm font-medium text-foreground/50">/</span>
        <span className="text-sm font-medium text-foreground">{prototype.name}</span>
      </nav>

      <main className="mx-auto max-w-[800px] px-10 py-10 max-lg:px-6 max-lg:py-6">
        <header className="border border-border bg-background p-8 ring-1 ring-ring/20 max-lg:p-6 mb-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-foreground/50 mb-2">
                Prototype
              </p>
              <h1 className="type-heading-lg font-bold text-3xl tracking-tight">
                {prototype.name}
              </h1>
              <p className="mt-3 text-sm text-foreground/70">{description}</p>
            </div>
            <span className={`text-xs font-medium px-2 py-1 border shrink-0 ${STATUS_CLASSES[status]}`}>
              {STATUS_LABELS[status]}
            </span>
          </div>
          <div className="mt-6 pt-6 border-t border-border">
            <Link to={`/prototype/${slug}/run`}>
              <Button variant="primary-small" showArrow={false}>
                Launch Prototype →
              </Button>
            </Link>
          </div>
        </header>

        <article className="border border-border bg-background p-8 ring-1 ring-ring/20 max-lg:p-6">
          <MarkdownBody content={body} />
        </article>
      </main>
    </div>
  )
}
