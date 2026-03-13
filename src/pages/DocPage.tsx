import { Link, useParams } from 'react-router'
import { docs } from '@content'
import MarkdownBody from '../components/MarkdownBody'

export default function DocPage() {
  const { slug } = useParams<{ slug: string }>()
  const doc = docs.find((d) => d.slug === slug)

  return (
    <div className="min-h-screen bg-muted text-foreground">
      <nav className="border-b border-border bg-background px-6 py-3 flex items-center gap-4">
        <Link to="/" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
          ← Hub
        </Link>
        {doc && <span className="text-sm font-medium text-foreground/50">/</span>}
        {doc && <span className="text-sm font-medium text-foreground">{doc.title}</span>}
      </nav>
      <main className="mx-auto max-w-[800px] px-10 py-10 max-lg:px-6 max-lg:py-6">
        {doc ? (
          <>
            <header className="mb-6">
              <h1 className="type-heading-lg font-bold text-3xl tracking-tight">{doc.title}</h1>
              {doc.description && (
                <p className="mt-2 text-sm text-foreground/60">{doc.description}</p>
              )}
            </header>
            <article className="border border-border bg-background p-8 ring-1 ring-ring/20 max-lg:p-6">
              <MarkdownBody content={doc.body} />
            </article>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
            <p className="text-foreground/60">Doc &ldquo;{slug}&rdquo; not found.</p>
            <Link to="/" className="text-sm text-foreground/70 hover:text-foreground underline">
              Back to Hub
            </Link>
          </div>
        )}
      </main>
    </div>
  )
}
