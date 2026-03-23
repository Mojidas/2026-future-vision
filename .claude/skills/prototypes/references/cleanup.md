# Cleanup

## When to clean up

- A prototype's question has been answered and the learnings extracted
- A prototype is clearly superseded by a newer version
- The folder is causing confusion because it was a dead end

## How to archive (keep but de-emphasize)

Prefix the folder with `_`:
```
src/prototypes/_v<N>/
```

Update the Velite doc status to `archived`:
```md
status: archived
```

Remove the entry from the PROTOTYPES map in `PrototypePage.tsx` so the route no longer resolves.

## How to delete

Delete the folder, the Velite doc, and the PROTOTYPES map entry in one commit. Note in the commit message what the prototype was exploring and why it was removed.

Never silently delete — the git history is the record of what was tried.

## What not to clean up

Do not delete a prototype just because it is old. Delete it when it is actively confusing or taking up meaningful maintenance burden.
