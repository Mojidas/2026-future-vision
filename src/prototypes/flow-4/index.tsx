import { useState } from 'react'
import { ActionBar, Button, Footer, Header, USPBar } from 'gts-central-library'

// ─── Types ────────────────────────────────────────────────────────────────────

type FontStyle = 'Block' | 'Collegiate' | 'Modern' | 'Italic Block'

type Player = {
  id: string
  name: string
  number: string
  size: string
  font: FontStyle
}

// ─── Constants ────────────────────────────────────────────────────────────────

const SIZES = ['YS', 'YM', 'YL', 'AS', 'AM', 'AL', 'AXL', 'A2XL', 'A3XL']
const FONTS: FontStyle[] = ['Block', 'Collegiate', 'Modern', 'Italic Block']

const FONT_CSS: Record<FontStyle, React.CSSProperties> = {
  'Block': { fontFamily: "'Arial Black', Impact, sans-serif", fontWeight: 900, fontStyle: 'normal' },
  'Collegiate': { fontFamily: "Georgia, 'Times New Roman', serif", fontWeight: 700, letterSpacing: '-0.01em' },
  'Modern': { fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontWeight: 700, letterSpacing: '0.04em' },
  'Italic Block': { fontFamily: "'Arial Black', Impact, sans-serif", fontWeight: 900, fontStyle: 'italic' },
}

const INITIAL_ROSTER: Player[] = [
  { id: 'p1', name: 'JOHNSON', number: '12', size: 'AL', font: 'Block' },
  { id: 'p2', name: 'MARTINEZ', number: '7', size: 'AM', font: 'Block' },
  { id: 'p3', name: 'WILLIAMS', number: '23', size: 'AL', font: 'Collegiate' },
  { id: 'p4', name: 'CHEN', number: '5', size: 'AS', font: 'Block' },
  { id: 'p5', name: 'KOWALSKI', number: '88', size: 'AXL', font: 'Modern' },
  { id: 'p6', name: 'TAYLOR', number: '34', size: 'AM', font: 'Block' },
]

