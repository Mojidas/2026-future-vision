import type { CubeConfig } from '../../../hooks/scalable-graphics/useCubeConfig'
import { CollapsibleSection } from './CollapsibleSection'

const primarySwatches = [
  { name: 'Navy', value: '#1a1f71' },
  { name: 'Black', value: '#111111' },
  { name: 'White', value: '#f5f5f5' },
  { name: 'Red', value: '#c8102e' },
  { name: 'Royal Blue', value: '#0057b8' },
  { name: 'Forest', value: '#1a6b3c' },
  { name: 'Gold', value: '#c5a44e' },
  { name: 'Orange', value: '#e35205' },
  { name: 'Purple', value: '#5c2d91' },
  { name: 'Sky', value: '#6cace4' },
]

const accentSwatches = [
  { name: 'Red', value: '#c8102e' },
  { name: 'White', value: '#ffffff' },
  { name: 'Gold', value: '#c5a44e' },
  { name: 'Black', value: '#111111' },
  { name: 'Navy', value: '#1a1f71' },
  { name: 'Orange', value: '#e35205' },
]

const stripeSwatches = [
  { name: 'White', value: '#ffffff' },
  { name: 'Gold', value: '#c5a44e' },
  { name: 'Red', value: '#c8102e' },
  { name: 'Black', value: '#111111' },
  { name: 'Navy', value: '#1a1f71' },
  { name: 'Sky', value: '#6cace4' },
]

interface SwatchRowProps {
  label: string
  swatches: { name: string; value: string }[]
  selected: string
  onChange: (value: string) => void
}

function SwatchRow({ label, swatches, selected, onChange }: SwatchRowProps) {
  return (
    <div className="mb-4">
      <p className="text-[10px] tracking-[0.15em] uppercase font-bold mb-2">
        {label}
      </p>
      <div className="flex flex-wrap gap-2">
        {swatches.map((swatch) => (
          <button
            key={swatch.value}
            title={swatch.name}
            onClick={() => onChange(swatch.value)}
            className="w-8 h-8 rounded-full border-2 transition-all"
            style={{
              backgroundColor: swatch.value,
              borderColor:
                selected === swatch.value ? '#000' : 'rgba(0,0,0,0.12)',
              boxShadow:
                selected === swatch.value
                  ? '0 0 0 1px #fff, 0 0 0 3px #000'
                  : 'none',
            }}
          />
        ))}
      </div>
    </div>
  )
}

interface BaseColoursSectionProps {
  config: CubeConfig
  onUpdateConfig: (partial: Partial<CubeConfig>) => void
}

export function BaseColoursSection({
  config,
  onUpdateConfig,
}: BaseColoursSectionProps) {
  return (
    <section>
      <CollapsibleSection title="Base Colours" defaultOpen>
        <SwatchRow
          label="Primary Colour"
          swatches={primarySwatches}
          selected={config.primaryColor}
          onChange={(value) => onUpdateConfig({ primaryColor: value })}
        />
        <SwatchRow
          label="Accent Colour"
          swatches={accentSwatches}
          selected={config.accentColor}
          onChange={(value) => onUpdateConfig({ accentColor: value })}
        />
        <SwatchRow
          label="3-Stripes Colour"
          swatches={stripeSwatches}
          selected={config.stripeColor}
          onChange={(value) => onUpdateConfig({ stripeColor: value })}
        />
      </CollapsibleSection>
    </section>
  )
}
