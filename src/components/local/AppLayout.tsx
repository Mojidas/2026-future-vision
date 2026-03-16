import { Suspense, useState, useCallback, useEffect } from 'react'
import { Outlet } from 'react-router'
import Sidebar from './Sidebar'

const MOBILE_BREAKPOINT = 768

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < MOBILE_BREAKPOINT)

  useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    const handler = () => setIsMobile(mql.matches)
    handler()
    mql.addEventListener('change', handler)
    return () => mql.removeEventListener('change', handler)
  }, [])

  return isMobile
}

function MenuIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  )
}

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const onClose = useCallback(() => setSidebarOpen(false), [])
  const isMobile = useIsMobile()

  return (
    <div className="min-h-screen bg-muted text-foreground">
      {isMobile && (
      <header className="fixed top-0 left-0 right-0 z-20 flex items-center gap-3 h-14 px-4 border-b border-border bg-background">
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          className="p-2 -ml-2 text-foreground/80 hover:text-foreground hover:bg-foreground/5 rounded-md transition-colors"
          aria-label="Open menu"
        >
          <MenuIcon />
        </button>
        <span className="text-sm font-bold text-foreground">Men&apos;s Running</span>
      </header>
      )}

      <Sidebar open={sidebarOpen} onClose={onClose} />

      <div className={`md:pl-56 ${isMobile ? 'pt-14' : 'pt-0'}`}>
        <div className="max-w-[760px] mx-auto px-10 py-10 max-lg:px-6 max-lg:py-6">
          <Suspense fallback={
            <div className="flex items-center justify-center min-h-[400px] text-foreground/40 text-sm">
              Loading...
            </div>
          }>
            <Outlet />
          </Suspense>
        </div>
      </div>
    </div>
  )
}
