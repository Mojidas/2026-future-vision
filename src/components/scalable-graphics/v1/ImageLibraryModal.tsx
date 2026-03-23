import { useState } from 'react'

export interface LibraryImage {
  id: string
  name: string
  filename: string
  size: string
  uploadedBy: string
  uploadedDate: string
  svg: string
}

const crestShapes: LibraryImage[] = [
  {
    id: 'shield-red',
    name: 'Red Shield',
    filename: '_red_shield.ai',
    size: '215.32kb',
    uploadedBy: 'Moroni, Marco',
    uploadedDate: '12-JAN-2026',
    svg: `<svg viewBox="0 0 80 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M40 2L4 16V52C4 72 40 94 40 94S76 72 76 52V16L40 2Z" fill="#c8102e" stroke="#8b0a1e" stroke-width="2"/>
      <path d="M40 18L20 26V48C20 60 40 76 40 76S60 60 60 48V26L40 18Z" fill="#fff" fill-opacity="0.25"/>
      <text x="40" y="58" text-anchor="middle" font-size="22" font-weight="bold" fill="white" font-family="sans-serif">★</text>
    </svg>`,
  },
]

interface ImageLibraryModalProps {
  isOpen: boolean
  onClose: () => void
  onSelect: (image: LibraryImage) => void
}

export function ImageLibraryModal({
  isOpen,
  onClose,
  onSelect,
}: ImageLibraryModalProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null)

  if (!isOpen) return null

  const handleAdd = () => {
    const image = crestShapes.find((item) => item.id === selectedId)
    if (image) {
      onSelect(image)
      setSelectedId(null)
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />

      <div className="relative bg-white w-full max-w-[860px] max-h-[85vh] flex flex-col mx-4">
        <div className="flex items-center justify-between px-8 pt-8 pb-4">
          <h2 className="text-[22px] tracking-[0.08em] uppercase font-bold">
            Image Library
          </h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 transition-colors"
          >
            <span className="block w-5 h-5 relative">
              <span className="absolute inset-0 rotate-45 border-t border-black" />
              <span className="absolute inset-0 -rotate-45 border-t border-black" />
            </span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-8 pb-4">
          <div className="grid grid-cols-5 gap-4">
            {crestShapes.map((image) => {
              const isSelected = selectedId === image.id
              return (
                <button
                  key={image.id}
                  className="text-left group"
                  onClick={() => setSelectedId(isSelected ? null : image.id)}
                >
                  <div
                    className={`relative aspect-square bg-[#f5f5f5] border-2 transition-colors flex items-center justify-center p-3 ${
                      isSelected
                        ? 'border-black'
                        : 'border-[#d3d7da] hover:border-black/40'
                    }`}
                  >
                    <div
                      className="w-full h-full"
                      dangerouslySetInnerHTML={{ __html: image.svg }}
                    />
                    <div
                      className={`absolute top-2 right-2 w-4 h-4 border transition-colors ${
                        isSelected
                          ? 'bg-black border-black'
                          : 'bg-white border-[#d3d7da]'
                      }`}
                    >
                      {isSelected && (
                        <svg
                          viewBox="0 0 16 16"
                          fill="none"
                          className="w-full h-full"
                        >
                          <path
                            d="M3.5 8.5L6.5 11.5L12.5 5"
                            stroke="white"
                            strokeWidth="2"
                          />
                        </svg>
                      )}
                    </div>
                  </div>
                  <div className="mt-1.5">
                    <p className="text-[11px] tracking-[0.06em] uppercase font-bold truncate">
                      {image.filename}
                    </p>
                    <p className="text-[10px] text-[#767677]">{image.size}</p>
                    <p className="text-[10px] text-[#767677]">
                      Uploaded by: {image.uploadedBy}
                    </p>
                    <p className="text-[10px] text-[#767677]">
                      Uploaded date: {image.uploadedDate}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex items-center justify-between px-8 py-4 border-t border-[#e0e0e0] bg-[#fafafa]">
          <div className="text-[11px] text-[#767677]">
            Select a crest to apply it to your design.
          </div>
          <div className="flex items-center gap-3">
            <button
              className="text-xs tracking-[0.12em] uppercase px-4 py-2 border border-[#d3d7da] bg-white hover:bg-gray-50 transition-colors"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              className="text-xs tracking-[0.12em] uppercase px-4 py-2 bg-black text-white disabled:bg-black/40 disabled:cursor-not-allowed"
              onClick={handleAdd}
              disabled={!selectedId}
            >
              Add to Design
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
