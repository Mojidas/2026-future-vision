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
        name: s.string(),
        description: s.string(),
        status: s.enum(['draft', 'ready', 'archived']),
        order: s.number(),
        body: s.raw(),
      }),
    },
    docs: {
      name: 'Doc',
      pattern: 'docs/*.md',
      schema: s.object({
        slug: s.path().transform((p) => p.split('/').pop() ?? p),
        title: s.string(),
        description: s.string().optional(),
        order: s.number(),
        body: s.raw(),
      }),
    },
  },
})
