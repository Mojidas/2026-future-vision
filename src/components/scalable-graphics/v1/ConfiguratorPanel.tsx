import type { ReactNode } from 'react'
import {
  defaultCubeConfig,
  type CubeConfig,
} from '../../../hooks/scalable-graphics/useCubeConfig'
import { ApplicationTypeSection } from './ApplicationTypeSection'
import { BaseColoursSection } from './BaseColoursSection'
import { CrestGraphicsSection } from './CrestGraphicsSection'
import { PersonalisationSection } from './PersonalisationSection'

const noop = () => {}

interface ConfiguratorPanelProps {
  config?: CubeConfig
  onUpdateConfig?: (partial: Partial<CubeConfig>) => void
  crestGraphicsContent?: ReactNode
}

export function ConfiguratorPanel({
  config: configProp,
  onUpdateConfig: onUpdateConfigProp,
  crestGraphicsContent,
}: ConfiguratorPanelProps) {
  const config = configProp ?? defaultCubeConfig
  const onUpdateConfig = onUpdateConfigProp ?? noop

  return (
    <div className="flex flex-col h-full">
      <h1 className="text-lg tracking-[0.12em] uppercase font-bold pb-3 border-b border-border">
        Tiro 26 Jersey Youth
      </h1>

      <div className="border-b border-border pb-3">
        <p className="text-xs text-foreground/60 pt-4">
          Style and Personalisation are shown together below.
        </p>
      </div>

      <div className="flex-1 py-4 space-y-6">
        <div>
          <h2 className="text-xs tracking-[0.18em] uppercase font-bold mb-3">
            Style
          </h2>
          <div className="space-y-6">
            <BaseColoursSection
              config={config}
              onUpdateConfig={onUpdateConfig}
            />
            {crestGraphicsContent ?? (
              <CrestGraphicsSection
                config={config}
                onUpdateConfig={onUpdateConfig}
              />
            )}
            <ApplicationTypeSection />
          </div>
        </div>

        <div>
          <h2 className="text-xs tracking-[0.18em] uppercase font-bold mb-3">
            Personalisation
          </h2>
          <PersonalisationSection
            config={config}
            onUpdateConfig={onUpdateConfig}
          />
        </div>
      </div>
    </div>
  )
}
