import { useCallback, useState } from 'react'
import { Button } from 'gts-central-library'
import svgClosePaths from '../../../assets/scalable-graphics/svg-3hp9dqj6ao'
import type { CubeConfig } from '../../../hooks/scalable-graphics/useCubeConfig'
import { CollapsibleSection } from './CollapsibleSection'
import { ImageLibraryModal, type LibraryImage } from './ImageLibraryModal'
import { ScaleControl } from './ScaleControl'

interface CrestGraphicsSectionProps {
  config: CubeConfig
  onUpdateConfig: (partial: Partial<CubeConfig>) => void
}

export function CrestGraphicsSection({
  config,
  onUpdateConfig,
}: CrestGraphicsSectionProps) {
  const [isLibraryOpen, setIsLibraryOpen] = useState(false)
  const [selectedCrest, setSelectedCrest] = useState<LibraryImage | null>(null)

  const handleSelectCrest = (image: LibraryImage) => {
    setSelectedCrest(image)
    onUpdateConfig({ crestId: image.id, crestSvg: image.svg })
  }

  const handleRemoveCrest = () => {
    setSelectedCrest(null)
    onUpdateConfig({ crestId: null, crestSvg: null })
  }

  const onChangeScale = useCallback(
    (value: number) => onUpdateConfig({ crestScale: value }),
    [onUpdateConfig],
  )
  const onChangeScaleMode = useCallback(
    (mode: 'fixed' | 'proportional') => onUpdateConfig({ crestScaleMode: mode }),
    [onUpdateConfig],
  )
  const onChangeAnchor = useCallback(
    (value: number) => onUpdateConfig({ crestAnchor: value }),
    [onUpdateConfig],
  )

  return (
    <>
      <section>
        <CollapsibleSection
          title="Team Crest"
          icon={
            <span className="inline-flex size-4 items-center justify-center rounded-full border border-current text-[10px] font-bold">
              i
            </span>
          }
        >
          <div className="space-y-4">
            <Button
              variant="secondary-small"
              onClick={() => setIsLibraryOpen(true)}
            >
              Open Image Library
            </Button>

            {selectedCrest && (
              <div className="flex items-center justify-between border border-border px-3 py-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#f5f5f5] flex items-center justify-center">
                    <div
                      className="w-8 h-8"
                      dangerouslySetInnerHTML={{
                        __html: selectedCrest.svg,
                      }}
                    />
                  </div>
                  <div>
                    <p className="text-xs font-bold">{selectedCrest.name}</p>
                    <p className="text-[10px] text-foreground/60">
                      {selectedCrest.filename}
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleRemoveCrest}
                  className="p-1 hover:bg-[#f5f5f5] transition-colors"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d={svgClosePaths.p26d58b00} fill="currentColor" />
                  </svg>
                </button>
              </div>
            )}

            <ScaleControl
              scale={config.crestScale}
              scaleMode={config.crestScaleMode}
              anchor={config.crestAnchor}
              onChangeScale={onChangeScale}
              onChangeScaleMode={onChangeScaleMode}
              onChangeAnchor={onChangeAnchor}
            />
          </div>
        </CollapsibleSection>
      </section>

      <ImageLibraryModal
        isOpen={isLibraryOpen}
        onClose={() => setIsLibraryOpen(false)}
        onSelect={handleSelectCrest}
      />
    </>
  )
}
