import { Suspense, useState, useCallback } from 'react'
import { Outlet } from 'react-router'
import Sidebar from './Sidebar.tsx'
import { MenuIcon } from './MenuIcon.tsx'
import { useIsMobile } from '../../hooks/useIsMobile'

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
        <span className="text-sm font-bold text-foreground">Prototype Playground</span>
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
