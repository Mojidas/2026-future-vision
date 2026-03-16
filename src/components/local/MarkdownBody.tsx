import ReactMarkdown from 'react-markdown'
import type { Components } from 'react-markdown'

const components: Components = {
  h1: ({ children }) => (
    <h1 className="type-heading-lg font-bold text-3xl tracking-tight text-foreground mt-8 mb-4 first:mt-0">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="font-bold text-xl tracking-tight text-foreground mt-8 mb-3 first:mt-0 border-b border-border pb-2">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="font-semibold text-base text-foreground mt-6 mb-2">{children}</h3>
  ),
  p: ({ children }) => (
    <p className="text-sm text-foreground/80 leading-relaxed mb-4 last:mb-0">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="mb-4 space-y-1.5 pl-4">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="mb-4 space-y-1.5 pl-4 list-decimal">{children}</ol>
  ),
  li: ({ children }) => (
    <li className="text-sm text-foreground/80 leading-relaxed before:content-['–'] before:mr-2 before:text-foreground/40">
      {children}
    </li>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-foreground">{children}</strong>
  ),
  em: ({ children }) => (
    <em className="italic text-foreground/70">{children}</em>
  ),
  code: ({ children, className }) => {
    const isBlock = className?.includes('language-')
    if (isBlock) {
      return (
        <code className="block bg-muted border border-border px-4 py-3 text-xs font-mono text-foreground/80 overflow-x-auto">
          {children}
        </code>
      )
    }
    return (
      <code className="bg-muted border border-border px-1.5 py-0.5 text-xs font-mono text-foreground/80 rounded-none">
        {children}
      </code>
    )
  },
  pre: ({ children }) => (
    <pre className="mb-4 overflow-x-auto">{children}</pre>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-2 border-foreground/30 pl-4 mb-4 text-foreground/60 italic">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="border-border my-6" />,
  a: ({ href, children }) => (
    <a
      href={href}
      className="text-foreground underline underline-offset-2 hover:text-foreground/70 transition-colors"
    >
      {children}
    </a>
  ),
  table: ({ children }) => (
    <div className="mb-4 overflow-x-auto">
      <table className="w-full text-sm border-collapse">{children}</table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="border-b border-border">{children}</thead>
  ),
  th: ({ children }) => (
    <th className="text-left py-2 pr-4 font-semibold text-foreground text-xs uppercase tracking-wide">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="py-2 pr-4 text-foreground/70 border-b border-border/40">{children}</td>
  ),
}

interface MarkdownBodyProps {
  content: string
}

export default function MarkdownBody({ content }: MarkdownBodyProps) {
  return <ReactMarkdown components={components}>{content}</ReactMarkdown>
}
