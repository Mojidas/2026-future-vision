import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Button } from 'gts-central-library'

export interface ArtworkRect {
  x: number
  y: number
  w: number
  h: number
}

type ResizeCorner = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'

interface ArtworkPositionModalProps {
  isOpen: boolean
  artworkRect: ArtworkRect
  artworkSvg?: string | null
  onClose: () => void
  onReplaceArtwork?: () => void
  onSave: (nextRect: ArtworkRect) => void
}

interface InteractionState {
  mode: 'move' | 'resize'
  startPointerX: number
  startPointerY: number
  startRect: ArtworkRect
  corner?: ResizeCorner
}

const MIN_BOUNDS_SIZE = 0.07
const BOUNDS_MIN_X = 0.03
const BOUNDS_MIN_Y = 0.04
const BOUNDS_MAX_RIGHT = 0.24
const BOUNDS_MAX_BOTTOM = 0.24
const PRINTABLE_W_MM = 400
const PRINTABLE_H_MM = 400
const EDIT_ZONE_W = BOUNDS_MAX_RIGHT - BOUNDS_MIN_X
const EDIT_ZONE_H = BOUNDS_MAX_BOTTOM - BOUNDS_MIN_Y
const ABS_MAX_BOUNDS_W_MM = EDIT_ZONE_W * PRINTABLE_W_MM
const ABS_MAX_BOUNDS_H_MM = EDIT_ZONE_H * PRINTABLE_H_MM

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

const clampBoundsRect = (
  rect: ArtworkRect,
  mode: 'keep-size' | 'fit-size' = 'fit-size',
): ArtworkRect => {
  if (mode === 'keep-size') {
    const width = clamp(rect.w, MIN_BOUNDS_SIZE, EDIT_ZONE_W)
    const height = clamp(rect.h, MIN_BOUNDS_SIZE, EDIT_ZONE_H)
    const x = clamp(rect.x, BOUNDS_MIN_X, BOUNDS_MAX_RIGHT - width)
    const y = clamp(rect.y, BOUNDS_MIN_Y, BOUNDS_MAX_BOTTOM - height)
    return { x, y, w: width, h: height }
  }

  const x = clamp(rect.x, BOUNDS_MIN_X, BOUNDS_MAX_RIGHT - MIN_BOUNDS_SIZE)
  const y = clamp(rect.y, BOUNDS_MIN_Y, BOUNDS_MAX_BOTTOM - MIN_BOUNDS_SIZE)
  const width = clamp(rect.w, MIN_BOUNDS_SIZE, BOUNDS_MAX_RIGHT - x)
  const height = clamp(rect.h, MIN_BOUNDS_SIZE, BOUNDS_MAX_BOTTOM - y)
  return { x, y, w: width, h: height }
}

const formatMm = (value: number) => `${Math.round(value)} mm`

const toDisplayRect = (rect: ArtworkRect) => ({
  x: (rect.x - BOUNDS_MIN_X) / EDIT_ZONE_W,
  y: (rect.y - BOUNDS_MIN_Y) / EDIT_ZONE_H,
  w: rect.w / EDIT_ZONE_W,
  h: rect.h / EDIT_ZONE_H,
})

const calculateResize = (
  corner: ResizeCorner,
  startRect: ArtworkRect,
  dx: number,
) => {
  const ratio = startRect.w / startRect.h || 1
  const widthDelta = corner.includes('left') ? -dx : dx
  const nextW = startRect.w + widthDelta
  const nextH = nextW / ratio

  if (corner === 'top-left') {
    return {
      x: startRect.x + (startRect.w - nextW),
      y: startRect.y + (startRect.h - nextH),
      w: nextW,
      h: nextH,
    }
  }

  if (corner === 'top-right') {
    return {
      x: startRect.x,
      y: startRect.y + (startRect.h - nextH),
      w: nextW,
      h: nextH,
    }
  }

  if (corner === 'bottom-left') {
    return {
      x: startRect.x + (startRect.w - nextW),
      y: startRect.y,
      w: nextW,
      h: nextH,
    }
  }

  return {
    x: startRect.x,
    y: startRect.y,
    w: nextW,
    h: nextH,
  }
}

export function ArtworkPositionModal(props: ArtworkPositionModalProps) {
  if (!props.isOpen) return null
  return <ArtworkPositionModalOpen {...props} />
}

