import { useState } from 'react'
import {
  CheckoutAddressSelection,
  CheckoutDetailsPanel,
  CheckoutLayout,
  CheckoutOrderSummaryCard,
  type CheckoutAddressOption,
  type CheckoutStep,
} from 'gts-central-library'

// ─── Constants ────────────────────────────────────────────────────────────────

const STEPS: CheckoutStep[] = [
  { id: 'order', label: 'Order' },
  { id: 'delivery', label: 'Delivery' },
  { id: 'freight', label: 'Freight' },
  { id: 'review', label: 'Review' },
]

const ADDRESSES: CheckoutAddressOption[] = [
  { id: 'addr-1', lines: ['Warriors FC', '245 Stadium Drive', 'Austin, TX 78701'] },
  { id: 'addr-2', lines: ['Warriors FC — Warehouse', '1100 Commerce Blvd', 'Austin, TX 78702'] },
  { id: 'addr-3', lines: ['Eastside Athletic Complex', '88 Riverside Pkwy, Suite 4', 'Austin, TX 78703'] },
]

const ORDER = {
  productName: 'adidas Adizero Football Jersey',
  productSubtitle: 'Warriors Kit — Home',
  productCode: 'GTS-AFJ-2026-H',
  colourway: 'Navy / Gold / White',
  quantity: 24,
  unitPrice: 60,
  subtotal: 1440,
}

const FREIGHT_AIR_SURCHARGE = 340
const SEA_CO2_SAVING_KG = 12
const SEA_ECO_POINTS = 340
const SEA_ARRIVAL = 'Mon, 14 Apr 2026'
const AIR_ARRIVAL = 'Sat, 28 Mar 2026'

