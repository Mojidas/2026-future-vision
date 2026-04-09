import { useState } from 'react'
import { ActionBar, Footer, Header, SelectField, USPBar } from 'gts-central-library'

// ─── Types ────────────────────────────────────────────────────────────────────

type PrimaryColour = 'Navy' | 'Royal Blue' | 'Forest Green' | 'Maroon' | 'Black' | 'Charcoal' | 'Purple'
type SecondaryColour = 'Gold' | 'Red' | 'Kelly Green' | 'Orange' | 'White' | 'Silver' | 'Light Blue' | 'Navy'
type AccentColour = 'White' | 'Black' | 'Gold' | 'Silver'

type Config = {
  primaryColour: PrimaryColour
  secondaryColour: SecondaryColour
  accentColour: AccentColour
  sport: string
  league: string
  ageLevel: string
}

type RuleStatus = 'pass' | 'warn' | 'fail'
type RuleZone = 'logo' | 'number' | 'side-panel' | 'body'

type Rule = {
  id: string
  label: string
  source: string
  detail: (config: Config) => string
  status: (config: Config) => RuleStatus
  zone?: RuleZone
}

// ─── Colour data ──────────────────────────────────────────────────────────────

const PRIMARY_HEX: Record<PrimaryColour, string> = {
  'Navy': '#1b2a4a',
  'Royal Blue': '#1a3fa0',
  'Forest Green': '#1a5c2a',
  'Maroon': '#6e1a1a',
  'Black': '#111111',
  'Charcoal': '#3a3a3a',
  'Purple': '#5a1f8a',
}

const SECONDARY_HEX: Record<SecondaryColour, string> = {
  'Gold': '#c9a84c',
  'Red': '#cc2222',
  'Kelly Green': '#2ea04c',
  'Orange': '#e05c1a',
  'White': '#f5f5f5',
  'Silver': '#b0b0b0',
  'Light Blue': '#4aa0e0',
  'Navy': '#1b2a4a',
}

const ACCENT_HEX: Record<AccentColour, string> = {
  'White': '#f5f5f5',
  'Black': '#111111',
  'Gold': '#c9a84c',
  'Silver': '#b0b0b0',
}

const DARK_SECONDARIES: SecondaryColour[] = ['Navy']
const DARK_ACCENTS: AccentColour[] = ['Black']
const METALLIC: string[] = ['Gold', 'Silver']

function isPrimaryDark(): boolean { return true } // all primaries are dark
function isSecondaryDark(c: SecondaryColour): boolean { return DARK_SECONDARIES.includes(c) }
function isAccentDark(c: AccentColour): boolean { return DARK_ACCENTS.includes(c) }

function primaryContrasts(accent: AccentColour): boolean {
  return isPrimaryDark() !== isAccentDark(accent)
}

function panelContrasts(secondary: SecondaryColour): boolean {
  return isPrimaryDark() !== isSecondaryDark(secondary)
}

function isMetal(c: string): boolean { return METALLIC.includes(c) }

// ─── Rule sets ────────────────────────────────────────────────────────────────

