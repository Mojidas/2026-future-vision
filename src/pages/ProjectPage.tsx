import { Link, useParams } from 'react-router'
import { Button } from 'gts-central-library'
import { docs, projects, prototypes } from '@content'
import MarkdownBody from '../components/local/MarkdownBody'

const STATUS_LABELS = { ready: 'Ready', draft: 'Draft', archived: 'Archived' }
const STATUS_CLASSES = {
  ready: 'border-border text-foreground/80',
  draft: 'border-border text-foreground/55',
  archived: 'border-border text-foreground/40',
}

export default function ProjectPage() {
  const { slug } = useParams<{ slug: string }>()
  const project = projects.find((entry) => entry.slug === slug)

  if (!project) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <p className="text-foreground/60">Project &ldquo;{slug}&rdquo; not found.</p>
        <Link to="/" className="text-sm text-foreground/70 underline hover:text-foreground">
          Back to Home
        </Link>
      </div>
    )
  }

  const projectPrototypes = [...prototypes]
    .filter((prototype) => prototype.project === project.slug)
    .sort((a, b) => a.order - b.order)
  const projectDocs = [...docs]
    .filter((doc) => doc.project === project.slug)
    .sort((a, b) => a.order - b.order)

  return (
    <main className="space-y-6">
      <header className="border border-border bg-background p-8 ring-1 ring-ring/20 max-lg:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-foreground/40">Project</p>
            <h1 className="type-heading-lg text-3xl font-bold tracking-tight">{project.title}</h1>
            <p className="mt-3 text-sm leading-6 text-foreground/70">{project.description}</p>
          </div>

          <div className="grid grid-cols-3 gap-3 max-sm:grid-cols-1">
            <div className="border border-border px-4 py-3">
              <p className="text-xs uppercase tracking-[0.14em] text-foreground/35">Owner</p>
              <p className="mt-2 text-sm font-semibold text-foreground">{project.owner}</p>
            </div>
            <div className="border border-border px-4 py-3">
              <p className="text-xs uppercase tracking-[0.14em] text-foreground/35">Prototypes</p>
              <p className="mt-2 text-2xl font-semibold text-foreground">{projectPrototypes.length}</p>
            </div>
            <div className="border border-border px-4 py-3">
              <p className="text-xs uppercase tracking-[0.14em] text-foreground/35">Docs</p>
              <p className="mt-2 text-2xl font-semibold text-foreground">{projectDocs.length}</p>
            </div>
          </div>
        </div>
      </header>

      <article className="border border-border bg-background p-8 ring-1 ring-ring/20 max-lg:p-6">
        <MarkdownBody content={project.body} />
      </article>

      <section className="space-y-4">
        <header>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground/35">Prototypes</p>
        </header>
        <div className="border border-border bg-background ring-1 ring-ring/20">
          {(projectPrototypes.length > 0 ? projectPrototypes : []).map((prototype) => (
            <article
              key={prototype.slug}
              className="flex flex-col gap-5 border-b border-border px-8 py-6 last:border-b-0 max-lg:px-6 lg:flex-row lg:items-start lg:justify-between"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to={`/prototype/${prototype.slug}`}
                    className="text-lg font-semibold tracking-tight text-foreground hover:text-foreground/75"
                  >
                    {prototype.name}
                  </Link>
                  <span className={`border px-2 py-1 text-xs font-medium ${STATUS_CLASSES[prototype.status]}`}>
                    {STATUS_LABELS[prototype.status]}
                  </span>
                </div>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-foreground/70">{prototype.description}</p>
              </div>

              <div className="flex shrink-0 gap-3">
                <Link to={`/prototype/${prototype.slug}`}>
                  <Button variant="secondary-small" showArrow={false}>
                    View Notes
                  </Button>
                </Link>
                <Link to={`/prototype/${prototype.slug}/run`}>
                  <Button variant="primary-small" showArrow={false}>
                    Launch
                  </Button>
                </Link>
              </div>
            </article>
          ))}

          {projectPrototypes.length === 0 ? (
            <div className="px-8 py-6 text-sm text-foreground/55 max-lg:px-6">No prototypes attached yet.</div>
          ) : null}
        </div>
      </section>

      <section className="space-y-4">
        <header>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground/35">Documentation</p>
        </header>
        <div className="border border-border bg-background ring-1 ring-ring/20">
          {projectDocs.map((doc) => (
            <Link
              key={doc.slug}
              to={`/docs/${doc.slug}`}
              className="block border-b border-border px-8 py-5 transition-colors last:border-b-0 hover:bg-foreground/3 max-lg:px-6"
            >
              <p className="text-base font-semibold text-foreground">{doc.title}</p>
              {doc.description ? <p className="mt-2 text-sm text-foreground/65">{doc.description}</p> : null}
            </Link>
          ))}

          {projectDocs.length === 0 ? (
            <div className="px-8 py-6 text-sm text-foreground/55 max-lg:px-6">No documentation attached yet.</div>
          ) : null}
        </div>
      </section>
    </main>
  )
}
