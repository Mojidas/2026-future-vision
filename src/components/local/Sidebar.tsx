import { NavLink, useLocation } from 'react-router'
import { useEffect } from 'react'
import { prototypes, docs } from '@content'

const sortedPrototypes = [...prototypes].sort((a, b) => a.order - b.order)

const prototypesByUser = sortedPrototypes.reduce<Record<string, typeof sortedPrototypes>>(
  (acc, p) => {
    const username = p.slug.split('/')[0]
    if (!acc[username]) acc[username] = []
    acc[username].push(p)
    return acc
  },
  {}
)
const sortedDocs = [...docs].sort((a, b) => a.order - b.order)

const STATUS_DOT: Record<string, string> = {
  ready: 'bg-foreground/60',
  draft: 'bg-foreground/25',
  archived: 'bg-foreground/15',
}

function NavItem({ to, children, onClick }: { to: string; children: React.ReactNode; onClick?: () => void }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `flex items-center gap-2 px-3 py-1.5 text-sm transition-colors ${
          isActive
            ? 'bg-primary text-primary-foreground font-medium'
            : 'text-foreground/60 hover:text-foreground hover:bg-foreground/5'
        }`
      }
    >
      {children}
    </NavLink>
  )
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="px-3 pt-5 pb-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-foreground/35 select-none">
      {children}
    </p>
  )
}

export default function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const location = useLocation()

  useEffect(() => {
    onClose()
  }, [location.pathname, onClose])

  return (
    <>
      <div
        role="button"
        tabIndex={-1}
        aria-hidden={!open}
        onClick={onClose}
        onKeyDown={(e) => e.key === 'Escape' && onClose()}
        className={`fixed inset-0 z-30 bg-foreground/40 transition-opacity md:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      <aside
        className={`fixed inset-y-0 left-0 w-56 flex flex-col border-r border-border bg-background overflow-y-auto z-40 transition-transform duration-200 ease-out md:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="px-3 py-5 border-b border-border">
          <NavLink to="/" className="block">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-foreground/40">
              adidas GTS
            </p>
            <p className="text-sm font-bold text-foreground mt-0.5">Men&apos;s Running</p>
          </NavLink>
        </div>

        <nav className="flex-1 py-2">
          <SectionLabel>Prototypes</SectionLabel>
          {Object.entries(prototypesByUser).map(([username, protos]) => (
            <div key={username}>
              <p className="px-3 pt-3 pb-1 text-xs font-medium text-foreground/30 select-none">
                {username}
              </p>
              {protos.map((p) => (
                <NavItem key={p.slug} to={`/prototype/${p.slug}`} onClick={onClose}>
                  <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${STATUS_DOT[p.status]}`} />
                  {p.name}
                </NavItem>
              ))}
            </div>
          ))}

          <SectionLabel>Documentation</SectionLabel>
          {sortedDocs.map((d) => (
            <NavItem key={d.slug} to={`/docs/${d.slug}`} onClick={onClose}>
              {d.title}
            </NavItem>
          ))}
        </nav>
      </aside>
    </>
  )
}