const RULES: Record<string, Rule[]> = {
  'Football-NCAA': [
    {
      id: 'f-ncaa-number-size',
      label: 'Jersey number height ≥ 8" front / 10" back',
      source: 'NCAA Rule 1-4-3',
      detail: () => 'Smart default applied: 8" front, 10" back. Numbers positioned in compliance zone.',
      status: () => 'pass',
      zone: 'number',
    },
    {
      id: 'f-ncaa-colour-count',
      label: 'Maximum 3 colour zones',
      source: 'NCAA Rule 1-4-1',
      detail: (c) => {
        const count = new Set([c.primaryColour, c.secondaryColour, c.accentColour]).size
        return count <= 3
          ? `${count} colours detected (${[...new Set([c.primaryColour, c.secondaryColour, c.accentColour])].join(', ')}) — within limit.`
          : `${count} colours detected — maximum is 3. Consolidate accent and secondary colours.`
      },
      status: (c) => new Set([c.primaryColour, c.secondaryColour, c.accentColour]).size <= 3 ? 'pass' : 'fail',
      zone: 'body',
    },
    {
      id: 'f-ncaa-logo-size',
      label: 'Manufacturer logo ≤ 2.25 sq in',
      source: 'NCAA Rule 1-5-1',
      detail: () => 'Smart default: logo sized to 2.1 sq in, positioned left chest. Compliant.',
      status: () => 'pass',
      zone: 'logo',
    },
    {
      id: 'f-ncaa-number-contrast',
      label: 'Number contrast with jersey body',
      source: 'NCAA Rule 1-4-2',
      detail: (c) => primaryContrasts(c.accentColour)
        ? `${c.accentColour} numbers on ${c.primaryColour} body — contrast requirement met.`
        : `${c.accentColour} numbers on ${c.primaryColour} — insufficient contrast. Switch to White or Gold.`,
      status: (c) => primaryContrasts(c.accentColour) ? 'pass' : 'fail',
      zone: 'number',
    },
    {
      id: 'f-ncaa-panel-contrast',
      label: 'Side panels must contrast body colour',
      source: 'NCAA Rule 1-4-1b',
      detail: (c) => panelContrasts(c.secondaryColour)
        ? `${c.secondaryColour} panels contrast ${c.primaryColour} body — visiting team conflict unlikely.`
        : `${c.secondaryColour} panels do not sufficiently contrast ${c.primaryColour} body. Visiting team conflict possible.`,
      status: (c) => panelContrasts(c.secondaryColour) ? 'pass' : 'warn',
      zone: 'side-panel',
    },
  ],

  'Football-NFHS': [
    {
      id: 'f-nfhs-number-size',
      label: 'Jersey number height ≥ 8" front',
      source: 'NFHS Rule 1-5-1a',
      detail: () => 'Smart default applied: 8" front. Numbers positioned in compliance zone.',
      status: () => 'pass',
      zone: 'number',
    },
    {
      id: 'f-nfhs-metallic',
      label: 'No metallic colours as dominant',
      source: 'NFHS Rule 1-5-1c',
      detail: (c) => isMetal(c.primaryColour)
        ? `${c.primaryColour} is metallic and cannot be the dominant jersey colour. Change primary colour.`
        : isMetal(c.secondaryColour)
          ? `${c.secondaryColour} panels are metallic — verify this is not the dominant surface area.`
          : 'No metallic dominant colours detected — compliant.',
      status: (c) => isMetal(c.primaryColour) ? 'fail' : isMetal(c.secondaryColour) ? 'warn' : 'pass',
      zone: 'body',
    },
    {
      id: 'f-nfhs-logo-size',
      label: 'Manufacturer logo ≤ 2¼ sq in',
      source: 'NFHS Rule 1-5-2',
      detail: () => 'Smart default: logo sized to 2.1 sq in, positioned left chest. Compliant.',
      status: () => 'pass',
      zone: 'logo',
    },
    {
      id: 'f-nfhs-number-contrast',
      label: 'Number must clearly contrast jersey',
      source: 'NFHS Rule 1-5-1a',
      detail: (c) => primaryContrasts(c.accentColour)
        ? `${c.accentColour} numbers on ${c.primaryColour} — contrast sufficient.`
        : `${c.accentColour} on ${c.primaryColour} — insufficient contrast. Change accent colour.`,
      status: (c) => primaryContrasts(c.accentColour) ? 'pass' : 'fail',
      zone: 'number',
    },
    {
      id: 'f-nfhs-team-name',
      label: 'School or team name on front of jersey',
      source: 'NFHS Rule 1-5-1b',
      detail: () => 'Team name placement area reserved on front chest. Smart default applied.',
      status: () => 'pass',
      zone: 'logo',
    },
  ],

  'Basketball-NCAA': [
    {
      id: 'b-ncaa-numbers',
      label: 'Legal number digits: 0–5 and 00–55',
      source: 'NCAA Rule 1-22-3',
      detail: () => 'Default number 3 is legal. Numbers 6–9 and any digit above 5 are prohibited.',
      status: () => 'pass',
      zone: 'number',
    },
    {
      id: 'b-ncaa-contrast',
      label: 'Number / name must contrast jersey ≥ 3:1',
      source: 'NCAA Rule 1-22-2',
      detail: (c) => primaryContrasts(c.accentColour)
        ? `${c.accentColour} on ${c.primaryColour} — estimated contrast ratio sufficient.`
        : `${c.accentColour} on ${c.primaryColour} — estimated contrast below 3:1 threshold.`,
      status: (c) => primaryContrasts(c.accentColour) ? 'pass' : 'fail',
      zone: 'number',
    },
    {
      id: 'b-ncaa-logo',
      label: 'Manufacturer logo ≤ 2.25 sq in',
      source: 'NCAA Rule 1-22-4',
      detail: () => 'Smart default: logo positioned at 2.1 sq in, left chest. Compliant.',
      status: () => 'pass',
      zone: 'logo',
    },
    {
      id: 'b-ncaa-name',
      label: 'Player name or institution name on back',
      source: 'NCAA Rule 1-22-1',
      detail: () => 'Smart default: name placement reserved on back above number.',
      status: () => 'pass',
      zone: 'body',
    },
  ],

  'Basketball-NFHS': [
    {
      id: 'b-nfhs-numbers',
      label: 'Legal number digits: 0–5 and 00–55',
      source: 'NFHS Rule 3-4-1',
      detail: () => 'Default number 3 is legal. Numbers using 6, 7, 8, or 9 as a digit are illegal.',
      status: () => 'pass',
      zone: 'number',
    },
    {
      id: 'b-nfhs-contrast',
      label: 'Number must clearly contrast jersey',
      source: 'NFHS Rule 3-4-3',
      detail: (c) => primaryContrasts(c.accentColour)
        ? `${c.accentColour} on ${c.primaryColour} — contrast sufficient.`
        : `${c.accentColour} on ${c.primaryColour} — contrast insufficient. Switch to White or Gold.`,
      status: (c) => primaryContrasts(c.accentColour) ? 'pass' : 'fail',
      zone: 'number',
    },
    {
      id: 'b-nfhs-side-colour',
      label: 'Side inserts must match one official team colour',
      source: 'NFHS Rule 3-4-2',
      detail: (c) => `${c.secondaryColour} side inserts — verify this is a registered team colour.`,
      status: () => 'warn',
      zone: 'side-panel',
    },
    {
      id: 'b-nfhs-name',
      label: 'Name above number on back',
      source: 'NFHS Rule 3-4-4',
      detail: () => 'Smart default: name placement reserved above number on back.',
      status: () => 'pass',
      zone: 'body',
    },
  ],

  'Soccer-NCAA': [
    {
      id: 's-ncaa-numbers',
      label: 'Jersey numbers 1–99 required',
      source: 'NCAA Rule 4-1-1',
      detail: () => 'Numbers in range 1–99 — compliant.',
      status: () => 'pass',
      zone: 'number',
    },
    {
      id: 's-ncaa-gk',
      label: 'GK jersey must differ from all outfield',
      source: 'NCAA Rule 4-1-2',
      detail: (c) => `GK option auto-generated using ${c.accentColour} base — distinct from ${c.primaryColour} outfield kit.`,
      status: () => 'pass',
      zone: 'body',
    },
    {
      id: 's-ncaa-logo',
      label: 'No advertising; manufacturer logo only',
      source: 'NCAA Rule 4-1-4',
      detail: () => 'Only manufacturer logo (≤ 2.25 sq in) and institutional logo permitted.',
      status: () => 'pass',
      zone: 'logo',
    },
    {
      id: 's-ncaa-contrast',
      label: 'Number clearly visible on jersey',
      source: 'NCAA Rule 4-1-1',
      detail: (c) => primaryContrasts(c.accentColour)
        ? `${c.accentColour} numbers on ${c.primaryColour} — visible.`
        : `${c.accentColour} on ${c.primaryColour} — may be difficult to read. Referee discretion applies.`,
      status: (c) => primaryContrasts(c.accentColour) ? 'pass' : 'warn',
      zone: 'number',
    },
  ],

  'Soccer-NFHS': [
    {
      id: 's-nfhs-numbers',
      label: 'Jersey numbers required on back, min 6" tall',
      source: 'NFHS Rule 4-1-1a',
      detail: () => 'Numbers 1–99, minimum 6" tall on back. Smart default applied.',
      status: () => 'pass',
      zone: 'number',
    },
    {
      id: 's-nfhs-maroon',
      label: 'Avoid dark red as primary (referee conflict)',
      source: 'NFHS Recommendation 4-1',
      detail: (c) => c.primaryColour === 'Maroon'
        ? `${c.primaryColour} may conflict with the referee's black uniform. Confirm with league official.`
        : 'Primary colour does not conflict with standard referee uniform.',
      status: (c) => c.primaryColour === 'Maroon' ? 'warn' : 'pass',
      zone: 'body',
    },
    {
      id: 's-nfhs-gk',
      label: 'GK jersey distinct from all outfield and opponents',
      source: 'NFHS Rule 4-1-2',
      detail: (c) => `GK option auto-generated using ${c.accentColour} base — distinct from ${c.primaryColour} outfield kit.`,
      status: () => 'pass',
      zone: 'body',
    },
    {
      id: 's-nfhs-contrast',
      label: 'Number contrast with jersey',
      source: 'NFHS Rule 4-1-1b',
      detail: (c) => primaryContrasts(c.accentColour)
        ? `${c.accentColour} numbers on ${c.primaryColour} — compliant.`
        : `${c.accentColour} on ${c.primaryColour} — insufficient contrast. Change accent colour.`,
      status: (c) => primaryContrasts(c.accentColour) ? 'pass' : 'fail',
      zone: 'number',
    },
  ],
}