const ARTWORK = {
  ref: 'WFC-AOP-001',
  name: 'Warriors AOP Full-Print',
  status: 'Pre-approved',
  colours: 'Navy / Gold / White',
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function nextId() {
  return `p${Date.now()}`
}

function hasError(p: Player) {
  if (!p.name.trim()) return 'name'
  if (!p.number.trim() || isNaN(Number(p.number)) || Number(p.number) < 0 || Number(p.number) > 99) return 'number'
  return null
}

// ─── Roster row ───────────────────────────────────────────────────────────────

function RosterRow({
  player,
  onChange,
  onDelete,
}: {
  player: Player
  onChange: (updated: Player) => void
  onDelete: () => void
}) {
  const error = hasError(player)
  const fontStyle = FONT_CSS[player.font]

  function set<K extends keyof Player>(key: K, val: Player[K]) {
    onChange({ ...player, [key]: val })
  }

  return (
    <tr className="border-b border-border group">
      {/* Name */}
      <td className="px-3 py-2">
        <input
          type="text"
          value={player.name}
          onChange={(e) => set('name', e.target.value.toUpperCase())}
          placeholder="NAME"
          maxLength={16}
          className={[
            'w-full bg-transparent text-sm uppercase tracking-[0.06em] outline-none border-b pb-0.5 transition-colors',
            error === 'name'
              ? 'border-red-400 text-red-600 placeholder:text-red-300'
              : 'border-transparent focus:border-foreground/30 placeholder:text-foreground/25',
          ].join(' ')}
          style={fontStyle}
        />
      </td>

      {/* Number */}
      <td className="px-3 py-2 w-20">
        <input
          type="text"
          value={player.number}
          onChange={(e) => set('number', e.target.value.replace(/\D/g, '').slice(0, 2))}
          placeholder="00"
          maxLength={2}
          className={[
            'w-full bg-transparent text-sm text-center outline-none border-b pb-0.5 transition-colors tabular-nums',
            error === 'number'
              ? 'border-red-400 text-red-600 placeholder:text-red-300'
              : 'border-transparent focus:border-foreground/30 placeholder:text-foreground/25',
          ].join(' ')}
          style={fontStyle}
        />
      </td>

      {/* Size */}
      <td className="px-3 py-2 w-24">
        <select
          value={player.size}
          onChange={(e) => set('size', e.target.value)}
          className="w-full bg-transparent text-sm outline-none border-b border-transparent focus:border-foreground/30 pb-0.5 transition-colors cursor-pointer"
        >
          {SIZES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </td>

      {/* Font */}
      <td className="px-3 py-2 w-36">
        <select
          value={player.font}
          onChange={(e) => set('font', e.target.value as FontStyle)}
          className="w-full bg-transparent text-sm outline-none border-b border-transparent focus:border-foreground/30 pb-0.5 transition-colors cursor-pointer"
        >
          {FONTS.map((f) => (
            <option key={f} value={f}>{f}</option>
          ))}
        </select>
      </td>

      {/* Live preview */}
      <td className="px-3 py-2 w-28">
        <div className="flex flex-col items-center leading-none">
          {player.name && (
            <span className="text-[9px] text-foreground/50 tracking-[0.08em] uppercase truncate max-w-full" style={fontStyle}>
              {player.name}
            </span>
          )}
          <span
            className="text-2xl text-foreground/80 leading-tight"
            style={fontStyle}
          >
            {player.number || '—'}
          </span>
        </div>
      </td>

      {/* Delete */}
      <td className="px-3 py-2 w-10">
        <button
          type="button"
          onClick={onDelete}
          className="opacity-0 group-hover:opacity-100 transition-opacity text-foreground/30 hover:text-red-500 text-sm leading-none"
          aria-label="Remove player"
        >
          ✕
        </button>
      </td>
    </tr>
  )
}

// ─── Proof card ───────────────────────────────────────────────────────────────

function ProofCard({ player }: { player: Player }) {
  const fontStyle = FONT_CSS[player.font]

  return (
    <div className="border border-border rounded-sm overflow-hidden bg-white">
      {/* Jersey preview */}
      <div className="relative bg-[#1b2a4a] aspect-[3/4] flex flex-col items-center justify-center overflow-hidden">
        {/* Side panels */}
        <div className="absolute left-0 top-0 bottom-0 w-6 bg-[#c9a84c] opacity-90" />
        <div className="absolute right-0 top-0 bottom-0 w-6 bg-[#c9a84c] opacity-90" />
        {/* Shoulder stripe */}
        <div className="absolute top-[38%] left-0 right-0 h-1.5 bg-[#c9a84c] opacity-40" />
        {/* Name */}
        <p
          className="text-white/90 text-[11px] tracking-[0.1em] uppercase mb-0.5 z-10 px-8 truncate text-center"
          style={fontStyle}
        >
          {player.name || '—'}
        </p>
        {/* Number */}
        <p
          className="text-white z-10 leading-none"
          style={{ ...fontStyle, fontSize: '3.5rem', lineHeight: 1 }}
        >
          {player.number || '—'}
        </p>
        {/* AOP texture hint */}
        <div className="absolute inset-0 opacity-[0.04] bg-[repeating-linear-gradient(45deg,#fff_0px,#fff_1px,transparent_1px,transparent_8px)]" />
      </div>

      {/* Player details */}
      <div className="px-3 py-2.5">
        <div className="flex items-baseline justify-between">
          <p className="text-xs font-medium truncate">{player.name || '—'}</p>
          <p className="text-xs text-foreground/40 tabular-nums ml-2">#{player.number}</p>
        </div>
        <div className="flex items-center justify-between mt-0.5">
          <p className="text-[10px] text-foreground/40">{player.size}</p>
          <p className="text-[10px] text-foreground/40">{player.font}</p>
        </div>
      </div>
    </div>
  )
}

// ─── Factory JSON panel ───────────────────────────────────────────────────────

function FactoryOutput({ roster, orderRef }: { roster: Player[]; orderRef: string }) {
  const [copied, setCopied] = useState(false)

  const payload = {
    order_ref: orderRef,
    product_sku: 'GTS-AOP-SUBLIMATION-JERSEY-2026',
    artwork_ref: ARTWORK.ref,
    artwork_name: ARTWORK.name,
    colourway: ARTWORK.colours,
    production_notes: 'Full sublimation AOP print. Name/number placements per zone spec v2.',
    roster: roster.map((p, i) => ({
      player_id: `P${String(i + 1).padStart(3, '0')}`,
      name: p.name,
      number: p.number,
      size: p.size,
      name_font: p.font,
      number_font: p.font,
      name_placement: 'back-nameplate',
      number_placement: 'back-center',
    })),
  }

  const json = JSON.stringify(payload, null, 2)

  function handleCopy() {
    navigator.clipboard.writeText(json).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="border border-border rounded-sm overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-foreground/[0.02]">
        <div>
          <p className="text-[10px] uppercase tracking-[0.12em] text-foreground/40">Factory build file</p>
          <p className="text-xs font-medium mt-0.5">{orderRef}.json</p>
        </div>
        <Button
          variant="secondary-small"
          label={copied ? 'Copied ✓' : 'Copy JSON'}
          onClick={handleCopy}
        />
      </div>
      <pre className="text-[10px] text-foreground/60 font-mono px-4 py-4 overflow-x-auto max-h-72 leading-relaxed bg-foreground/[0.015]">
        {json}
      </pre>
    </div>
  )
}

// ─── Roster view ─────────────────────────────────────────────────────────────

function RosterView({
  roster,
  onChange,
  onGenerateProof,
}: {
  roster: Player[]
  onChange: (r: Player[]) => void
  onGenerateProof: () => void
}) {
  const errors = roster.filter((p) => hasError(p))
  const canProceed = errors.length === 0 && roster.length > 0

  function updatePlayer(id: string, updated: Player) {
    onChange(roster.map((p) => (p.id === id ? updated : p)))
  }

  function deletePlayer(id: string) {
    onChange(roster.filter((p) => p.id !== id))
  }

  function addPlayer() {
    onChange([
      ...roster,
      { id: nextId(), name: '', number: '', size: 'AM', font: 'Block' },
    ])
  }

  return (
    <>
      <main className="flex-1 mx-auto w-full max-w-[1280px] px-6 py-8">
        {/* Artwork context */}
        <div className="flex items-center gap-3 mb-6 px-4 py-3 border border-border rounded-sm bg-foreground/[0.015]">
          <div className="w-8 h-8 rounded-sm bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 text-sm shrink-0">
            ✓
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium">{ARTWORK.name}</p>
            <p className="text-[10px] text-foreground/40 mt-0.5">
              {ARTWORK.ref} · {ARTWORK.colours} · <span className="text-emerald-600">Pre-approved</span>
            </p>
          </div>
          <p className="text-[10px] uppercase tracking-[0.1em] text-foreground/30 shrink-0">Artwork</p>
        </div>

        <div className="flex items-baseline justify-between mb-4">
          <div>
            <h1 className="text-lg font-medium tracking-tight">Roster Input</h1>
            <p className="text-sm text-foreground/40 mt-0.5">{roster.length} player{roster.length !== 1 ? 's' : ''} · Name and number placed exactly as they appear on garment</p>
          </div>
          {errors.length > 0 && (
            <p className="text-xs text-red-600">{errors.length} row{errors.length > 1 ? 's' : ''} with errors</p>
          )}
        </div>

        <div className="border border-border rounded-sm overflow-hidden mb-4">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-foreground/[0.02]">
                <th className="text-left px-3 py-2.5 text-[10px] uppercase tracking-[0.12em] text-foreground/40 font-normal">Player name</th>
                <th className="text-left px-3 py-2.5 text-[10px] uppercase tracking-[0.12em] text-foreground/40 font-normal w-20">Number</th>
                <th className="text-left px-3 py-2.5 text-[10px] uppercase tracking-[0.12em] text-foreground/40 font-normal w-24">Size</th>
                <th className="text-left px-3 py-2.5 text-[10px] uppercase tracking-[0.12em] text-foreground/40 font-normal w-36">Font</th>
                <th className="text-left px-3 py-2.5 text-[10px] uppercase tracking-[0.12em] text-foreground/40 font-normal w-28">Preview</th>
                <th className="w-10" />
              </tr>
            </thead>
            <tbody>
              {roster.map((player) => (
                <RosterRow
                  key={player.id}
                  player={player}
                  onChange={(updated) => updatePlayer(player.id, updated)}
                  onDelete={() => deletePlayer(player.id)}
                />
              ))}
            </tbody>
          </table>
        </div>

        <Button
          variant="secondary-small"
          label="+ Add player"
          onClick={addPlayer}
        />
      </main>

      <ActionBar
        variant="split-primary"
        leftAction={{
          id: 'save',
          label: 'Save draft',
          tone: 'secondary',
          onClick: () => {},
        }}
        primaryAction={{
          id: 'proof',
          label: canProceed ? 'Generate proof' : `${errors.length} error${errors.length > 1 ? 's' : ''} — fix to continue`,
          showArrow: canProceed,
          disabled: !canProceed,
          onClick: canProceed ? onGenerateProof : undefined,
        }}
      />
    </>
  )
}

// ─── Proof view ───────────────────────────────────────────────────────────────

function ProofView({
  roster,
  onBack,
  orderRef,
}: {
  roster: Player[]
  onBack: () => void
  orderRef: string
}) {
  const [submitted, setSubmitted] = useState(false)

  return (
    <>
      <main className="flex-1 mx-auto w-full max-w-[1280px] px-6 py-8">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-sm text-foreground/40 hover:text-foreground transition-colors mb-6"
        >
          ← Back to roster
        </button>

        {submitted ? (
          <div className="max-w-lg">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-9 h-9 rounded-full bg-emerald-600 flex items-center justify-center text-white font-bold shrink-0">✓</span>
              <div>
                <p className="text-[10px] uppercase tracking-[0.12em] text-foreground/40">Submitted to production</p>
                <h2 className="text-lg font-medium tracking-tight">Factory handover complete</h2>
              </div>
            </div>
            <div className="px-4 py-3 border border-border rounded-sm bg-foreground/[0.02] text-xs text-foreground/50 font-mono mb-6">
              {orderRef}.json · {roster.length} players · {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </div>
            <FactoryOutput roster={roster} orderRef={orderRef} />
          </div>
        ) : (
          <>
            <div className="flex items-baseline justify-between mb-5">
              <div>
                <h1 className="text-lg font-medium tracking-tight">Visual Proof</h1>
                <p className="text-sm text-foreground/40 mt-0.5">
                  {roster.length} players · {ARTWORK.name} · Review before factory handover
                </p>
              </div>
            </div>

            {/* Proof cards grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 mb-8">
              {roster.map((player) => (
                <ProofCard key={player.id} player={player} />
              ))}
            </div>

            {/* Factory file preview */}
            <div className="mb-2">
              <p className="text-[10px] uppercase tracking-[0.14em] text-foreground/40 mb-3">Factory build output</p>
              <FactoryOutput roster={roster} orderRef={orderRef} />
            </div>
          </>
        )}
      </main>

      {!submitted && (
        <ActionBar
          variant="split-primary"
          leftAction={{
            id: 'back',
            label: 'Edit roster',
            tone: 'secondary',
            onClick: onBack,
          }}
          primaryAction={{
            id: 'submit',
            label: 'Approve & submit to factory',
            showArrow: true,
            onClick: () => setSubmitted(true),
          }}
        />
      )}
    </>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function Flow4() {
  const [view, setView] = useState<'roster' | 'proof'>('roster')
  const [roster, setRoster] = useState<Player[]>(INITIAL_ROSTER)
  const [orderRef] = useState(() => `GTS-2026-AOP-${String(Math.floor(Math.random() * 9000) + 1000)}`)

  const shell = (
    <>
      <USPBar message="Updates to Adizero Impact [Football] Collection" showChevron />
      <Header
        retailerName="GTS Test US - WHS (60203119000)"
        retailerEmail="White, Jonathan (External)"
        links={[
          { label: 'Orders', href: '#', active: false },
          { label: 'Designs', href: '#', active: true },
          { label: 'Catalog', href: '#', active: false },
          { label: 'Image Library', href: '#', active: false },
        ]}
        searchPlaceholder="Search"
      />
    </>
  )

  const footer = (
    <Footer user="retailer">
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6 py-4 text-[10px] tracking-[0.1em] uppercase text-foreground/50">
        {['Sales Tools/Help?', 'Terms & Conditions', 'FAQ', 'Privacy Notice', 'Need Help?'].map((s) => (
          <a key={s} href="#" className="hover:text-foreground transition-colors">{s}</a>
        ))}
        <span>&copy; 2026 adidas</span>
      </div>
    </Footer>
  )

  return (
    <div className="min-h-screen flex flex-col bg-white text-foreground">
      {shell}

      <div className="flex-1 flex flex-col">
        {view === 'roster' && (
          <RosterView
            roster={roster}
            onChange={setRoster}
            onGenerateProof={() => setView('proof')}
          />
        )}
        {view === 'proof' && (
          <ProofView
            roster={roster}
            onBack={() => setView('roster')}
            orderRef={orderRef}
          />
        )}
      </div>

      {footer}
    </div>
  )
}
