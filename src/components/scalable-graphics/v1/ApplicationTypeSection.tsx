import { useSelectable } from '../../../hooks/scalable-graphics/useSelectable'
import { CollapsibleSection } from './CollapsibleSection'

const applicationTypes = [
  { name: 'Heat Transfer', price: '', imgColor: '#c8102e' },
  { name: 'Sublimation', price: '', imgColor: '#1a6b3c' },
  { name: 'Embroidery', price: '$14.00', imgColor: '#1a1f71' },
  { name: 'Woven', price: '$6.00', imgColor: '#8b5a2b' },
  { name: 'Fabric Fuse', price: '$6.00', imgColor: '#4a4a4a' },
]

export function ApplicationTypeSection() {
  const { selected: selectedAppType, setSelected: setSelectedAppType } =
    useSelectable<number>(0)

  return (
    <section>
      <CollapsibleSection title="Application Type">
        <div className="grid grid-cols-2 gap-3">
          {applicationTypes.map((appType, index) => {
            const isSelected = selectedAppType === index
            return (
              <button
                key={appType.name}
                onClick={() => setSelectedAppType(index)}
                className={`border px-3 py-3 text-left transition-colors ${
                  isSelected
                    ? 'border-foreground bg-[#111] text-white'
                    : 'border-border bg-white hover:border-foreground/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-full"
                    style={{ backgroundColor: appType.imgColor }}
                  />
                  <div>
                    <p className="text-xs font-bold">{appType.name}</p>
                    {appType.price && (
                      <p className="text-[11px] opacity-80">{appType.price}</p>
                    )}
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </CollapsibleSection>
    </section>
  )
}
