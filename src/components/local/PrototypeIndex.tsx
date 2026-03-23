import { Link } from 'react-router'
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
          <section key={project.slug} className="border border-border bg-background ring-1 ring-ring/20">
            <header className="border-b border-border px-8 py-5 max-lg:px-6">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground/35">Project</p>
                  <h2 className="mt-1 text-xl font-semibold tracking-tight text-foreground">{project.title}</h2>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-foreground/70">{project.description}</p>
                </div>
                <div className="shrink-0 border border-border px-3 py-2">
                  <p className="text-xs uppercase tracking-[0.14em] text-foreground/35">Owner</p>
                  <p className="mt-1 text-sm font-medium text-foreground">{project.owner}</p>
                </div>
              </div>
            </header>

            <div className="px-8 py-6 max-lg:px-6">
              <Link
                to={`/project/${project.slug}`}
                className="inline-flex items-center text-sm font-medium text-foreground underline-offset-4 hover:underline"
              >
                Open project
              </Link>
            </div>
          </section>
        ))}
      </section>
    </div>
  )
}
