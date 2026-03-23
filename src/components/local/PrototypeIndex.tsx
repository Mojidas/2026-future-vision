import { Link } from 'react-router'
import type { projects as projectCollection } from '@content'

type Project = (typeof projectCollection)[number]

export default function PrototypeIndex({ projects }: { projects: Project[] }) {
  return (
    <div className="space-y-6">
      <header className="border border-border bg-background p-8 ring-1 ring-ring/20 max-lg:p-6">
        <div className="max-w-2xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-foreground/40">adidas GTS</p>
          <h1 className="type-heading-lg text-3xl font-bold tracking-tight">Committed work</h1>
          <p className="mt-3 text-sm leading-6 text-foreground/70">
            Current project stream as a simple list. Open any project to see the working notes and attached
            resources for that initiative.
          </p>
        </div>
      </header>

      <section className="space-y-4">
        {projects.map((project) => (
          <article
            key={project.slug}
            className="group relative border border-border bg-background px-8 py-6 ring-1 ring-ring/20 transition-colors hover:bg-foreground/[0.02] max-lg:px-6"
          >
            <Link to={`/project/${project.slug}`} aria-label={`Open project ${project.title}`} className="absolute inset-0" />

            <div className="relative z-10 min-w-0">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">{project.title}</h2>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-foreground/70">{project.description}</p>
              <p className="mt-4 text-sm text-foreground/55">
                {[
                  project.owner,
                  project.priority ? `${project.priority} priority` : null,
                  project.note ?? null,
                ]
                  .filter(Boolean)
                  .join(' · ')}
              </p>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