function ArtworkPositionModalOpen({
  artworkRect,
  artworkSvg,
  onClose,
  onReplaceArtwork,
  onSave,
}: ArtworkPositionModalProps) {
  const [draftRect, setDraftRect] = useState<ArtworkRect>(artworkRect)
  const [interaction, setInteraction] = useState<InteractionState | null>(null)
  const [activeField, setActiveField] = useState<null | 'x' | 'y' | 'w' | 'h'>(
    null,
  )
  const [fieldDraft, setFieldDraft] = useState('')
  const canvasRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      const isArrow =
        event.key === 'ArrowUp' ||
        event.key === 'ArrowDown' ||
        event.key === 'ArrowLeft' ||
        event.key === 'ArrowRight'

      if (!isArrow) return
      event.preventDefault()

      const step = event.shiftKey ? 0.006 : 0.002
      setDraftRect((prev) => {
        if (event.key === 'ArrowUp') {
          return clampBoundsRect({ ...prev, y: prev.y - step }, 'keep-size')
        }
        if (event.key === 'ArrowDown') {
          return clampBoundsRect({ ...prev, y: prev.y + step }, 'keep-size')
        }
        if (event.key === 'ArrowLeft') {
          return clampBoundsRect({ ...prev, x: prev.x - step }, 'keep-size')
        }
        return clampBoundsRect({ ...prev, x: prev.x + step }, 'keep-size')
      })
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  const startInteraction =
    (mode: 'move' | 'resize', corner?: ResizeCorner) =>
    (
      event: React.PointerEvent<HTMLDivElement> | React.PointerEvent<HTMLButtonElement>,
    ) => {
      event.preventDefault()
      event.stopPropagation()
      event.currentTarget.setPointerCapture(event.pointerId)
      setInteraction({
        mode,
        corner,
        startPointerX: event.clientX,
        startPointerY: event.clientY,
        startRect: draftRect,
      })
    }

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!interaction || !canvasRef.current) return

    const canvas = canvasRef.current.getBoundingClientRect()
    const dx = ((event.clientX - interaction.startPointerX) / canvas.width) * EDIT_ZONE_W
    const dy = ((event.clientY - interaction.startPointerY) / canvas.height) * EDIT_ZONE_H

    if (interaction.mode === 'move') {
      setDraftRect(
        clampBoundsRect(
          {
            ...interaction.startRect,
            x: interaction.startRect.x + dx,
            y: interaction.startRect.y + dy,
          },
          'keep-size',
        ),
      )
      return
    }

    if (!interaction.corner) return

    const resized = calculateResize(interaction.corner, interaction.startRect, dx)
    setDraftRect(clampBoundsRect(resized))
  }

  const stopInteraction = () => setInteraction(null)
  const displayRect = toDisplayRect(draftRect)

  const boundsWidthMm = Math.round(draftRect.w * PRINTABLE_W_MM)
  const boundsHeightMm = Math.round(draftRect.h * PRINTABLE_H_MM)
  const xMm = Math.round(draftRect.x * PRINTABLE_W_MM)
  const yMm = Math.round(draftRect.y * PRINTABLE_H_MM)

  const setRectByMm = (field: 'x' | 'y' | 'w' | 'h', mmValue: number) => {
    const value = Number.isNaN(mmValue) ? 0 : mmValue
    setDraftRect((prev) => {
      const next = { ...prev }
      const ratio = prev.w / prev.h || 1
      if (field === 'x') next.x = value / PRINTABLE_W_MM
      if (field === 'y') next.y = value / PRINTABLE_H_MM
      if (field === 'w') {
        next.w = value / PRINTABLE_W_MM
        next.h = next.w / ratio
      }
      if (field === 'h') {
        next.h = value / PRINTABLE_H_MM
        next.w = next.h * ratio
      }
      return clampBoundsRect(
        next,
        field === 'x' || field === 'y' ? 'keep-size' : 'fit-size',
      )
    })
  }

  const commitInput = (field: 'x' | 'y' | 'w' | 'h', raw: string) => {
    const parsed = Number(raw)
    if (Number.isNaN(parsed)) {
      setActiveField(null)
      setFieldDraft('')
      return
    }
    setRectByMm(field, parsed)
    setActiveField(null)
    setFieldDraft('')
  }

  const displayValue = (field: 'x' | 'y' | 'w' | 'h') => {
    if (activeField === field) return fieldDraft
    if (field === 'x') return String(xMm)
    if (field === 'y') return String(yMm)
    if (field === 'w') return String(boundsWidthMm)
    return String(boundsHeightMm)
  }

  const startEditing = (field: 'x' | 'y' | 'w' | 'h') => {
    setActiveField(field)
    setFieldDraft(displayValue(field))
  }

  const alignHorizontal = (alignment: 'left' | 'center' | 'right') => {
    setDraftRect((prev) => {
      if (alignment === 'left') {
        return clampBoundsRect({ ...prev, x: BOUNDS_MIN_X }, 'keep-size')
      }
      if (alignment === 'center') {
        const centeredX = BOUNDS_MIN_X + (EDIT_ZONE_W - prev.w) / 2
        return clampBoundsRect({ ...prev, x: centeredX }, 'keep-size')
      }
      return clampBoundsRect(
        { ...prev, x: BOUNDS_MAX_RIGHT - prev.w },
        'keep-size',
      )
    })
  }

  const alignVertical = (alignment: 'top' | 'middle' | 'bottom') => {
    setDraftRect((prev) => {
      if (alignment === 'top') {
        return clampBoundsRect({ ...prev, y: BOUNDS_MIN_Y }, 'keep-size')
      }
      if (alignment === 'middle') {
        const centeredY = BOUNDS_MIN_Y + (EDIT_ZONE_H - prev.h) / 2
        return clampBoundsRect({ ...prev, y: centeredY }, 'keep-size')
      }
      return clampBoundsRect(
        { ...prev, y: BOUNDS_MAX_BOTTOM - prev.h },
        'keep-size',
      )
    })
  }

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-5">
      <div className="absolute inset-0 bg-black/65" onClick={onClose} />

      <div className="relative w-full max-w-[980px] bg-[#f5f5f5] text-black border border-neutral-300">
        <div className="flex items-center justify-between border-b border-neutral-300 px-5 py-4">
          <div>
            <h2 className="text-sm tracking-[0.16em] uppercase font-bold">
              Artwork Position Editor
            </h2>
            <p className="text-xs text-neutral-600 mt-1">
              Edit outer bounds with precise X/Y/width/height values.
            </p>
            <p className="text-xs text-neutral-700 mt-1 font-medium">
              Max editable area: {formatMm(ABS_MAX_BOUNDS_W_MM)} x{' '}
              {formatMm(ABS_MAX_BOUNDS_H_MM)} (stretch to the edge)
            </p>
          </div>
          <button
            onClick={onClose}
            className="h-8 w-8 border border-neutral-300 text-lg leading-none hover:bg-neutral-100"
            aria-label="Close position editor"
          >
            ×
          </button>
        </div>

        <div className="grid grid-cols-[1fr_300px] max-md:grid-cols-1">
          <div className="p-5 border-r border-neutral-300 max-md:border-r-0 max-md:border-b">
            <div
              ref={canvasRef}
              className="relative mx-auto aspect-square w-full max-w-[620px] border border-border overflow-hidden"
              style={{ background: '#efefef' }}
              onPointerMove={handlePointerMove}
              onPointerUp={stopInteraction}
              onPointerCancel={stopInteraction}
            >
              <div className="absolute inset-4 border border-dashed border-neutral-400/50" />
              <div
                className="absolute inset-0 pointer-events-none opacity-50"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(0,0,0,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.08) 1px, transparent 1px)',
                  backgroundSize: '24px 24px',
                }}
              />

              <div
                className="absolute border-2 border-black/70 cursor-move"
                style={{
                  left: `${displayRect.x * 100}%`,
                  top: `${displayRect.y * 100}%`,
                  width: `${displayRect.w * 100}%`,
                  height: `${displayRect.h * 100}%`,
                }}
                onPointerDown={startInteraction('move')}
              >
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  {artworkSvg ? (
                    <div
                      className="h-full w-full"
                      dangerouslySetInnerHTML={{ __html: artworkSvg }}
                    />
                  ) : (
                    <div className="h-full w-full grid place-items-center">
                      <span className="text-[11px] tracking-[0.14em] uppercase text-neutral-600 text-center px-2">
                        No artwork selected
                      </span>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  className="absolute -left-2 -top-2 h-4 w-4 bg-white border border-black cursor-nwse-resize"
                  onPointerDown={startInteraction('resize', 'top-left')}
                  aria-label="Resize bounds from top left"
                />
                <button
                  type="button"
                  className="absolute -right-2 -top-2 h-4 w-4 bg-white border border-black cursor-nesw-resize"
                  onPointerDown={startInteraction('resize', 'top-right')}
                  aria-label="Resize bounds from top right"
                />
                <button
                  type="button"
                  className="absolute -left-2 -bottom-2 h-4 w-4 bg-white border border-black cursor-nesw-resize"
                  onPointerDown={startInteraction('resize', 'bottom-left')}
                  aria-label="Resize bounds from bottom left"
                />
                <button
                  type="button"
                  className="absolute -right-2 -bottom-2 h-4 w-4 bg-white border border-black cursor-nwse-resize"
                  onPointerDown={startInteraction('resize', 'bottom-right')}
                  aria-label="Resize bounds from bottom right"
                />
              </div>
            </div>
          </div>

          <aside className="p-5 space-y-4">
            <p className="text-[11px] text-neutral-600">
              Editor uses full canvas for precision, but values are applied to
              the jersey top-left crest area.
            </p>

            <div className="border border-neutral-300 p-3 space-y-2 bg-white">
              <p className="text-[11px] tracking-[0.15em] uppercase font-bold text-neutral-700">
                Alignment
              </p>
              <div>
                <p className="text-[11px] text-neutral-600 mb-1">Horizontal</p>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    className="border border-neutral-300 bg-white text-black px-2 py-1.5 text-xs hover:bg-neutral-100"
                    onClick={() => alignHorizontal('left')}
                  >
                    Left
                  </button>
                  <button
                    type="button"
                    className="border border-neutral-300 bg-white text-black px-2 py-1.5 text-xs hover:bg-neutral-100"
                    onClick={() => alignHorizontal('center')}
                  >
                    Center
                  </button>
                  <button
                    type="button"
                    className="border border-neutral-300 bg-white text-black px-2 py-1.5 text-xs hover:bg-neutral-100"
                    onClick={() => alignHorizontal('right')}
                  >
                    Right
                  </button>
                </div>
              </div>
              <div>
                <p className="text-[11px] text-neutral-600 mb-1">Vertical</p>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    className="border border-neutral-300 bg-white text-black px-2 py-1.5 text-xs hover:bg-neutral-100"
                    onClick={() => alignVertical('top')}
                  >
                    Top
                  </button>
                  <button
                    type="button"
                    className="border border-neutral-300 bg-white text-black px-2 py-1.5 text-xs hover:bg-neutral-100"
                    onClick={() => alignVertical('middle')}
                  >
                    Middle
                  </button>
                  <button
                    type="button"
                    className="border border-neutral-300 bg-white text-black px-2 py-1.5 text-xs hover:bg-neutral-100"
                    onClick={() => alignVertical('bottom')}
                  >
                    Bottom
                  </button>
                </div>
              </div>
            </div>

            <div className="border border-neutral-300 p-3 space-y-2 bg-white">
              <p className="text-[11px] tracking-[0.15em] uppercase font-bold text-neutral-700">
                Numeric Controls (mm)
              </p>
              <div className="grid grid-cols-2 gap-2">
                <label className="text-[11px] text-neutral-700">
                  X
                  <input
                    type="number"
                    className="mt-1 w-full border border-neutral-300 bg-white text-black px-2 py-1 text-xs"
                    value={displayValue('x')}
                    onFocus={() => startEditing('x')}
                    onChange={(event) => setFieldDraft(event.target.value)}
                    onBlur={() => commitInput('x', displayValue('x'))}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter') {
                        commitInput('x', displayValue('x'))
                      }
                    }}
                  />
                </label>
                <label className="text-[11px] text-neutral-700">
                  Y
                  <input
                    type="number"
                    className="mt-1 w-full border border-neutral-300 bg-white text-black px-2 py-1 text-xs"
                    value={displayValue('y')}
                    onFocus={() => startEditing('y')}
                    onChange={(event) => setFieldDraft(event.target.value)}
                    onBlur={() => commitInput('y', displayValue('y'))}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter') {
                        commitInput('y', displayValue('y'))
                      }
                    }}
                  />
                </label>
                <label className="text-[11px] text-neutral-700">
                  Width
                  <input
                    type="number"
                    className="mt-1 w-full border border-neutral-300 bg-white text-black px-2 py-1 text-xs"
                    value={displayValue('w')}
                    onFocus={() => startEditing('w')}
                    onChange={(event) => setFieldDraft(event.target.value)}
                    onBlur={() => commitInput('w', displayValue('w'))}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter') {
                        commitInput('w', displayValue('w'))
                      }
                    }}
                  />
                </label>
                <label className="text-[11px] text-neutral-700">
                  Height
                  <input
                    type="number"
                    className="mt-1 w-full border border-neutral-300 bg-white text-black px-2 py-1 text-xs"
                    value={displayValue('h')}
                    onFocus={() => startEditing('h')}
                    onChange={(event) => setFieldDraft(event.target.value)}
                    onBlur={() => commitInput('h', displayValue('h'))}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter') {
                        commitInput('h', displayValue('h'))
                      }
                    }}
                  />
                </label>
              </div>
            </div>
          </aside>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-neutral-300 px-5 py-4 bg-white">
          <Button variant="secondary-small" onClick={onReplaceArtwork}>
            Replace Artwork
          </Button>
          <Button
            variant="primary-small"
            onClick={() => onSave(clampBoundsRect(draftRect))}
          >
            Apply Position
          </Button>
        </div>
      </div>
    </div>,
    document.body,
  )
}