// ─── Jersey preview ───────────────────────────────────────────────────────────

function JerseyPreview({ config, violations }: { config: Config; violations: Set<RuleZone> }) {
  const primary = PRIMARY_HEX[config.primaryColour as PrimaryColour] ?? '#1b2a4a'
  const secondary = SECONDARY_HEX[config.secondaryColour as SecondaryColour] ?? '#c9a84c'
  const accent = ACCENT_HEX[config.accentColour as AccentColour] ?? '#f5f5f5'

  const logoWarn = violations.has('logo')
  const numberWarn = violations.has('number')
  const panelWarn = violations.has('side-panel')
  const bodyWarn = violations.has('body')

  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 200 230" xmlns="http://www.w3.org/2000/svg" className="w-52 h-auto drop-shadow-md">
        {/* Left sleeve */}
        <polygon points="5,18 55,18 55,72 22,72" fill={primary} />
        {/* Right sleeve */}
        <polygon points="145,18 195,18 178,72 145,72" fill={primary} />
        {/* Main body */}
        <rect x="22" y="18" width="156" height="198" rx="2" fill={primary} />
        {/* Left side panel */}
        <rect x="22" y="18" width="28" height="198" fill={secondary} />
        {/* Right side panel */}
        <rect x="150" y="18" width="28" height="198" fill={secondary} />
        {/* Side panel violation overlay */}
        {panelWarn && (
          <>
            <rect x="22" y="18" width="28" height="198" fill="#f59e0b" opacity="0.3" />
            <rect x="150" y="18" width="28" height="198" fill="#f59e0b" opacity="0.3" />
          </>
        )}
        {/* Collar V-neck */}
        <polygon points="78,18 122,18 100,52" fill="#ffffff" opacity="0.12" />
        <polygon points="78,18 122,18 100,52" fill="none" stroke={accent} strokeWidth="1" opacity="0.35" />
        {/* Body violation overlay */}
        {bodyWarn && <rect x="22" y="18" width="156" height="198" rx="2" fill="#ef4444" opacity="0.1" />}
        {/* Shoulder stripe */}
        <line x1="22" y1="62" x2="178" y2="62" stroke={secondary} strokeWidth="6" opacity="0.5" />
        {/* Logo zone */}
        <rect
          x="54" y="28" width="40" height="28" rx="2"
          fill="none"
          stroke={logoWarn ? '#f59e0b' : accent}
          strokeWidth={logoWarn ? 1.5 : 1}
          strokeDasharray="3,2"
          opacity={logoWarn ? 1 : 0.45}
        />
        <text x="74" y="46" textAnchor="middle" fontSize="8" fontWeight="600" fill={logoWarn ? '#f59e0b' : accent} opacity={logoWarn ? 1 : 0.55} letterSpacing="0.06em">
          adidas
        </text>
        {logoWarn && (
          <g transform="translate(91, 22)">
            <circle r="6" fill="#f59e0b" />
            <text textAnchor="middle" dy="4" fontSize="8" fill="white" fontWeight="bold">!</text>
          </g>
        )}
        {/* Number */}
        <text
          x="100" y="158"
          textAnchor="middle"
          fontSize="76"
          fontWeight="700"
          fill={numberWarn ? '#ef4444' : accent}
          opacity={numberWarn ? 0.85 : 0.92}
          letterSpacing="-2"
        >
          3
        </text>
        {numberWarn && (
          <g transform="translate(133, 108)">
            <circle r="8" fill="#ef4444" />
            <text textAnchor="middle" dy="4" fontSize="10" fill="white" fontWeight="bold">!</text>
          </g>
        )}
      </svg>

      {/* Colour legend */}
      <div className="flex items-center gap-4 mt-4 text-xs text-foreground/50">
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: primary }} />
          {config.primaryColour}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full border border-foreground/10" style={{ backgroundColor: secondary }} />
          {config.secondaryColour}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full border border-foreground/10" style={{ backgroundColor: accent }} />
          {config.accentColour}
        </span>
      </div>
    </div>
  )
}

