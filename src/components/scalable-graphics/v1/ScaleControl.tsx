import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import svgPaths from '../../../assets/scalable-graphics/svg-11m21opqih'

const ANCHOR_ORIGINS: Record<number, string> = {
  0: 'top left',
  1: 'top center',
  2: 'top right',
  3: 'center left',
  4: 'center center',
  5: 'center right',
  6: 'bottom left',
  7: 'bottom center',
  8: 'bottom right',
}

const ANCHOR_LABELS: Record<number, string> = {
  0: 'Top Left',
  1: 'Top Center',
  2: 'Top Right',
  3: 'Center Left',
  4: 'Center',
  5: 'Center Right',
  6: 'Bottom Left',
  7: 'Bottom Center',
  8: 'Bottom Right',
}

const scalePresets = [
  { label: '25%', value: 25 },
  { label: '50%', value: 50 },
  { label: '75%', value: 75 },
  { label: '100%', value: 100 },
  { label: '125%', value: 125 },
  { label: '150%', value: 150 },
  { label: '200%', value: 200 },
  { label: '300%', value: 300 },
]

const BASE_W_MM = 7.0
const BASE_H_MM = 7.0

export type ScaleMode = 'fixed' | 'proportional'

interface ScaleControlProps {
  scale: number
  scaleMode: ScaleMode
  anchor: number
  onChangeScale: (scale: number) => void
  onChangeScaleMode: (mode: ScaleMode) => void
  onChangeAnchor: (anchor: number) => void
}

