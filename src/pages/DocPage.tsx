import { useParams, Link } from 'react-router'
import { docs } from '@content'
import MarkdownBody from '../components/local/MarkdownBody'

export default function DocPage() {
  const { slug } = useParams<{ slug: string }>()
  const doc = docs.find((d) => d.slug === slug)

  if (!doc) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <p className="text-foreground/60">Doc &ldquo;{slug}&rdquo; not found.</p>
        <Link to="/" className="text-sm text-foreground/70 hover:text-foreground underline">
          Back to Home
        </Link>
      </div>
    )
  }

  return (
    <main className="max-w-[760px] px-10 py-10 max-lg:px-6 max-lg:py-6">
      <header className="mb-6">
        <p className="text-xs font-semibold tracking-[0.18em] uppercase text-foreground/40 mb-2">
          Documentation
        </p>
        <h1 className="type-heading-lg font-bold text-3xl tracking-tight">{doc.title}</h1>
        {doc.description && (
          <p className="mt-2 text-sm text-foreground/60">{doc.description}</p>
        )}
      </header>
      <article className="border border-border bg-background p-8 ring-1 ring-ring/20 max-lg:p-6">
        <MarkdownBody content={doc.body} />
      </article>
    </main>
  )
}
