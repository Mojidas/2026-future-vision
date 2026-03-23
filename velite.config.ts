import { defineConfig, s } from 'velite'

export default defineConfig({
  collections: {
    home: {
      name: 'Home',
      pattern: 'index.md',
      schema: s.object({
        title: s.string(),
        body: s.raw(),
      }),
    },
    prototypes: {
      name: 'Prototype',
      pattern: 'prototypes/**/*.md',
      schema: s.object({
        slug: s.path().transform((p) => p.split('/').slice(-2).join('/')),
        project: s.string(),
        name: s.string(),
        date: s.string().optional(),
        description: s.string(),
        status: s.enum(['draft', 'ready', 'archived']),
        order: s.number(),
        body: s.raw(),
      }),
    },
    projects: {
      name: 'Project',
      pattern: 'projects/*.md',
      schema: s.object({
        slug: s.path().transform((p) => p.split('/').pop() ?? p),
        title: s.string(),
        owner: s.string(),
        description: s.string(),
        stage: s.enum(['backlog', 'kicked-off', 'concept-freeze']),
        order: s.number(),
        priority: s.enum(['High', 'Medium', 'Low']).optional(),
        statusLabels: s.array(s.string()).optional(),
        assignees: s.array(s.string()).optional(),
        note: s.string().optional(),
        body: s.raw(),
      }),
    },
    docs: {
      name: 'Doc',
      pattern: 'docs/*.md',
      schema: s.object({
        slug: s.path().transform((p) => p.split('/').pop() ?? p),
        project: s.string(),
        title: s.string(),
        date: s.string().optional(),
        description: s.string().optional(),
        order: s.number(),
        body: s.raw(),
      }),
    },
  },
})