// ─── Rule row ─────────────────────────────────────────────────────────────────

function RuleRow({ rule, config }: { rule: Rule; config: Config }) {
  const status = rule.status(config)
  const detail = rule.detail(config)

  const icon = status === 'pass' ? '✓' : status === 'warn' ? '⚠' : '✕'
  const iconColour = status === 'pass' ? 'text-emerald-500' : status === 'warn' ? 'text-amber-500' : 'text-red-500'
  const labelColour = status === 'pass' ? 'text-foreground' : status === 'warn' ? 'text-amber-700' : 'text-red-700'
  const bg = status === 'pass' ? 'border-border' : status === 'warn' ? 'bg-amber-50 border-amber-100' : 'bg-red-50 border-red-100'

  return (
    <div className={`px-4 py-3 border rounded-sm ${bg}`}>
      <div className="flex items-start gap-2.5">
        <span className={`mt-0.5 shrink-0 text-base leading-none ${iconColour}`}>{icon}</span>
        <div className="flex-1 min-w-0">
          <p className={`text-sm font-medium ${labelColour}`}>{rule.label}</p>
          <p className="text-xs text-foreground/50 mt-0.5">{detail}</p>
        </div>
        <span className="text-[10px] text-foreground/30 shrink-0 mt-0.5 font-mono">{rule.source}</span>
      </div>
    </div>
  )
}