export function ScaleControl({
  scale,
  scaleMode,
  anchor,
  onChangeScale,
  onChangeScaleMode,
  onChangeAnchor,
}: ScaleControlProps) {
  const [popoverOpen, setPopoverOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [localValue, setLocalValue] = useState(String(scale))
  const [minSize, setMinSize] = useState('5.0')
  const [maxSize, setMaxSize] = useState('10.0')
  const dropdownRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const [panelPos, setPanelPos] = useState({
    top: 0,
    left: 0,
    width: 320,
  })

  useEffect(() => {
    setLocalValue(String(scale))
  }, [scale])

  useEffect(() => {
    if (!popoverOpen || !triggerRef.current) return

    const updatePosition = () => {
      if (!triggerRef.current) return
      const rect = triggerRef.current.getBoundingClientRect()
      const panelWidth = 320
      let left = rect.left
      if (left + panelWidth > window.innerWidth - 16) {
        left = window.innerWidth - panelWidth - 16
      }
      if (left < 16) left = 16
      setPanelPos({
        top: rect.bottom + 6,
        left,
        width: panelWidth,
      })
    }

    updatePosition()

    const scrollableParents: (HTMLElement | Window)[] = [window]
    let element: HTMLElement | null = triggerRef.current.parentElement
    while (element) {
      const style = getComputedStyle(element)
      if (/(auto|scroll)/.test(style.overflow + style.overflowY + style.overflowX)) {
        scrollableParents.push(element)
      }
      element = element.parentElement
    }

    scrollableParents.forEach((target) =>
      target.addEventListener('scroll', updatePosition, { passive: true }),
    )
    window.addEventListener('resize', updatePosition, { passive: true })

    return () => {
      scrollableParents.forEach((target) =>
        target.removeEventListener('scroll', updatePosition),
      )
      window.removeEventListener('resize', updatePosition)
    }
  }, [popoverOpen])

  useEffect(() => {
    if (!popoverOpen) return
    const handler = (event: MouseEvent) => {
      const target = event.target as Node
      if (
        panelRef.current &&
        !panelRef.current.contains(target) &&
        triggerRef.current &&
        !triggerRef.current.contains(target)
      ) {
        setPopoverOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [popoverOpen])

  useEffect(() => {
    if (!dropdownOpen) return
    const handler = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [dropdownOpen])

  useEffect(() => {
    if (!popoverOpen) return
    const handler = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPopoverOpen(false)
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [popoverOpen])

  const commitValue = () => {
    const number = parseInt(localValue)
    if (!Number.isNaN(number) && number >= 10 && number <= 500) {
      onChangeScale(number)
    } else {
      setLocalValue(String(scale))
    }
  }

  const computedW = ((scale / 100) * BASE_W_MM).toFixed(1)
  const computedH = ((scale / 100) * BASE_H_MM).toFixed(1)

  const commitMinSize = () => {
    const number = parseFloat(minSize)
    if (Number.isNaN(number) || number < 1) setMinSize('1.0')
    else if (number > parseFloat(maxSize)) setMinSize(maxSize)
    else setMinSize(number.toFixed(1))
  }

  const commitMaxSize = () => {
    const number = parseFloat(maxSize)
    if (Number.isNaN(number) || number < parseFloat(minSize)) setMaxSize(minSize)
    else if (number > 50) setMaxSize('50.0')
    else setMaxSize(number.toFixed(1))
  }

  const modeLabel =
    scaleMode === 'proportional' ? 'Scale with garment' : 'Fixed size'

  return (
    <div>
      <p className="text-xs tracking-[0.15em] uppercase font-bold mb-2">
        Size
      </p>

      <button
        ref={triggerRef}
        onClick={() => setPopoverOpen(!popoverOpen)}
        className={`w-full flex items-center gap-2 bg-[#f5f5f5] border px-3 py-2.5 text-left transition-colors ${
          popoverOpen
            ? 'border-foreground'
            : 'border-transparent hover:border-[#d3d7da]'
        }`}
      >
        <div className="grid grid-cols-3 gap-[2px] shrink-0 w-[18px] h-[18px]">
          {Array.from({ length: 9 }).map((_, index) => (
            <span
              key={index}
              className={`block rounded-full transition-all ${
                anchor === index
                  ? 'w-[4px] h-[4px] bg-[#2196f3]'
                  : 'w-[2px] h-[2px] bg-[#b3b3b3] m-[1px]'
              }`}
            />
          ))}
        </div>

        <span className="flex-1 flex items-center gap-1.5 text-[13px] text-foreground min-w-0">
          <span className="font-bold">{scale}%</span>
          <span className="text-[#999]">&middot;</span>
          <span className="text-[#767677] truncate">{modeLabel}</span>
          <span className="text-[#999]">&middot;</span>
          <span className="text-[#767677] truncate">
            {ANCHOR_LABELS[anchor]}
          </span>
        </span>

        <span
          className={`inline-block w-3 h-3 border-b border-r border-[#767677] rotate-45 transition-transform ${
            popoverOpen ? 'translate-y-[1px] rotate-[225deg]' : ''
          }`}
        />
      </button>

      {popoverOpen &&
        createPortal(
          <div
            ref={panelRef}
            className="fixed z-[9999] bg-white shadow-[0_8px_32px_rgba(0,0,0,0.18),0_1px_4px_rgba(0,0,0,0.08)] border border-[#e0e0e0]"
            style={{
              top: panelPos.top,
              left: panelPos.left,
              width: panelPos.width,
            }}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#e0e0e0]">
              <span className="text-[13px] tracking-[0.12em] uppercase font-bold">
                Edit Scale
              </span>
              <button
                onClick={() => setPopoverOpen(false)}
                className="p-0.5 hover:bg-[#f0f0f0] transition-colors"
              >
                <span className="block w-4 h-4 relative">
                  <span className="absolute inset-0 rotate-45 border-t border-[#767677]" />
                  <span className="absolute inset-0 -rotate-45 border-t border-[#767677]" />
                </span>
              </button>
            </div>

            <div className="px-4 py-4 space-y-4">
              <div>
                <p className="text-[10px] tracking-[0.15em] uppercase font-bold mb-1.5 text-[#767677]">
                  Scale
                </p>
                <div className="flex gap-2">
                  <div className="flex-1 flex items-center bg-[#f5f5f5] border border-transparent hover:border-[#d3d7da] focus-within:border-foreground transition-colors">
                    <input
                      type="text"
                      inputMode="numeric"
                      value={localValue}
                      onChange={(event) =>
                        setLocalValue(event.target.value.replace(/[^0-9]/g, ''))
                      }
                      onBlur={commitValue}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter') commitValue()
                        if (event.key === 'ArrowUp') {
                          event.preventDefault()
                          onChangeScale(Math.min(500, scale + 5))
                        }
                        if (event.key === 'ArrowDown') {
                          event.preventDefault()
                          onChangeScale(Math.max(10, scale - 5))
                        }
                      }}
                      className="w-full bg-transparent py-2 pl-3 pr-0 text-[13px] outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                    />
                    <span className="pr-2 text-[11px] text-[#767677] select-none">
                      %
                    </span>
                    <span className="border-l border-[#d3d7da] pl-2 pr-3 text-[11px] text-[#999] select-none whitespace-nowrap">
                      {computedW}&times;{computedH} cm
                    </span>
                  </div>

                  <div className="relative" ref={dropdownRef}>
                    <button
                      onClick={() => setDropdownOpen(!dropdownOpen)}
                      className="flex items-center gap-1.5 bg-[#f5f5f5] border border-transparent hover:border-[#d3d7da] px-3 py-2 transition-colors h-full"
                    >
                      <span
                        className={`inline-block w-3 h-3 border-b border-r border-[#767677] rotate-45 transition-transform ${
                          dropdownOpen ? 'translate-y-[1px] rotate-[225deg]' : ''
                        }`}
                      />
                    </button>

                    {dropdownOpen && (
                      <div className="absolute right-0 top-full mt-1.5 bg-[#2c2c2c] shadow-xl z-30 py-1.5 min-w-[120px]">
                        {scalePresets.map((preset) => (
                          <button
                            key={preset.value}
                            className={`w-full text-left px-4 py-1.5 text-[13px] flex items-center gap-2 transition-colors ${
                              scale === preset.value
                                ? 'text-white'
                                : 'text-[#b3b3b3] hover:text-white hover:bg-[#3a3a3a]'
                            }`}
                            onClick={() => {
                              onChangeScale(preset.value)
                              setDropdownOpen(false)
                            }}
                          >
                            {scale === preset.value && (
                              <svg
                                width="12"
                                height="12"
                                viewBox="0 0 12 12"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                className="shrink-0"
                              >
                                <path d="M2 6l3 3 5-5" />
                              </svg>
                            )}
                            <span className={scale === preset.value ? '' : 'pl-5'}>
                              {preset.label}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() =>
                    onChangeScaleMode(
                      scaleMode === 'fixed' ? 'proportional' : 'fixed',
                    )
                  }
                  className="flex gap-[8px] items-center cursor-pointer group"
                >
                  <div
                    className={`relative flex items-start shrink-0 transition-colors ${
                      scaleMode === 'proportional' ? 'bg-black' : 'bg-[#767677]'
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className={`absolute inset-0 pointer-events-none border border-solid transition-colors ${
                        scaleMode === 'proportional'
                          ? 'border-black'
                          : 'border-[#767677]'
                      }`}
                    />
                    <div className="flex items-start px-[2px] shrink-0">
                      <div className="relative shrink-0 size-[24px]">
                        <div
                          className={`absolute h-[10px] left-[5px] top-[7px] w-[14.83px] transition-opacity ${
                            scaleMode === 'proportional'
                              ? 'opacity-100'
                              : 'opacity-0'
                          }`}
                        >
                          <svg
                            className="absolute block size-full"
                            fill="none"
                            preserveAspectRatio="none"
                            viewBox="0 0 14.83 9.99999"
                          >
                            <path
                              clipRule="evenodd"
                              d={svgPaths.p2a71a600}
                              fill="white"
                              fillRule="evenodd"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div
                      className={`h-[24px] w-[28px] shrink-0 absolute top-0 transition-all ${
                        scaleMode === 'proportional'
                          ? 'left-[24px]'
                          : 'left-0'
                      }`}
                    >
                      <svg
                        className="absolute block size-full"
                        fill="none"
                        preserveAspectRatio="none"
                        viewBox="0 0 28 24"
                      >
                        <path d="M0 20H24V4H0V20Z" fill="white" />
                      </svg>
                    </div>
                    <div className="h-[24px] w-[28px] shrink-0" />
                  </div>
                  <span className="text-[13px] leading-[24px] text-black select-none whitespace-nowrap">
                    Scale with garment
                  </span>
                </button>

                {scaleMode === 'proportional' && (
                  <div className="mt-3 flex gap-2">
                    <div className="flex-1 flex items-center bg-[#f5f5f5] border border-transparent hover:border-[#d3d7da] focus-within:border-foreground transition-colors">
                      <span className="pl-3 text-[11px] text-[#999] select-none">
                        Min
                      </span>
                      <input
                        type="text"
                        inputMode="decimal"
                        value={minSize}
                        onChange={(event) =>
                          setMinSize(event.target.value.replace(/[^0-9.]/g, ''))
                        }
                        onBlur={commitMinSize}
                        onKeyDown={(event) => {
                          if (event.key === 'Enter') commitMinSize()
                        }}
                        className="w-full bg-transparent py-2 px-2 text-[13px] outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      />
                      <span className="pr-3 text-[11px] text-[#999] select-none">
                        cm
                      </span>
                    </div>
                    <div className="flex-1 flex items-center bg-[#f5f5f5] border border-transparent hover:border-[#d3d7da] focus-within:border-foreground transition-colors">
                      <span className="pl-3 text-[11px] text-[#999] select-none">
                        Max
                      </span>
                      <input
                        type="text"
                        inputMode="decimal"
                        value={maxSize}
                        onChange={(event) =>
                          setMaxSize(event.target.value.replace(/[^0-9.]/g, ''))
                        }
                        onBlur={commitMaxSize}
                        onKeyDown={(event) => {
                          if (event.key === 'Enter') commitMaxSize()
                        }}
                        className="w-full bg-transparent py-2 px-2 text-[13px] outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      />
                      <span className="pr-3 text-[11px] text-[#999] select-none">
                        cm
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <p className="text-[10px] tracking-[0.15em] uppercase font-bold mb-1.5 text-[#767677]">
                  Alignment
                </p>
                <div className="flex items-center gap-3">
                  <div className="grid grid-cols-3 gap-[3px] bg-[#f5f5f5] border border-[#e0e0e0] p-2 shrink-0">
                    {Array.from({ length: 9 }).map((_, index) => (
                      <button
                        key={index}
                        title={ANCHOR_LABELS[index]}
                        onClick={() => onChangeAnchor(index)}
                        className="w-[18px] h-[18px] flex items-center justify-center transition-colors hover:bg-[#e8e8e8]"
                      >
                        <span
                          className={`block rounded-full transition-all ${
                            anchor === index
                              ? 'w-[8px] h-[8px] bg-[#2196f3]'
                              : 'w-[4px] h-[4px] bg-[#b3b3b3]'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                  <span className="text-[12px] text-[#767677]">
                    {ANCHOR_LABELS[anchor]}
                  </span>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  )
}

export { ANCHOR_ORIGINS }
