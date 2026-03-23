import type { CubeConfig } from '../../../hooks/scalable-graphics/useCubeConfig'
import { useDisclosure } from '../../../hooks/scalable-graphics/useDisclosure'
import { CollapsibleSection } from './CollapsibleSection'

interface FieldInputProps {
  label: string
  value: string
  placeholder: string
  onChange: (value: string) => void
  maxLength?: number
}

function FieldInput({
  label,
  value,
  placeholder,
  onChange,
  maxLength = 20,
}: FieldInputProps) {
  const { isOpen, toggle } = useDisclosure(value.length > 0)

  return (
    <div className="border-b border-border">
      <button
        className="flex w-full items-center justify-between py-3.5 text-left hover:bg-gray-50 transition-colors"
        onClick={toggle}
      >
        <span className="text-xs tracking-[0.15em] uppercase font-bold">
          {label}
        </span>
        <span className="inline-block w-3 h-3 border-b border-r border-current rotate-45 transition-transform">
          <span
            className={`block w-full h-full ${isOpen ? 'rotate-[135deg]' : ''}`}
          />
        </span>
      </button>
      {isOpen && (
        <div className="pb-4">
          <input
            type="text"
            value={value}
            maxLength={maxLength}
            placeholder={placeholder}
            onChange={(event) => onChange(event.target.value)}
            className="w-full border border-border px-3 py-2 text-xs tracking-[0.06em] focus:outline-none focus:border-foreground transition-colors"
          />
          <p className="text-[10px] text-foreground/50 mt-1">
            {value.length}/{maxLength} characters
          </p>
        </div>
      )}
    </div>
  )
}

interface PersonalisationSectionProps {
  config: CubeConfig
  onUpdateConfig: (partial: Partial<CubeConfig>) => void
}

export function PersonalisationSection({
  config,
  onUpdateConfig,
}: PersonalisationSectionProps) {
  return (
    <section>
      <CollapsibleSection title="Personalisation">
        <FieldInput
          label="Team Name"
          value={config.teamName}
          placeholder="Enter team name"
          onChange={(value) => onUpdateConfig({ teamName: value })}
        />
        <FieldInput
          label="Player Name"
          value={config.playerName}
          placeholder="Enter player name"
          maxLength={16}
          onChange={(value) => onUpdateConfig({ playerName: value })}
        />
        <FieldInput
          label="Player Number"
          value={config.playerNumber}
          placeholder="e.g. 10"
          maxLength={3}
          onChange={(value) =>
            onUpdateConfig({ playerNumber: value.replace(/[^0-9]/g, '') })
          }
        />
      </CollapsibleSection>
    </section>
  )
}
