# Prototype Ideology

Each prototype version answers **one question**. Not two. Not a roadmap.

Examples of good one-question scopes:
- "Do semantic tokens survive a theme swap without markup changes?"
- "Does a two-column grid collapse gracefully at lg?"
- "Which button variant hierarchy feels right for a dense PLP?"

Examples of too-broad scopes:
- "Build the full PLP"
- "Test all GTS components"

## Why throwaway is fine

A prototype that gets deleted still has value — it ruled something out. The only waste is a prototype that nobody learns from because it tried to do too much.

## The path to production

Prototype → extract reusable piece → `src/components/local/` → propose to GTS library if broadly useful.

Don't productionize inside the prototype folder. Keep prototypes as exploration artifacts.
