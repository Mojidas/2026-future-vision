import { home } from '@content'
import MarkdownBody from '../components/local/MarkdownBody'

const page = home[0]

export default function HomePage() {
  return (
    <main className="max-w-[760px] px-10 py-10 max-lg:px-6 max-lg:py-6">
      <header className="mb-6">
        <p className="text-xs font-semibold tracking-[0.18em] uppercase text-foreground/40 mb-2">
          adidas GTS
        </p>
        <h1 className="type-heading-lg font-bold text-3xl tracking-tight">{page.title}</h1>
      </header>
      <article className="border border-border bg-background p-8 ring-1 ring-ring/20 max-lg:p-6">
        <MarkdownBody content={page.body} />
      </article>
    </main>
  )
}
