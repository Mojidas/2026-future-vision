import { useCallback, useState } from 'react'

export interface CubeConfig {
  primaryColor: string
  accentColor: string
  stripeColor: string
  playerName: string
  playerNumber: string
  teamName: string
  crestId: string | null
  crestSvg: string | null
  crestScale: number
  crestScaleMode: 'fixed' | 'proportional'
  crestAnchor: number
  crestRect: {
    x: number
    y: number
    w: number
    h: number
  }
  crestCrop: {
    x: number
    y: number
    w: number
    h: number
  }
}

export const defaultCubeConfig: CubeConfig = {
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

export function useCubeConfig(initialOverrides?: Partial<CubeConfig>) {
  const [config, setConfig] = useState<CubeConfig>(() =>
    initialOverrides ? { ...defaultCubeConfig, ...initialOverrides } : defaultCubeConfig,
  )

  const updateConfig = useCallback((partial: Partial<CubeConfig>) => {
    setConfig((prev) => ({ ...prev, ...partial }))
  }, [])

  return { config, updateConfig }
}