// ─── Options ──────────────────────────────────────────────────────────────────

const PRIMARY_OPTIONS: { value: string; label: string }[] = [
  'Navy', 'Royal Blue', 'Forest Green', 'Maroon', 'Black', 'Charcoal', 'Purple',
].map((v) => ({ value: v, label: v }))

const SECONDARY_OPTIONS: { value: string; label: string }[] = [
  'Gold', 'Red', 'Kelly Green', 'Orange', 'White', 'Silver', 'Light Blue', 'Navy',
].map((v) => ({ value: v, label: v }))

const ACCENT_OPTIONS: { value: string; label: string }[] = [
  'White', 'Black', 'Gold', 'Silver',
].map((v) => ({ value: v, label: v }))

const SPORT_OPTIONS = ['Football', 'Basketball', 'Soccer'].map((v) => ({ value: v, label: v }))
const LEAGUE_OPTIONS = ['NCAA', 'NFHS'].map((v) => ({ value: v, label: v }))
const AGE_OPTIONS = ['Varsity', 'JV', 'Youth'].map((v) => ({ value: v, label: v }))

// ─── Main component ───────────────────────────────────────────────────────────

const DEFAULT: Config = {
  primaryColour: 'Navy',
  secondaryColour: 'Gold',
  accentColour: 'White',
  sport: 'Football',
  league: 'NCAA',
  ageLevel: 'Varsity',
}

