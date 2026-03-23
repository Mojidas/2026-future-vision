import { Link } from 'react-router'
import { Button } from 'gts-central-library'
import type { projects as projectCollection, prototypes as prototypeCollection } from '@content'

type Prototype = (typeof prototypeCollection)[number]
type Project = (typeof projectCollection)[number]

export default function PrototypeIndex({
  projects,
  prototypes,
}: {
  projects: Project[]
  prototypes: Prototype[]
}) {
  const ownerCount = new Set(projects.map((project) => project.owner)).size
  const readyCount = prototypes.filter((prototype) => prototype.status === 'ready').length

  return (
    <div className="space-y-6">
      <header className="border border-border bg-background p-8 ring-1 ring-ring/20 max-lg:p-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-foreground/40">
              adidas GTS
            </p>
            <h1 className="type-heading-lg text-3xl font-bold tracking-tight">Prototype Playground</h1>
            <p className="mt-3 text-sm leading-6 text-foreground/70">
              Browse every project in this workspace. Open a project to see the prototypes and documentation attached
              to it.
            </p>
          </div>

          <div className="grid grid-cols-4 gap-3 max-sm:grid-cols-2">
            <div className="border border-border px-4 py-3">
              <p className="text-xs uppercase tracking-[0.14em] text-foreground/35">Owners</p>
              <p className="mt-2 text-2xl font-semibold text-foreground">{ownerCount}</p>
            </div>
            <div className="border border-border px-4 py-3">
              <p className="text-xs uppercase tracking-[0.14em] text-foreground/35">Projects</p>
              <p className="mt-2 text-2xl font-semibold text-foreground">{projects.length}</p>
            </div>
            <div className="border border-border px-4 py-3">
              <p className="text-xs uppercase tracking-[0.14em] text-foreground/35">Prototypes</p>
              <p className="mt-2 text-2xl font-semibold text-foreground">{prototypes.length}</p>
            </div>
            <div className="border border-border px-4 py-3">
              <p className="text-xs uppercase tracking-[0.14em] text-foreground/35">Ready</p>
              <p className="mt-2 text-2xl font-semibold text-foreground">{readyCount}</p>
            </div>
          </div>
        </div>
      </header>

      <section className="space-y-4">
        {projects.map((project) => (
          <section
            key={project.slug}
            className="border border-border bg-background ring-1 ring-ring/20 transition-colors hover:bg-foreground/[0.02]"
          >
            {(() => {
              const projectPrototypes = prototypes.filter((prototype) => prototype.project === project.slug)
              const readyVersions = projectPrototypes.filter((prototype) => prototype.status === 'ready').length

              return (
                <div className="flex flex-col gap-5 px-8 py-6 max-lg:px-6">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground/35">Project</p>
                    <h2 className="mt-2 text-xl font-semibold tracking-tight text-foreground">{project.title}</h2>
                    <p className="mt-3 max-w-2xl text-sm leading-6 text-foreground/70">{project.description}</p>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-foreground/55">
                      {project.owner} · {projectPrototypes.length} version{projectPrototypes.length === 1 ? '' : 's'}
                      {readyVersions > 0 ? ` · ${readyVersions} ready` : ''}
                    </p>

                    <Link to={`/project/${project.slug}`}>
                      <Button variant="primary-small" showArrow={false}>
                        Open project
                      </Button>
                    </Link>
                  </div>
                </div>
              )
            })()}
          </section>
        ))}
      </section>
    </div>
  )
}
