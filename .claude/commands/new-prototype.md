Create a new prototype version for a team member.

Usage: /new-prototype <username>
(defaults to "jonny" if no username given)

Steps:
1. Determine the username (from argument or default to "jonny").
2. Check existing folders in `src/prototypes/<username>/` to find the next version number (e.g. if v1, v2 exist, next is v3).
3. Create `src/prototypes/<username>/v<N>/index.tsx` with a starter component that exports `PrototypeV<N>`. Use GTS tokens and components.
4. Add a lazy import entry for `<username>/v<N>` in the `PROTOTYPES` map in `src/pages/PrototypePage.tsx`.
5. Create `content/prototypes/<username>/v<N>.md` with frontmatter: `name`, `description`, `status: draft`, `order: <N>`. Add a placeholder body describing what this version will explore.
6. Run `bun run lint` and `bun run build`. Fix any errors.
7. Summarize: which username and version were created, what files were changed.
