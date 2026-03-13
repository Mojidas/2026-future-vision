import { Link } from 'react-router'
import { prototypes, docs } from '@content'
import PrototypeCard from '../components/PrototypeCard'

export default function HubPage() {
  const sortedPrototypes = [...prototypes].sort((a, b) => a.order - b.order)
  const sortedDocs = [...docs].sort((a, b) => a.order - b.order)

  return (
    <div className="min-h-screen bg-muted text-foreground">
      <main className="mx-auto max-w-[1200px] px-10 py-10 max-lg:px-6 max-lg:py-6">
        <header className="border border-border bg-background p-8 ring-1 ring-ring/20 max-lg:p-6 mb-8">
          <p className="text-sm font-medium tracking-[0.18em] text-foreground/70 uppercase">
            GTS Project Template
          </p>
          <h1 className="type-heading-lg font-bold mt-3 text-4xl tracking-tight max-lg:text-3xl">
            Prototype Hub
          </h1>
          <p className="mt-4 max-w-3xl type-body-lg text-foreground/70">
            Launch any prototype below or browse the documentation.
          </p>
        </header>

        <section className="mb-8">
          <h2 className="type-body-lg font-bold mb-4 text-foreground">Prototypes</h2>
          {sortedPrototypes.length === 0 ? (
            <p className="text-foreground/60 text-sm">No prototypes yet. Add a <code>.md</code> file to <code>content/prototypes/</code>.</p>
          ) : (
            <div className="grid grid-cols-3 gap-6 max-lg:grid-cols-2 max-sm:grid-cols-1">
              {sortedPrototypes.map((prototype) => (
                <PrototypeCard key={prototype.slug} prototype={prototype} />
              ))}
            </div>
          )}
        </section>

        <section>
          <h2 className="type-body-lg font-bold mb-4 text-foreground">Documentation</h2>
          {sortedDocs.length === 0 ? (
            <p className="text-foreground/60 text-sm">No docs yet. Add a <code>.md</code> file to <code>content/docs/</code>.</p>
          ) : (
            <ul className="space-y-2">
              {sortedDocs.map((doc) => (
                <li key={doc.slug}>
                  <Link
                    to={`/docs/${doc.slug}`}
                    className="flex items-center gap-3 border border-border bg-background p-4 ring-1 ring-ring/20 hover:ring-ring/40 transition-all"
                  >
                    <span className="font-medium text-foreground">{doc.title}</span>
                    {doc.description && (
                      <span className="text-sm text-foreground/60">{doc.description}</span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  )
}