export default function Flow2() {
  const [config, setConfig] = useState<Config>(DEFAULT)

  function update<K extends keyof Config>(key: K, value: Config[K]) {
    setConfig((prev) => ({ ...prev, [key]: value }))
  }

  const ruleKey = `${config.sport}-${config.league}`
  const rules = RULES[ruleKey] ?? []

  const statusCounts = rules.reduce(
    (acc, rule) => { acc[rule.status(config)]++; return acc },
    { pass: 0, warn: 0, fail: 0 } as Record<RuleStatus, number>
  )

  const violations = new Set(
    rules
      .filter((r) => r.status(config) !== 'pass' && r.zone)
      .map((r) => r.zone as RuleZone)
  )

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

      <main className="flex-1 flex overflow-hidden">
        {/* Left panel — Configuration */}
        <div className="w-72 shrink-0 border-r border-border overflow-y-auto">
          <div className="px-5 py-5 border-b border-border">
            <p className="text-[10px] uppercase tracking-[0.14em] text-foreground/40 mb-0.5">Sport Configuration</p>
            <h1 className="text-lg font-medium tracking-tight">Team Identity Setup</h1>
          </div>

          <div className="px-5 py-5 border-b border-border">
            <p className="text-[10px] uppercase tracking-[0.14em] text-foreground/40 mb-4">Team Colours</p>
            <div className="flex flex-col gap-3">
              <SelectField
                label="Primary colour"
                options={PRIMARY_OPTIONS}
                value={config.primaryColour}
                onChange={(v) => update('primaryColour', v as PrimaryColour)}
              />
              <SelectField
                label="Secondary / panels"
                options={SECONDARY_OPTIONS}
                value={config.secondaryColour}
                onChange={(v) => update('secondaryColour', v as SecondaryColour)}
              />
              <SelectField
                label="Numbers / text"
                options={ACCENT_OPTIONS}
                value={config.accentColour}
                onChange={(v) => update('accentColour', v as AccentColour)}
              />
            </div>
          </div>

          <div className="px-5 py-5">
            <p className="text-[10px] uppercase tracking-[0.14em] text-foreground/40 mb-4">Sport & League</p>
            <div className="flex flex-col gap-3">
              <SelectField
                label="Sport"
                options={SPORT_OPTIONS}
                value={config.sport}
                onChange={(v) => update('sport', v)}
              />
              <SelectField
                label="League / governing body"
                options={LEAGUE_OPTIONS}
                value={config.league}
                onChange={(v) => update('league', v)}
              />
              <SelectField
                label="Age level"
                options={AGE_OPTIONS}
                value={config.ageLevel}
                onChange={(v) => update('ageLevel', v)}
              />
            </div>
          </div>
        </div>

        {/* Right panel — Preview + rules */}
        <div className="flex-1 overflow-y-auto flex flex-col lg:flex-row">
          {/* Jersey preview column */}
          <div className="lg:w-72 shrink-0 flex flex-col items-center px-8 pt-8 pb-6 border-b lg:border-b-0 lg:border-r border-border bg-foreground/[0.015]">
            <p className="text-[10px] uppercase tracking-[0.14em] text-foreground/40 mb-5 self-start">Garment Preview</p>
            <JerseyPreview config={config} violations={violations} />

            <div className="mt-6 w-full grid grid-cols-3 gap-2 text-center">
              <div className="rounded-sm py-2.5 bg-emerald-50 border border-emerald-100">
                <p className="text-lg font-medium text-emerald-700">{statusCounts.pass}</p>
                <p className="text-[10px] uppercase tracking-[0.1em] text-emerald-600/60">Pass</p>
              </div>
              <div className={`rounded-sm py-2.5 border ${statusCounts.warn > 0 ? 'bg-amber-50 border-amber-100' : 'bg-foreground/[0.02] border-border'}`}>
                <p className={`text-lg font-medium ${statusCounts.warn > 0 ? 'text-amber-700' : 'text-foreground/25'}`}>{statusCounts.warn}</p>
                <p className={`text-[10px] uppercase tracking-[0.1em] ${statusCounts.warn > 0 ? 'text-amber-600/60' : 'text-foreground/20'}`}>Warn</p>
              </div>
              <div className={`rounded-sm py-2.5 border ${statusCounts.fail > 0 ? 'bg-red-50 border-red-100' : 'bg-foreground/[0.02] border-border'}`}>
                <p className={`text-lg font-medium ${statusCounts.fail > 0 ? 'text-red-700' : 'text-foreground/25'}`}>{statusCounts.fail}</p>
                <p className={`text-[10px] uppercase tracking-[0.1em] ${statusCounts.fail > 0 ? 'text-red-600/60' : 'text-foreground/20'}`}>Fail</p>
              </div>
            </div>
          </div>

          {/* Rules list column */}
          <div className="flex-1 px-6 pt-6 pb-6 overflow-y-auto">
            <div className="flex items-baseline justify-between mb-4">
              <p className="text-[10px] uppercase tracking-[0.14em] text-foreground/40">Applied Rules</p>
              <p className="text-xs text-foreground/30">{config.sport} · {config.league} · {config.ageLevel}</p>
            </div>

            <div className="flex flex-col gap-2">
              {rules.map((rule) => (
                <RuleRow key={rule.id} rule={rule} config={config} />
              ))}
            </div>

            {statusCounts.fail > 0 && (
              <div className="mt-4 px-4 py-3 bg-red-50 border border-red-200 rounded-sm">
                <p className="text-xs font-medium text-red-700">
                  {statusCounts.fail} compliance violation{statusCounts.fail > 1 ? 's' : ''} detected
                </p>
                <p className="text-xs text-red-600/70 mt-0.5">
                  Resolve failing rules before submitting. Changing primary or accent colour may resolve these automatically.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      <ActionBar
        variant="split-primary"
        leftAction={{
          id: 'save-draft',
          label: 'Save draft',
          tone: 'secondary',
          onClick: () => {},
        }}
        primaryAction={{
          id: 'apply',
          label: statusCounts.fail > 0 ? 'Apply anyway' : 'Apply configuration',
          showArrow: true,
          onClick: () => {},
        }}
      />

      {footer}
    </div>
  )
}
