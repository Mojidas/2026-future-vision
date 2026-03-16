import { Button } from "gts-central-library";

const quickChecks = [
  "Semantic colors and spacing feel right",
  "Hover and focus states are visible and consistent",
  "Desktop layout still reads clearly on mobile",
];

export function PrototypeV1() {
  return (
    <div className="min-h-screen bg-muted text-foreground">
      <main className="mx-auto grid max-w-[1200px] grid-cols-[2fr_1fr] gap-8 px-10 py-10 max-lg:grid-cols-1 max-lg:px-6 max-lg:py-6">
        <section className="space-y-6">
          <header className="border border-border bg-background p-8 ring-1 ring-ring/20 max-lg:p-6">
            <p className="text-sm font-medium tracking-[0.18em] text-foreground/70 uppercase">
              Men's Running Collection
            </p>
            <h1 className="type-heading-lg font-bold mt-3 text-4xl tracking-tight max-lg:text-3xl">
              Baseline layout v1
            </h1>
            <p className="mt-4 max-w-3xl text-base text-foreground/70">
              Reference layout for the PLP and PDP prototypes. Validates semantic
              tokens, two-column grid, and button variants before we build v2 and v3.
            </p>
          </header>

          <section className="border border-border bg-background p-8 ring-1 ring-ring/20 max-lg:p-6">
            <div className="flex items-center justify-between gap-4 max-sm:flex-col max-sm:items-start">
              <h2 className="type-body-lg font-bold">
                Layout Preview
              </h2>
              <div className="flex gap-3 max-sm:w-full max-sm:flex-col">
                <Button variant="primary-small" showArrow={false}>
                  View PLP
                </Button>
                <Button variant="secondary-small" showArrow={false}>
                  View PDP
                </Button>
              </div>
            </div>
            <div className="mt-6 grid min-h-[320px] place-items-center border border-dashed border-border bg-background/70 p-8 text-center">
              <p className="max-w-md text-base text-foreground/70">
                This two-column layout will carry into the product listing. Main
                content on the left, quick checks or filters on the right. Use
                semantic classes (`bg-background`, `text-foreground`,
                `border-border`, `ring-ring`) for consistency.
              </p>
            </div>
          </section>
        </section>

        <aside className="space-y-6">
          <section className="border border-border bg-background p-6 ring-1 ring-ring/20">
            <h3 className="text-lg font-semibold tracking-tight">Quick Checks</h3>
            <ul className="mt-4 space-y-3 text-sm text-foreground/75">
              {quickChecks.map((check) => (
                <li key={check} className="border border-border p-3">
                  {check}
                </li>
              ))}
            </ul>
          </section>

          <section className="border border-border bg-background p-6 ring-1 ring-ring/20">
            <h3 className="text-lg font-semibold tracking-tight">Next Steps</h3>
            <ol className="mt-4 space-y-2 text-sm text-foreground/75">
              <li>1. v2 — Product listing with filters and sort</li>
              <li>2. v3 — PDP size selection and size guide</li>
              <li>3. Run desktop pass first, then mobile refinements</li>
            </ol>
          </section>
        </aside>
      </main>
    </div>
  );
}
