import { defineConfig, s } from 'velite'

export default defineConfig({
  collections: {
    prototypes: {
      name: 'Prototype',
      pattern: 'prototypes/*.md',
      schema: s.object({
        slug: s.path().transform((p) => p.split('/').pop() ?? p),
        name: s.string(),
        description: s.string(),
        status: s.enum(['draft', 'ready', 'archived']),
        order: s.number(),
        body: s.raw(),
      }),
    },
  },
})
