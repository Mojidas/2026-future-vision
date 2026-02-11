const quickChecks = [
  "Semantic colors and spacing feel right",
  "Hover and focus states are visible and consistent",
  "Desktop layout still reads clearly on mobile",
];

function App() {
  return (
    <div className="min-h-screen bg-muted text-foreground">
      <main className="mx-auto grid max-w-[1200px] grid-cols-[2fr_1fr] gap-8 px-10 py-10 max-lg:grid-cols-1 max-lg:px-6 max-lg:py-6">
        <section className="space-y-6">
          <header className="rounded-2xl border border-border bg-background p-8 ring-1 ring-ring/20 max-lg:p-6">
            <p className="text-sm font-medium tracking-[0.18em] text-foreground/70 uppercase">
              GTS Prototype Template
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight max-lg:text-3xl">
              Build, swap, and test UI ideas quickly
            </h1>
            <p className="mt-4 max-w-3xl text-base text-foreground/70">
              This starter keeps Tailwind v4 and GTS styles loaded globally so
              new experiments can focus on layout and interaction, not
              setup.
            </p>
          </header>

          <section className="rounded-2xl border border-border bg-background p-8 ring-1 ring-ring/20 max-lg:p-6">
            <div className="flex items-center justify-between gap-4 max-sm:flex-col max-sm:items-start">
              <h2 className="text-xl font-semibold tracking-tight">
                Prototype Workspace
              </h2>
              <div className="flex gap-3 max-sm:w-full max-sm:flex-col">
                <button
                  type="button"
                  className="border border-border bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-foreground/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Primary Action
                </button>
                <button
                  type="button"
                  className="border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Secondary Action
                </button>
              </div>
            </div>
            <div className="mt-6 grid min-h-[320px] place-items-center rounded-xl border border-dashed border-border bg-background/70 p-8 text-center">
              <p className="max-w-md text-base text-foreground/70">
                Drop any component idea here and iterate fast. Use semantic
                classes first (`bg-background`, `text-foreground`,
                `border-border`, `ring-ring`) for consistency.
              </p>
            </div>
          </section>
        </section>

        <aside className="space-y-6">
          <section className="rounded-2xl border border-border bg-background p-6 ring-1 ring-ring/20">
            <h3 className="text-lg font-semibold tracking-tight">Quick Checks</h3>
            <ul className="mt-4 space-y-3 text-sm text-foreground/75">
              {quickChecks.map((check) => (
                <li key={check} className="rounded-md border border-border p-3">
                  {check}
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-border bg-background p-6 ring-1 ring-ring/20">
            <h3 className="text-lg font-semibold tracking-tight">Start Here</h3>
            <ol className="mt-4 space-y-2 text-sm text-foreground/75">
              <li>1. Replace sections in `src/App.tsx` with your concept.</li>
              <li>2. Keep styling Tailwind-first with semantic GTS tokens.</li>
              <li>3. Run desktop pass first, then mobile refinements.</li>
            </ol>
          </section>
        </aside>
      </main>
    </div>
  );
}

export default App;
