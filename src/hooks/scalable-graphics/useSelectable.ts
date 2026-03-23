import { useCallback, useState } from 'react'

export function useSelectable<T>(defaultValue: T | null = null) {
  const [selected, setSelected] = useState<T | null>(defaultValue)

  const isSelected = useCallback(
    (value: T) => selected === value,
    [selected],
  )

  return {
    selected,
    setSelected,
    isSelected,
  }
}