// Placeholder product image (neutral grey SVG)
const PRODUCT_IMG = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="140" viewBox="0 0 120 140"><rect width="120" height="140" fill="#e2e5e8"/><text x="60" y="76" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#9ca3af">Kit Preview</text></svg>'
)}`

// ─── Step 1 — Order review ────────────────────────────────────────────────────

function StepOrder() {
  return (
    <div className="max-w-lg">
      <h2 className="text-base font-medium mb-4">Review your order</h2>
      <CheckoutOrderSummaryCard
        productName={ORDER.productName}
        productSubtitle={`${ORDER.productSubtitle} · ${ORDER.colourway}`}
        productCode={ORDER.productCode}
        productImageSrc={PRODUCT_IMG}
        productImageAlt="Adizero Football Jersey"
        estimatedDeliveryLabel="Estimated delivery"
        estimatedDelivery={SEA_ARRIVAL}
        stats={[
          { label: 'Unit price', value: `$${ORDER.unitPrice.toFixed(2)}` },
          { label: 'Qty', value: `${ORDER.quantity}` },
          { label: 'Subtotal', value: `$${ORDER.subtotal.toLocaleString()}` },
        ]}
        collapsible
        defaultExpanded
        quantityBreakdownHeading="Size breakdown"
        breakdownRows={[
          { label: 'Youth M (10–12)', quantity: 2 },
          { label: 'Youth L (12–14)', quantity: 4 },
          { label: 'Adult XS', quantity: 3 },
          { label: 'Adult S', quantity: 5 },
          { label: 'Adult M', quantity: 6 },
          { label: 'Adult L', quantity: 3 },
          { label: 'Adult XL', quantity: 1 },
        ]}
        quantityColumnLabel="Qty"
      />
    </div>
  )
}

// ─── Step 2 — Delivery address ────────────────────────────────────────────────

function StepDelivery({
  selectedAddress,
  onAddressChange,
}: {
  selectedAddress: string
  onAddressChange: (id: string) => void
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
      <CheckoutAddressSelection
        heading="Ship to"
        addresses={ADDRESSES}
        value={selectedAddress}
        onValueChange={onAddressChange}
        addAddressLabel="Add new address"
      />
      <CheckoutOrderSummaryCard
        productName={ORDER.productName}
        productSubtitle={ORDER.productSubtitle}
        productCode={ORDER.productCode}
        productImageSrc={PRODUCT_IMG}
        productImageAlt="Adizero Football Jersey"
        estimatedDeliveryLabel="Estimated delivery"
        estimatedDelivery={SEA_ARRIVAL}
        stats={[
          { label: 'Qty', value: `${ORDER.quantity}` },
          { label: 'Subtotal', value: `$${ORDER.subtotal.toLocaleString()}` },
        ]}
      />
    </div>
  )
}

// ─── Step 3 — Freight selection ───────────────────────────────────────────────

function FreightCard({
  type,
  selected,
  onSelect,
}: {
  type: 'sea' | 'air'
  selected: boolean
  onSelect: () => void
}) {
  const isSea = type === 'sea'

  return (
    <button
      type="button"
      onClick={onSelect}
      className={[
        'w-full text-left rounded-sm border-2 px-5 py-5 transition-all',
        selected
          ? isSea
            ? 'border-foreground bg-foreground/[0.025]'
            : 'border-foreground bg-foreground/[0.02]'
          : 'border-border hover:border-foreground/30 bg-white',
      ].join(' ')}
    >
      <div className="flex items-start gap-3">
        {/* Radio indicator */}
        <span
          className={[
            'mt-0.5 shrink-0 w-4 h-4 rounded-full border-2 flex items-center justify-center',
            selected ? 'border-foreground' : 'border-foreground/30',
          ].join(' ')}
        >
          {selected && <span className="w-2 h-2 rounded-full bg-foreground" />}
        </span>

        <div className="flex-1 min-w-0">
          {/* Header row */}
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className="text-sm font-semibold">
              {isSea ? 'Sea Freight' : 'Air Freight'}
            </span>
            {isSea && (
              <>
                <span className="text-[10px] uppercase tracking-[0.12em] font-semibold px-2 py-0.5 rounded-sm bg-foreground text-background">
                  Recommended
                </span>
                <span className="text-[10px] uppercase tracking-[0.12em] font-semibold px-2 py-0.5 rounded-sm bg-emerald-600 text-white">
                  Save ${FREIGHT_AIR_SURCHARGE}
                </span>
              </>
            )}
            {!isSea && (
              <span className="ml-auto text-sm font-semibold text-red-600">
                +${FREIGHT_AIR_SURCHARGE} surcharge
              </span>
            )}
          </div>

          {/* Arrival */}
          <p className="text-sm text-foreground/60 mb-3">
            Estimated arrival: <span className="text-foreground font-medium">{isSea ? SEA_ARRIVAL : AIR_ARRIVAL}</span>
            {!isSea && (
              <span className="ml-2 text-xs text-foreground/40">17 days earlier</span>
            )}
          </p>

          {/* Details row */}
          {isSea ? (
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-sm bg-emerald-50 border border-emerald-200 text-emerald-700">
                <span>🌿</span>
                <span>−{SEA_CO2_SAVING_KG} kg CO₂ vs air</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-sm bg-foreground/5 border border-border text-foreground/60">
                <span>★</span>
                <span>Earn {SEA_ECO_POINTS} sustainability points</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-sm bg-foreground/5 border border-border text-foreground/60">
                <span>$0 freight surcharge</span>
              </span>
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-sm bg-red-50 border border-red-200 text-red-700">
                Express freight: +${FREIGHT_AIR_SURCHARGE} added to order
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-sm bg-foreground/5 border border-border text-foreground/50">
                Higher carbon footprint
              </span>
            </div>
          )}
        </div>
      </div>
    </button>
  )
}

function StepFreight({
  freightChoice,
  onFreightChange,
  orderSubtotal,
}: {
  freightChoice: 'sea' | 'air'
  onFreightChange: (v: 'sea' | 'air') => void
  orderSubtotal: number
}) {
  const total = orderSubtotal + (freightChoice === 'air' ? FREIGHT_AIR_SURCHARGE : 0)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-6">
      <div>
        <h2 className="text-base font-medium mb-1">Choose freight mode</h2>
        <p className="text-sm text-foreground/50 mb-5">
          Selecting sea freight for seasonal orders reduces cost and carbon impact.
        </p>

        <div className="flex flex-col gap-3">
          <FreightCard type="sea" selected={freightChoice === 'sea'} onSelect={() => onFreightChange('sea')} />
          <FreightCard type="air" selected={freightChoice === 'air'} onSelect={() => onFreightChange('air')} />
        </div>

        {freightChoice === 'sea' && (
          <div className="mt-4 px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-sm flex items-start gap-2">
            <span className="text-emerald-600 mt-0.5">✓</span>
            <div>
              <p className="text-xs font-medium text-emerald-800">Great choice — sea freight selected</p>
              <p className="text-xs text-emerald-700/70 mt-0.5">
                You'll save ${FREIGHT_AIR_SURCHARGE} and reduce your delivery footprint by {SEA_CO2_SAVING_KG} kg CO₂.
                {SEA_ECO_POINTS} sustainability points will be credited after delivery.
              </p>
            </div>
          </div>
        )}

        {freightChoice === 'air' && (
          <div className="mt-4 px-4 py-3 bg-amber-50 border border-amber-200 rounded-sm flex items-start gap-2">
            <span className="text-amber-600 mt-0.5">⚠</span>
            <div>
              <p className="text-xs font-medium text-amber-800">Air freight adds a ${FREIGHT_AIR_SURCHARGE} surcharge</p>
              <p className="text-xs text-amber-700/70 mt-0.5">
                Switch to sea freight to save ${FREIGHT_AIR_SURCHARGE} on this order. Arrival is 17 days later — suitable for seasonal orders booked in advance.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Order summary sidebar */}
      <div className="flex flex-col gap-3">
        <CheckoutOrderSummaryCard
          productName={ORDER.productName}
          productSubtitle={ORDER.productSubtitle}
          productCode={ORDER.productCode}
          productImageSrc={PRODUCT_IMG}
          productImageAlt="Adizero Football Jersey"
          estimatedDeliveryLabel="Estimated arrival"
          estimatedDelivery={freightChoice === 'sea' ? SEA_ARRIVAL : AIR_ARRIVAL}
          stats={[
            { label: 'Qty', value: `${ORDER.quantity}` },
            { label: 'Subtotal', value: `$${orderSubtotal.toLocaleString()}` },
            { label: 'Freight', value: freightChoice === 'air' ? `+$${FREIGHT_AIR_SURCHARGE}` : 'Included' },
            { label: 'Total', value: `$${total.toLocaleString()}` },
          ]}
        />
      </div>
    </div>
  )
}

// ─── Step 4 — Review / Confirmation ──────────────────────────────────────────

function StepReview({
  freightChoice,
  selectedAddressId,
  orderTotal,
}: {
  freightChoice: 'sea' | 'air'
  selectedAddressId: string
  orderTotal: number
}) {
  const [placed, setPlaced] = useState(false)
  const [orderNumber] = useState(() => Math.floor(Math.random() * 9000) + 1000)
  const address = ADDRESSES.find((a) => a.id === selectedAddressId) ?? ADDRESSES[0]
  const isSea = freightChoice === 'sea'

  if (placed) {
    return (
      <div className="max-w-lg">
        <div className="flex items-center gap-2.5 mb-6">
          <span className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center text-white text-sm font-bold shrink-0">✓</span>
          <div>
            <p className="text-[10px] uppercase tracking-[0.14em] text-foreground/40">Order confirmed</p>
            <h2 className="text-lg font-medium tracking-tight">Warriors Kit — Home</h2>
          </div>
        </div>

        <div className="mb-5 px-4 py-3 rounded-sm border border-border bg-foreground/[0.02] text-xs text-foreground/50 font-mono">
          Order #GTS-2026-{orderNumber}
        </div>

        {isSea && (
          <div className="mb-5 px-5 py-4 rounded-sm bg-emerald-50 border border-emerald-200">
            <p className="text-xs uppercase tracking-[0.12em] text-emerald-600/60 mb-2">Savings captured</p>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-xl font-semibold text-emerald-700">${FREIGHT_AIR_SURCHARGE}</p>
                <p className="text-[10px] uppercase tracking-[0.1em] text-emerald-600/60 mt-0.5">Saved on freight</p>
              </div>
              <div>
                <p className="text-xl font-semibold text-emerald-700">{SEA_CO2_SAVING_KG} kg</p>
                <p className="text-[10px] uppercase tracking-[0.1em] text-emerald-600/60 mt-0.5">CO₂ reduced</p>
              </div>
              <div>
                <p className="text-xl font-semibold text-emerald-700">{SEA_ECO_POINTS}</p>
                <p className="text-[10px] uppercase tracking-[0.1em] text-emerald-600/60 mt-0.5">Eco points earned</p>
              </div>
            </div>
          </div>
        )}

        <CheckoutDetailsPanel
          sections={[
            {
              id: 'order',
              heading: 'Order details',
              items: [
                { label: 'Product', value: ORDER.productName },
                { label: 'Colourway', value: ORDER.colourway },
                { label: 'Quantity', value: `${ORDER.quantity} units` },
                { label: 'Article', value: ORDER.productCode },
              ],
            },
            {
              id: 'delivery',
              heading: 'Delivery',
              items: [
                { label: 'Ship to', value: address.lines[0] },
                { label: 'Address', value: address.lines.slice(1).join(', ') },
                { label: 'Freight mode', value: isSea ? 'Sea Freight' : 'Air Freight' },
                { label: 'Estimated arrival', value: isSea ? SEA_ARRIVAL : AIR_ARRIVAL },
              ],
            },
          ]}
          totals={[
            { label: 'Subtotal', value: `$${ORDER.subtotal.toLocaleString()}` },
            { label: 'Freight surcharge', value: isSea ? '$0' : `+$${FREIGHT_AIR_SURCHARGE}` },
            { label: 'Order total', value: `$${orderTotal.toLocaleString()}` },
          ]}
        />
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-6">
      <CheckoutDetailsPanel
        sections={[
          {
            id: 'order',
            heading: 'Order details',
            items: [
              { label: 'Product', value: ORDER.productName },
              { label: 'Colourway', value: ORDER.colourway },
              { label: 'Quantity', value: `${ORDER.quantity} units` },
              { label: 'Article', value: ORDER.productCode },
            ],
          },
          {
            id: 'delivery',
            heading: 'Delivery',
            items: [
              { label: 'Ship to', value: address.lines[0] },
              { label: 'Address', value: address.lines.slice(1).join(', ') },
              { label: 'Freight mode', value: isSea ? 'Sea Freight (Recommended)' : 'Air Freight' },
              { label: 'Estimated arrival', value: isSea ? SEA_ARRIVAL : AIR_ARRIVAL },
            ],
          },
        ]}
        totals={[
          { label: 'Subtotal', value: `$${ORDER.subtotal.toLocaleString()}` },
          { label: 'Freight surcharge', value: isSea ? '$0' : `+$${FREIGHT_AIR_SURCHARGE}` },
          { label: 'Order total', value: `$${orderTotal.toLocaleString()}` },
        ]}
        primaryActionLabel="Place order"
        primaryActionShowArrow
        onPrimaryActionClick={() => setPlaced(true)}
      />

      <div className="flex flex-col gap-3">
        <CheckoutOrderSummaryCard
          productName={ORDER.productName}
          productSubtitle={ORDER.productSubtitle}
          productCode={ORDER.productCode}
          productImageSrc={PRODUCT_IMG}
          productImageAlt="Adizero Football Jersey"
          estimatedDeliveryLabel="Estimated arrival"
          estimatedDelivery={isSea ? SEA_ARRIVAL : AIR_ARRIVAL}
          stats={[
            { label: 'Qty', value: `${ORDER.quantity}` },
            { label: 'Total', value: `$${orderTotal.toLocaleString()}` },
          ]}
        />
        {isSea && (
          <div className="px-4 py-3 rounded-sm bg-emerald-50 border border-emerald-200">
            <p className="text-xs font-medium text-emerald-800 mb-1">Sea freight selected ✓</p>
            <p className="text-xs text-emerald-700/70">
              Saves ${FREIGHT_AIR_SURCHARGE} · −{SEA_CO2_SAVING_KG} kg CO₂ · +{SEA_ECO_POINTS} eco points
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function Flow3() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1)
  const [selectedAddress, setSelectedAddress] = useState('addr-1')
  const [freightChoice, setFreightChoice] = useState<'sea' | 'air'>('sea')

  const orderTotal = ORDER.subtotal + (freightChoice === 'air' ? FREIGHT_AIR_SURCHARGE : 0)

  function goNext() {
    setStep((s) => Math.min(4, s + 1) as 1 | 2 | 3 | 4)
  }
  function goBack() {
    setStep((s) => Math.max(1, s - 1) as 1 | 2 | 3 | 4)
  }

  const isLastStep = step === 4
  const isFirstStep = step === 1

  return (
    <CheckoutLayout
      backLabel="Back to designs"
      onBack={isFirstStep ? undefined : goBack}
      titlePrefix="NEW ORDER"
      orderName="Warriors Kit — Home"
      subtitle={`Seasonal order · ${ORDER.quantity} units · ${ORDER.colourway}`}
      steps={STEPS}
      currentStep={step}
      onStepClick={(i) => {
        if (i < step) setStep(i as 1 | 2 | 3 | 4)
      }}
      showActionBar={!isLastStep}
      leftAction={
        !isFirstStep
          ? { id: 'back', label: 'Back', tone: 'secondary', onClick: goBack }
          : undefined
      }
      primaryAction={
        !isLastStep
          ? {
              id: 'continue',
              label: step === 3 ? 'Review order' : 'Continue',
              showArrow: true,
              onClick: goNext,
            }
          : undefined
      }
    >
      {step === 1 && <StepOrder />}
      {step === 2 && (
        <StepDelivery
          selectedAddress={selectedAddress}
          onAddressChange={setSelectedAddress}
        />
      )}
      {step === 3 && (
        <StepFreight
          freightChoice={freightChoice}
          onFreightChange={setFreightChoice}
          orderSubtotal={ORDER.subtotal}
        />
      )}
      {step === 4 && (
        <StepReview
          freightChoice={freightChoice}
          selectedAddressId={selectedAddress}
          orderTotal={orderTotal}
        />
      )}
    </CheckoutLayout>
  )
}
