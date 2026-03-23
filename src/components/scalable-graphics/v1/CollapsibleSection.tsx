import type { ReactNode } from 'react'
import { useDisclosure } from '../../../hooks/scalable-graphics/useDisclosure'

interface CollapsibleSectionProps {
  title: string
  children: ReactNode
  defaultOpen?: boolean
  icon?: ReactNode
}

export function CollapsibleSection({
  title,
  children,
  defaultOpen = false,
  icon,
}: CollapsibleSectionProps) {
  const { isOpen, toggle } = useDisclosure(defaultOpen)

  return (
    <div className="border-b border-border">
      <button
        className="flex w-full items-center justify-between px-0 py-4 text-left"
        onClick={toggle}
      >
        <span className="flex items-center gap-2 text-xs tracking-[0.18em] uppercase font-bold">
          {icon}
          {title}
        </span>
        <span className="inline-block w-3 h-3 border-b border-r border-current rotate-45 transition-transform">
          <span
            className={`block w-full h-full ${isOpen ? 'rotate-[135deg]' : ''}`}
          />
        </span>
      </button>
      {isOpen && <div className="pb-5">{children}</div>}
    </div>
  )
}
