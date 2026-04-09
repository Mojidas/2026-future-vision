import { useParams, Link } from 'react-router'
import { Button } from 'gts-central-library'
import { prototypes } from '@content'
import MarkdownBody from '../components/local/MarkdownBody'

export default function PrototypeDetailPage() {
  const { name } = useParams<{ name: string }>()
  const prototype = prototypes.find((p) => p.slug === name)

  if (!prototype) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <p className="text-foreground/60">Prototype &ldquo;{name}&rdquo; not found.</p>
        <Link to="/" className="text-sm text-foreground/70 hover:text-foreground underline">
          Back to Home
        </Link>
      </div>
    )
  }

  const { slug, description, body } = prototype
  const flowLabel = prototype.name.match(/^(Flow \d+)/)?.[1]
  const flowTitle = prototype.name.replace(/^Flow \d+ — /, '')

  return (
    <main>
      <header className="border border-border bg-background p-8 ring-1 ring-ring/20 max-lg:p-6 mb-6">
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-foreground/40 mb-2">
            {flowLabel ?? 'Flow'}
          </p>
          <h1 className="type-heading-lg font-bold text-3xl tracking-tight">
            {flowTitle}
          </h1>
          <p className="mt-3 text-sm text-foreground/70">{description}</p>
        </div>
        <div className="mt-6">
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
  )
}
