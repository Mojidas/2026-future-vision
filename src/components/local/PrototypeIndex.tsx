import { Link } from 'react-router'
import { Button } from 'gts-central-library'
import type { projects as projectCollection } from '@content'

type Project = (typeof projectCollection)[number]

const STAGE_LABELS = {
  backlog: 'Backlog',
  'kicked-off': 'Kicked off',
  'concept-freeze': 'Concept Freeze',
} as const

const PRIORITY_CLASSES = {
  High: 'bg-rose-100 text-rose-700',
  Medium: 'bg-amber-100 text-amber-700',
  Low: 'bg-sky-100 text-sky-700',
} as const

export default function PrototypeIndex({ projects }: { projects: Project[] }) {
  const ownerCount = new Set(projects.map((project) => project.owner)).size
  const activeStageCount = new Set(projects.map((project) => project.stage)).size

  return (
    <div className="space-y-6">
      <header className="border border-border bg-background p-8 ring-1 ring-ring/20 max-lg:p-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-foreground/40">adidas GTS</p>
            <h1 className="type-heading-lg text-3xl font-bold tracking-tight">Committed work</h1>
            <p className="mt-3 text-sm leading-6 text-foreground/70">
              Current project stream as a simple list. Open any project to see the working notes and attached
              resources for that initiative.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 max-sm:grid-cols-1">
            <div className="border border-border px-4 py-3">
              <p className="text-xs uppercase tracking-[0.14em] text-foreground/35">Owners</p>
              <p className="mt-2 text-2xl font-semibold text-foreground">{ownerCount}</p>
            </div>
            <div className="border border-border px-4 py-3">
              <p className="text-xs uppercase tracking-[0.14em] text-foreground/35">Projects</p>
              <p className="mt-2 text-2xl font-semibold text-foreground">{projects.length}</p>
            </div>
            <div className="border border-border px-4 py-3">
              <p className="text-xs uppercase tracking-[0.14em] text-foreground/35">Active stages</p>
              <p className="mt-2 text-2xl font-semibold text-foreground">{activeStageCount}</p>
            </div>
          </div>
        </div>
      </header>

      <section className="space-y-4">
        {projects.map((project) => (
          <article
            key={project.slug}
            className="group relative border border-border bg-background px-8 py-6 ring-1 ring-ring/20 transition-colors hover:bg-foreground/[0.02] max-lg:px-6"
          >
            <Link to={`/project/${project.slug}`} aria-label={`Open project ${project.title}`} className="absolute inset-0" />

            <div className="pointer-events-none relative z-10 flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="border border-border px-2.5 py-1 font-medium text-foreground/60">
                    {STAGE_LABELS[project.stage]}
                  </span>
                  {(project.statusLabels ?? []).map((label) => (
                    <span key={label} className="rounded-md bg-stone-100 px-2.5 py-1 font-medium text-stone-700">
                      {label}
                    </span>
                  ))}
                  {(project.assignees ?? []).map((assignee) => (
                    <span key={assignee} className="rounded-md bg-sky-100 px-2.5 py-1 font-medium text-sky-700">
                      {assignee}
                    </span>
                  ))}
                  {project.priority ? (
                    <span className={`rounded-md px-2.5 py-1 font-medium ${PRIORITY_CLASSES[project.priority]}`}>
                      {project.priority}
                    </span>
                  ) : null}
                  {project.note ? (
                    <span className="rounded-md border border-amber-200 bg-yellow-100 px-2.5 py-1 font-medium text-amber-900">
                      {project.note}
                    </span>
                  ) : null}
                </div>

                <h2 className="mt-4 text-xl font-semibold tracking-tight text-foreground">{project.title}</h2>
                <p className="mt-3 max-w-3xl text-sm leading-6 text-foreground/70">{project.description}</p>
                <p className="mt-4 text-sm text-foreground/55">{project.owner}</p>
              </div>

              <div className="pointer-events-auto relative z-20 lg:self-start">
                <Button variant="secondary-small" showArrow={false}>
                  Open
                </Button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
