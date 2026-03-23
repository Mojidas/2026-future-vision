import { useParams, Link } from 'react-router'
import { Button } from 'gts-central-library'
import { projects, prototypes } from '@content'
import MarkdownBody from '../components/local/MarkdownBody'
import { formatContentDate } from '../utils/formatContentDate'

const STATUS_LABELS = { ready: 'Ready', draft: 'Draft', archived: 'Archived' }
const STATUS_CLASSES = {
  ready: 'border-border text-foreground/80',
  draft: 'border-border text-foreground/50',
  archived: 'border-border text-foreground/40',
}

export default function PrototypeDetailPage() {
  const { username, name } = useParams<{ username: string; name: string }>()
  const prototype = prototypes.find((p) => p.slug === `${username}/${name}`)
  const project = prototype ? projects.find((entry) => entry.slug === prototype.project) : undefined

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

  const { slug, status, description, body } = prototype
  const formattedDate = formatContentDate(prototype.date)

  return (
    <main>
      <header className="border border-border bg-background p-8 ring-1 ring-ring/20 max-lg:p-6 mb-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-foreground/40 mb-2">
              Prototype
            </p>
            <h1 className="type-heading-lg font-bold text-3xl tracking-tight">
              {prototype.name}
            </h1>
            <p className="mt-3 text-sm text-foreground/70">{description}</p>
            {project ? (
              <div className="mt-4 flex flex-wrap gap-3 text-xs text-foreground/55">
                <span className="border border-border px-2 py-1">Project: {project.title}</span>
                <span className="border border-border px-2 py-1">Owner: {project.owner}</span>
                {formattedDate ? (
                  <span className="border border-border px-2 py-1">Added: {formattedDate}</span>
                ) : null}
              </div>
            ) : null}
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
  )
}
