import { PrototypeLayout } from '../../../components/scalable-graphics/PrototypeLayout'
import { ConfiguratorPanel } from '../../../components/scalable-graphics/v1/ConfiguratorPanel'
import { CubeViewer } from '../../../components/scalable-graphics/v1/CubeViewer'
import { ProductOverview } from '../../../components/scalable-graphics/v1/ProductOverview'
import { useCubeConfig } from '../../../hooks/scalable-graphics/useCubeConfig'

export function PrototypeLogoSizingBaseline() {
  const { config, updateConfig } = useCubeConfig()

  return (
    <PrototypeLayout>
      <div className="grid grid-cols-[1fr_1fr] gap-0 max-lg:grid-cols-1">
        <div className="border border-border">
          <CubeViewer config={config} />
        </div>

        <div className="border border-border border-l-0 max-lg:border-l max-lg:border-t-0 px-6 py-5 overflow-y-auto max-h-[calc(100vh-160px)] max-lg:max-h-none">
          <ConfiguratorPanel config={config} onUpdateConfig={updateConfig} />
        </div>
      </div>

      <ProductOverview />
    </PrototypeLayout>
  )
}
