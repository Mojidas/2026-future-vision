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
const STAGE_LABELS = {
  backlog: 'Backlog',
  'kicked-off': 'Kicked off',
  'concept-freeze': 'Concept Freeze',
}
const PRIORITY_CLASSES = {
  High: 'bg-rose-100 text-rose-700',
  Medium: 'bg-amber-100 text-amber-700',
  Low: 'bg-sky-100 text-sky-700',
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
  const projectResources = [
    ...projectPrototypes.map((prototype) => ({
      type: 'prototype' as const,
      slug: prototype.slug,
      title: prototype.name,
      description: prototype.description,
      order: prototype.order,
      status: prototype.status,
    })),
    ...projectDocs.map((doc) => ({
      type: 'doc' as const,
      slug: doc.slug,
      title: doc.title,
      description: doc.description,
      order: doc.order,
    })),
  ].sort((a, b) => b.order - a.order)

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
              <p className="text-xs uppercase tracking-[0.14em] text-foreground/35">Stage</p>
              <p className="mt-2 text-sm font-semibold text-foreground">{STAGE_LABELS[project.stage]}</p>
            </div>
            <div className="border border-border px-4 py-3">
              <p className="text-xs uppercase tracking-[0.14em] text-foreground/35">Resources</p>
              <p className="mt-2 text-2xl font-semibold text-foreground">{projectResources.length}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-6">
          {(project.statusLabels ?? []).map((label) => (
            <span key={label} className="border border-border bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700">
              {label}
            </span>
          ))}
          {(project.assignees ?? []).map((assignee) => (
            <span key={assignee} className="border border-border bg-sky-100 px-2.5 py-1 text-xs font-medium text-sky-700">
              {assignee}
            </span>
          ))}
          {project.priority ? (
            <span className={`border border-border px-2.5 py-1 text-xs font-medium ${PRIORITY_CLASSES[project.priority]}`}>
              {project.priority}
            </span>
          ) : null}
          {project.note ? (
            <span className="border border-amber-200 bg-yellow-100 px-2.5 py-1 text-xs font-medium text-amber-900">
              {project.note}
            </span>
          ) : null}
          {!project.statusLabels?.length && !project.assignees?.length && !project.priority && !project.note ? (
            <span className="text-sm text-foreground/50">No extra metadata attached.</span>
          ) : null}
        </div>
      </header>

      <article className="border border-border bg-background p-8 ring-1 ring-ring/20 max-lg:p-6">
        <MarkdownBody content={project.body} />
      </article>

      <section className="space-y-4">
        <header>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground/35">Resources</p>
        </header>
        <div className="border border-border bg-background ring-1 ring-ring/20">
          {projectResources.map((resource) => (
            <article
              key={`${resource.type}-${resource.slug}`}
              className="group relative flex flex-col gap-5 border-b border-border px-8 py-6 transition-colors last:border-b-0 hover:bg-foreground/3 max-lg:px-6 lg:flex-row lg:items-start lg:justify-between"
            >
              <Link
                to={resource.type === 'prototype' ? `/prototype/${resource.slug}` : `/docs/${resource.slug}`}
                aria-label={`Open ${resource.type === 'prototype' ? 'prototype' : 'doc'} ${resource.title}`}
                className="absolute inset-0"
              />

              <div className="pointer-events-none relative z-10 min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="border border-border px-2 py-1 text-xs font-medium text-foreground/55">
                    {resource.type === 'prototype' ? 'Prototype' : 'Doc'}
                  </span>
                  {resource.type === 'prototype' ? (
                    <span className={`border px-2 py-1 text-xs font-medium ${STATUS_CLASSES[resource.status]}`}>
                      {STATUS_LABELS[resource.status]}
                    </span>
                  ) : null}
                </div>

                <div className="mt-3">
                  <p className="text-lg font-semibold tracking-tight text-foreground transition-colors group-hover:text-foreground/75">
                    {resource.title}
                  </p>
                  {resource.description ? (
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-foreground/70">{resource.description}</p>
                  ) : null}
                </div>
              </div>

              <div className="relative z-20 flex shrink-0 gap-3 lg:self-center">
                {resource.type === 'prototype' ? (
                  <Link to={`/prototype/${resource.slug}/run`}>
                    <Button variant="primary-small" showArrow={false}>
                      Launch
                    </Button>
                  </Link>
                ) : null}
              </div>
            </article>
          ))}

          {projectResources.length === 0 ? (
            <div className="px-8 py-6 text-sm text-foreground/55 max-lg:px-6">No resources attached yet.</div>
          ) : null}
        </div>
      </section>
    </main>
  )
}
