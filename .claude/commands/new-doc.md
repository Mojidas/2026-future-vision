Create or update the Velite doc for a prototype version.

Usage: /new-doc v<N>

Steps:
1. Read the prototype component at `src/prototypes/v<N>/index.tsx` to understand what it does.
2. Create or update `content/prototypes/v<N>.md` with:
   - Frontmatter: `name`, `description`, `status`, `order`
   - **Overview** — what this prototype explores (the one question it is answering)
   - **What to look at** — specific areas, interactions, or comparisons for reviewers
   - **Questions to answer** — what feedback is needed
   - **Known limitations** — what is intentionally unfinished
3. Summarize the doc that was written.
