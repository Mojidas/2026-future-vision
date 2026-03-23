import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { CubeConfig } from '../../../hooks/scalable-graphics/useCubeConfig'
import { ANCHOR_ORIGINS } from './ScaleControl'

interface CubeViewerProps {
  config?: CubeConfig
}

const defaultConfig: CubeConfig = {
  primaryColor: '#1a1f71',
  accentColor: '#c8102e',
  stripeColor: '#ffffff',
  playerName: '',
  playerNumber: '10',
  teamName: '',
  crestId: null,
  crestSvg: null,
  crestScale: 100,
  crestScaleMode: 'fixed',
  crestAnchor: 4,
  crestRect: {
    x: 0.075,
    y: 0.086,
    w: 0.225,
    h: 0.173,
  },
  crestCrop: {
    x: 0,
    y: 0,
    w: 1,
    h: 1,
  },
}

export function CubeViewer({ config: configProp }: CubeViewerProps) {
  const config = configProp ?? defaultConfig
  const {
    primaryColor,
    accentColor,
    stripeColor,
    playerName,
    playerNumber,
    teamName,
    crestSvg,
    crestScale,
    crestAnchor,
    crestRect,
  } = config

  const [rotation, setRotation] = useState({ x: -20, y: 35 })
  const [isDragging, setIsDragging] = useState(false)
  const [zoom, setZoom] = useState(1)
  const lastPos = useRef({ x: 0, y: 0 })
  const autoRotate = useRef(true)
  const animationFrame = useRef<number>(0)
  const sceneRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const animate = () => {
      if (autoRotate.current && !isDragging) {
        setRotation((prev) => ({ ...prev, y: prev.y + 0.15 }))
      }
      animationFrame.current = requestAnimationFrame(animate)
    }
    animationFrame.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame.current)
  }, [isDragging])

  const handlePointerDown = useCallback((event: React.PointerEvent) => {
    setIsDragging(true)
    autoRotate.current = false
    lastPos.current = { x: event.clientX, y: event.clientY }
    ;(event.target as HTMLElement).setPointerCapture(event.pointerId)
  }, [])

  const handlePointerMove = useCallback(
    (event: React.PointerEvent) => {
      if (!isDragging) return
      const dx = event.clientX - lastPos.current.x
      const dy = event.clientY - lastPos.current.y
      setRotation((prev) => ({
        x: Math.max(-60, Math.min(60, prev.x - dy * 0.4)),
        y: prev.y + dx * 0.4,
      }))
      lastPos.current = { x: event.clientX, y: event.clientY }
    },
    [isDragging],
  )

  const handlePointerUp = useCallback(() => {
    setIsDragging(false)
  }, [])

  useEffect(() => {
    const element = sceneRef.current
    if (!element) return
    const handleWheel = (event: WheelEvent) => {
      event.preventDefault()
      const delta = event.ctrlKey ? -event.deltaY * 0.01 : -event.deltaY * 0.003
      setZoom((prev) => Math.min(3, Math.max(0.3, prev + delta)))
    }
    element.addEventListener('wheel', handleWheel, { passive: false })
    return () => element.removeEventListener('wheel', handleWheel)
  }, [])

  const width = 160
  const height = 208
  const depth = 88
  const stripeAlpha = 'cc'

  const faces = useMemo(
    () => [
      {
        label: 'front',
        w: width,
        h: height,
        transform: `translateZ(${depth / 2}px)`,
        bg: primaryColor,
        content: (
          <>
            <div className="absolute right-3 top-2 bottom-2 flex gap-1.5">
              <div
                className="w-[3px] rounded-full"
                style={{ backgroundColor: stripeColor + stripeAlpha }}
              />
              <div
                className="w-[3px] rounded-full"
                style={{ backgroundColor: stripeColor + stripeAlpha }}
              />
              <div
                className="w-[3px] rounded-full"
                style={{ backgroundColor: stripeColor + stripeAlpha }}
              />
            </div>
            <div
              className="absolute left-3 bottom-6 w-12 h-2 rounded-sm"
              style={{ backgroundColor: accentColor }}
            />
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-3 rounded-b"
              style={{ backgroundColor: stripeColor + '33' }}
            />
            {teamName && (
              <span
                className="absolute top-8 left-1/2 -translate-x-1/2 text-[9px] tracking-[0.15em] uppercase text-center whitespace-nowrap select-none"
                style={{
                  color: stripeColor,
                  textShadow: '0 1px 2px rgba(0,0,0,0.4)',
                  maxWidth: width - 30,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {teamName}
              </span>
            )}
            {crestSvg && (
              <div
                className="absolute select-none pointer-events-none overflow-hidden"
                style={{
                  left: `${crestRect.x * 100}%`,
                  top: `${crestRect.y * 100}%`,
                  width: `${crestRect.w * 100}%`,
                  height: `${crestRect.h * 100}%`,
                }}
              >
                <div
                  className="w-full h-full"
                  style={{
                    filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.35))',
                    transition: 'transform 0.25s ease',
                    transform: `scale(${crestScale / 100})`,
                    transformOrigin: ANCHOR_ORIGINS[crestAnchor] ?? 'center center',
                  }}
                  dangerouslySetInnerHTML={{ __html: crestSvg }}
                />
              </div>
            )}
          </>
        ),
      },
      {
        label: 'back',
        w: width,
        h: height,
        transform: `rotateY(180deg) translateZ(${depth / 2}px)`,
        bg: primaryColor,
        content: (
          <>
            <div className="absolute right-3 top-2 bottom-2 flex gap-1.5">
              <div
                className="w-[3px] rounded-full"
                style={{ backgroundColor: stripeColor + stripeAlpha }}
              />
              <div
                className="w-[3px] rounded-full"
                style={{ backgroundColor: stripeColor + stripeAlpha }}
              />
              <div
                className="w-[3px] rounded-full"
                style={{ backgroundColor: stripeColor + stripeAlpha }}
              />
            </div>
            {playerNumber && (
              <span
                className="select-none absolute"
                style={{
                  color: stripeColor,
                  fontSize: playerNumber.length > 2 ? 28 : 36,
                  letterSpacing: '0.08em',
                  fontWeight: 700,
                  textShadow: '0 1px 3px rgba(0,0,0,0.3)',
                  top: '38%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                }}
              >
                {playerNumber}
              </span>
            )}
            {playerName && (
              <span
                className="absolute select-none text-center whitespace-nowrap"
                style={{
                  color: stripeColor,
                  fontSize: playerName.length > 10 ? 7 : 9,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  fontWeight: 700,
                  textShadow: '0 1px 2px rgba(0,0,0,0.4)',
                  top: playerNumber ? '55%' : '45%',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  maxWidth: width - 24,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {playerName}
              </span>
            )}
          </>
        ),
      },
      {
        label: 'left',
        w: depth,
        h: height,
        transform: `rotateY(-90deg) translateZ(${width / 2}px)`,
        bg: `color-mix(in srgb, ${primaryColor} 82%, black)`,
      },
      {
        label: 'right',
        w: depth,
        h: height,
        transform: `rotateY(90deg) translateZ(${width / 2}px)`,
        bg: `color-mix(in srgb, ${primaryColor} 82%, black)`,
      },
      {
        label: 'top',
        w: width,
        h: depth,
        transform: `rotateX(90deg) translateZ(${height / 2}px)`,
        bg: `color-mix(in srgb, ${primaryColor} 92%, white)`,
      },
      {
        label: 'bottom',
        w: width,
        h: depth,
        transform: `rotateX(-90deg) translateZ(${height / 2}px)`,
        bg: `color-mix(in srgb, ${primaryColor} 65%, black)`,
      },
    ],
    [
      width,
      height,
      depth,
      primaryColor,
      accentColor,
      stripeColor,
      playerName,
      playerNumber,
      teamName,
      crestSvg,
      crestRect,
      crestScale,
      crestAnchor,
    ],
  )

  return (
    <div
      className="relative w-full bg-[#f5f5f5] select-none overflow-hidden"
      style={{ aspectRatio: '1 / 1' }}
    >
      <div
        className="absolute inset-0 flex items-center justify-center cursor-grab active:cursor-grabbing"
        style={{ perspective: '800px' }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        ref={sceneRef}
      >
        <div
          style={{
            width: 0,
            height: 0,
            position: 'relative',
            transformStyle: 'preserve-3d',
            transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale(${zoom})`,
          }}
        >
          {faces.map((face) => (
            <div
              key={face.label}
              style={{
                position: 'absolute',
                width: face.w,
                height: face.h,
                left: -(face.w / 2),
                top: -(face.h / 2),
                background: face.bg,
                transform: face.transform,
                backfaceVisibility: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'background 0.3s ease',
              }}
            >
              {face.content}
            </div>
          ))}
        </div>
        <div
          className="absolute bottom-[18%] left-1/2 -translate-x-1/2"
          style={{
            width: width * 1.4,
            height: 24,
            background:
              'radial-gradient(ellipse, rgba(0,0,0,0.13) 0%, transparent 70%)',
          }}
        />
      </div>
    </div>
  )
}
