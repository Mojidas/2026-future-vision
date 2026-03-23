import { useState } from 'react'
import { Button } from 'gts-central-library'
import { PrototypeLayout } from '../../../components/scalable-graphics/PrototypeLayout'
import { CollapsibleSection } from '../../../components/scalable-graphics/v1/CollapsibleSection'
import { ConfiguratorPanel } from '../../../components/scalable-graphics/v1/ConfiguratorPanel'
import { CubeViewer } from '../../../components/scalable-graphics/v1/CubeViewer'
import {
  ImageLibraryModal,
  type LibraryImage,
} from '../../../components/scalable-graphics/v1/ImageLibraryModal'
import { ProductOverview } from '../../../components/scalable-graphics/v1/ProductOverview'
import {
  ArtworkPositionModal,
  type ArtworkRect,
} from '../../../components/scalable-graphics/v2/ArtworkPositionModal'
import { useCubeConfig } from '../../../hooks/scalable-graphics/useCubeConfig'

const INITIAL_RECT: ArtworkRect = {
  x: 0.03,
  y: 0.04,
  w: 0.14,
  h: 0.14,
}

const DEMO_CREST_SVG = `<svg viewBox="0 0 80 96" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M40 2L4 16V52C4 72 40 94 40 94S76 72 76 52V16L40 2Z" fill="#c8102e"/>
  <path d="M40 18L20 26V48C20 60 40 76 40 76S60 60 60 48V26L40 18Z" fill="rgba(255,255,255,0.25)"/>
  <text x="40" y="58" text-anchor="middle" font-size="22" font-weight="700" fill="white">★</text>
</svg>`

const DEFAULT_ARTWORK_META = {
  id: 'black-badge',
  name: 'Black Badge',
  filename: '_black_badge.ai',
  svg: DEMO_CREST_SVG,
}

const INITIAL_CONFIG_OVERRIDES = {
  crestRect: INITIAL_RECT,
  crestCrop: { x: 0, y: 0, w: 1, h: 1 },
  crestId: DEFAULT_ARTWORK_META.id,
  crestSvg: DEFAULT_ARTWORK_META.svg,
}

export function PrototypeLogoPositionEditor() {
  const [isEditorOpen, setIsEditorOpen] = useState(false)
  const [isLibraryOpen, setIsLibraryOpen] = useState(false)
  const [selectedArtwork, setSelectedArtwork] = useState<{
    id: string
    name: string
    filename: string
    svg: string
  } | null>(DEFAULT_ARTWORK_META)
  const { config, updateConfig } = useCubeConfig(INITIAL_CONFIG_OVERRIDES)

  const artworkRect = config.crestRect ?? INITIAL_RECT
  const hasArtwork = Boolean(config.crestSvg)
  const activeArtworkSvg = config.crestSvg ?? DEMO_CREST_SVG

  const openEditor = () => {
    if (!hasArtwork) {
      updateConfig({ crestId: 'demo-crest', crestSvg: DEMO_CREST_SVG })
      setSelectedArtwork(DEFAULT_ARTWORK_META)
    }
    setIsEditorOpen(true)
  }

  const handleReplaceArtwork = () => {
    setIsEditorOpen(false)
    setIsLibraryOpen(true)
  }

  const handleSelectArtwork = (image: LibraryImage) => {
    updateConfig({ crestId: image.id, crestSvg: image.svg })
    setSelectedArtwork({
      id: image.id,
      name: image.name,
      filename: image.filename,
      svg: image.svg,
    })
    setIsLibraryOpen(false)
  }

  const handleRemoveArtwork = () => {
    updateConfig({ crestId: null, crestSvg: null })
    setSelectedArtwork(null)
  }

  return (
    <PrototypeLayout>
      <div className="grid grid-cols-[1fr_1fr] gap-0 max-lg:grid-cols-1">
        <div className="border border-border">
          <CubeViewer config={config} />
        </div>

        <div className="border border-border border-l-0 max-lg:border-l max-lg:border-t-0 px-6 py-5 overflow-y-auto max-h-[calc(100vh-160px)] max-lg:max-h-none">
          <ConfiguratorPanel
            config={config}
            onUpdateConfig={updateConfig}
            crestGraphicsContent={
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
                    <p className="text-xs text-foreground/65">
                      Open the position editor to drag and resize artwork on the
                      3D model.
                    </p>
                    {!selectedArtwork ? (
                      <Button
                        variant="secondary-small"
                        onClick={() => setIsLibraryOpen(true)}
                      >
                        Open Image Library
                      </Button>
                    ) : null}

                    {selectedArtwork ? (
                      <div>
                        <p className="text-xs tracking-[0.15em] uppercase font-bold text-foreground/75 mb-2">
                          Image Selection
                        </p>
                        <button
                          type="button"
                          onClick={openEditor}
                          className="w-full border border-border bg-background flex min-h-[96px] text-left hover:border-foreground/45 transition-colors"
                        >
                          <div
                            className="w-[128px] border-r border-border flex items-center justify-center p-3"
                            style={{
                              backgroundImage:
                                'linear-gradient(45deg, #ececec 25%, transparent 25%), linear-gradient(-45deg, #ececec 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #ececec 75%), linear-gradient(-45deg, transparent 75%, #ececec 75%)',
                              backgroundSize: '16px 16px',
                              backgroundPosition: '0 0, 0 8px, 8px -8px, -8px 0px',
                              backgroundColor: '#f7f7f7',
                            }}
                          >
                            <div
                              className="w-[62px] h-[62px]"
                              dangerouslySetInnerHTML={{ __html: selectedArtwork.svg }}
                            />
                          </div>
                          <div className="flex-1 flex items-center justify-between px-4 py-3 gap-3">
                            <div className="min-w-0">
                              <p className="text-2sm font-bold truncate">
                                {selectedArtwork.name}
                              </p>
                              <p className="text-sm text-foreground/55 truncate mt-1">
                                {selectedArtwork.filename}
                              </p>
                            </div>
                            <button
                              type="button"
                              aria-label="Remove artwork"
                              className="h-8 w-8 border border-transparent text-xl leading-none text-foreground/70 hover:text-foreground hover:border-border"
                              onClick={(event) => {
                                event.stopPropagation()
                                handleRemoveArtwork()
                              }}
                            >
                              ×
                            </button>
                          </div>
                        </button>
                      </div>
                    ) : null}
                  </div>
                </CollapsibleSection>
              </section>
            }
          />
        </div>
      </div>

      <ProductOverview />

      <ArtworkPositionModal
        isOpen={isEditorOpen}
        artworkRect={artworkRect}
        artworkSvg={activeArtworkSvg}
        onClose={() => setIsEditorOpen(false)}
        onReplaceArtwork={handleReplaceArtwork}
        onSave={(nextRect) => {
          updateConfig({ crestRect: nextRect })
          setIsEditorOpen(false)
        }}
      />

      <ImageLibraryModal
        isOpen={isLibraryOpen}
        onClose={() => setIsLibraryOpen(false)}
        onSelect={handleSelectArtwork}
      />
    </PrototypeLayout>
  )
}
