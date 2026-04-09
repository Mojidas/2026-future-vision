import { useState } from 'react'
import { ActionBar, Button, Footer, Header, Icon, Tabs, USPBar } from 'gts-central-library'

type LeadStatus = 'New' | 'Pending Approval' | 'Approved' | 'Quoted' | 'Won'

type Lead = {
  id: string
  clubName: string
  designName: string
  sport: string
  colours: string[]
  quantity: number
  quoteTotal: number
  status: LeadStatus
  dateCreated: string
  retailerRep: string
  notes: string
}

const INITIAL_LEADS: Lead[] = [
  {
    id: '1',
    clubName: 'Warriors FC',
    designName: 'Warriors Kit — Home',
    sport: 'Football',
    colours: ['Navy', 'Gold', 'White'],
    quantity: 24,
    quoteTotal: 1440,
    status: 'Pending Approval',
    dateCreated: '12 Mar 2026',
    retailerRep: 'J. White',
    notes: "Hi Coach — here's the design we discussed at the March fitting. We've kept the navy base with the gold side panel as you requested. Let me know if you'd like to adjust the collar or badge placement before we proceed.",
  },
  {
    id: '2',
    clubName: 'Eastside Hawks',
    designName: 'Hawks Away Strip',
    sport: 'Football',
    colours: ['White', 'Red', 'Black'],
    quantity: 18,
    quoteTotal: 990,
    status: 'Quoted',
    dateCreated: '8 Mar 2026',
    retailerRep: 'J. White',
    notes: "Hi team — your away strip quote is ready. White base with the red shoulder fade looks sharp. Sizes confirmed from your roster spreadsheet. Quote valid for 14 days.",
  },
  {
    id: '3',
    clubName: 'Northside United',
    designName: 'United Training Kit',
    sport: 'Football',
    colours: ['Royal Blue', 'White'],
    quantity: 32,
    quoteTotal: 1920,
    status: 'Won',
    dateCreated: '2 Mar 2026',
    retailerRep: 'J. White',
    notes: '',
  },
  {
    id: '4',
    clubName: 'Riverside Rovers',
    designName: 'Rovers Home Jersey',
    sport: 'Football',
    colours: ['Green', 'Yellow', 'White'],
    quantity: 20,
    quoteTotal: 1100,
    status: 'Won',
    dateCreated: '25 Feb 2026',
    retailerRep: 'J. White',
    notes: '',
  },
  {
    id: '5',
    clubName: 'Central City SC',
    designName: 'City SC Tournament Kit',
    sport: 'Football',
    colours: ['Charcoal', 'Orange'],
    quantity: 28,
    quoteTotal: 1680,
    status: 'New',
    dateCreated: '14 Mar 2026',
    retailerRep: 'J. White',
    notes: '',
  },
]

const STATUS_COLOURS: Record<LeadStatus, string> = {
  'New': 'bg-blue-50 text-blue-700 border border-blue-200',
  'Pending Approval': 'bg-amber-50 text-amber-700 border border-amber-200',
  'Approved': 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  'Quoted': 'bg-purple-50 text-purple-700 border border-purple-200',
  'Won': 'bg-foreground/5 text-foreground/60 border border-foreground/10',
}

const TABS = [
  { id: 'all', label: 'All' },
  { id: 'pending', label: 'Pending Approval' },
  { id: 'quoted', label: 'Quoted' },
  { id: 'won', label: 'Won' },
]

function ColourSwatch({ colour }: { colour: string }) {
  const map: Record<string, string> = {
    Navy: '#1a2744',
    Gold: '#c9a84c',
    White: '#ffffff',
    Red: '#cc2222',
    Black: '#111111',
    'Royal Blue': '#1a3fa0',
    Green: '#1a7a3c',
    Yellow: '#f5c518',
    Charcoal: '#3a3a3a',
    Orange: '#e05c1a',
    Purple: '#6b2fa0',
  }
  const bg = map[colour] ?? '#cccccc'
  const border = colour === 'White' ? 'border border-foreground/15' : ''
  return (
    <span
      title={colour}
      className={`inline-block w-3.5 h-3.5 rounded-full ${border}`}
      style={{ backgroundColor: bg }}
    />
  )
}

export default function Flow1() {
  const [leads, setLeads] = useState<Lead[]>(INITIAL_LEADS)
  const [view, setView] = useState<'dashboard' | 'approval'>('dashboard')
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState('all')
  const [approvedInSession, setApprovedInSession] = useState<string[]>([])

  const selectedLead = leads.find((l) => l.id === selectedLeadId) ?? null

  const filteredLeads = leads.filter((lead) => {
    if (activeTab === 'all') return true
    if (activeTab === 'pending') return lead.status === 'Pending Approval'
    if (activeTab === 'quoted') return lead.status === 'Quoted'
    if (activeTab === 'won') return lead.status === 'Won'
    return true
  })

  function openApprovalView(leadId: string) {
    setSelectedLeadId(leadId)
    setView('approval')
  }

  function handleApproveLead() {
    if (!selectedLeadId) return
    setLeads((prev) =>
      prev.map((l) =>
        l.id === selectedLeadId ? { ...l, status: 'Approved' as LeadStatus } : l
      )
    )
    setApprovedInSession((prev) => [...prev, selectedLeadId])
    setView('dashboard')
    setSelectedLeadId(null)
  }

  function handleBackToDashboard() {
    setView('dashboard')
    setSelectedLeadId(null)
  }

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
          <a key={s} href="#" className="hover:text-foreground transition-colors">
            {s}
          </a>
        ))}
        <span>&copy; 2026 adidas</span>
      </div>
    </Footer>
  )

  if (view === 'approval' && selectedLead) {
    return (
      <div className="min-h-screen flex flex-col bg-white text-foreground">
        {shell}

        <main className="flex-1 mx-auto w-full max-w-[1280px] px-6 py-8">
          <button
            onClick={handleBackToDashboard}
            className="flex items-center gap-1.5 text-sm text-foreground/50 hover:text-foreground transition-colors mb-8"
          >
            <Icon name="back" size="small" />
            Back to dashboard
          </button>

          <div className="max-w-[720px]">
            <p className="text-xs uppercase tracking-[0.14em] text-foreground/40 mb-1">Design Review</p>
            <h1 className="text-2xl font-medium tracking-tight mb-1">{selectedLead.designName}</h1>
            <p className="text-sm text-foreground/50 mb-8">{selectedLead.clubName}</p>

            <div className="grid grid-cols-[1fr_auto] gap-8 mb-8">
              {/* Design preview */}
              <div
                className="rounded-sm overflow-hidden aspect-[4/3] flex items-end relative"
                style={{
                  background: `linear-gradient(135deg, ${
                    selectedLead.colours[0] === 'Navy' ? '#1a2744' :
                    selectedLead.colours[0] === 'White' ? '#f0f0f0' :
                    selectedLead.colours[0] === 'Royal Blue' ? '#1a3fa0' :
                    selectedLead.colours[0] === 'Green' ? '#1a7a3c' :
                    selectedLead.colours[0] === 'Charcoal' ? '#3a3a3a' : '#cccccc'
                  } 60%, ${
                    selectedLead.colours[1] === 'Gold' ? '#c9a84c' :
                    selectedLead.colours[1] === 'Red' ? '#cc2222' :
                    selectedLead.colours[1] === 'White' ? '#f0f0f0' :
                    selectedLead.colours[1] === 'Yellow' ? '#f5c518' :
                    selectedLead.colours[1] === 'Orange' ? '#e05c1a' : '#999999'
                  } 100%)`,
                }}
              >
                <div className="w-full px-5 py-4 bg-gradient-to-t from-black/40 to-transparent">
                  <p className="text-white text-xs tracking-[0.12em] uppercase font-medium opacity-80">
                    adidas · {selectedLead.sport}
                  </p>
                </div>
              </div>

              {/* Summary panel */}
              <div className="w-48 flex flex-col gap-5">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.12em] text-foreground/40 mb-1.5">Colours</p>
                  <div className="flex flex-wrap gap-1.5 mb-1">
                    {selectedLead.colours.map((c) => (
                      <ColourSwatch key={c} colour={c} />
                    ))}
                  </div>
                  <p className="text-xs text-foreground/60">{selectedLead.colours.join(' / ')}</p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.12em] text-foreground/40 mb-1">Sport</p>
                  <p className="text-sm">{selectedLead.sport}</p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.12em] text-foreground/40 mb-1">Quantity</p>
                  <p className="text-sm">{selectedLead.quantity} units</p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.12em] text-foreground/40 mb-1">Quote total</p>
                  <p className="text-lg font-medium">${selectedLead.quoteTotal.toLocaleString()}</p>
                  <p className="text-[10px] text-foreground/40">${(selectedLead.quoteTotal / selectedLead.quantity).toFixed(0)} per unit</p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.12em] text-foreground/40 mb-1">Status</p>
                  <span className={`inline-block text-[10px] uppercase tracking-[0.1em] px-2 py-0.5 rounded-sm font-medium ${STATUS_COLOURS[selectedLead.status]}`}>
                    {selectedLead.status}
                  </span>
                </div>
              </div>
            </div>

            {selectedLead.notes && (
              <div className="border border-border rounded-sm p-5 bg-foreground/[0.02] mb-2">
                <p className="text-[10px] uppercase tracking-[0.12em] text-foreground/40 mb-2">Note from your retailer</p>
                <p className="text-sm text-foreground/70 leading-relaxed">{selectedLead.notes}</p>
              </div>
            )}
          </div>
        </main>

        <ActionBar
          variant="split-primary"
          leftAction={{
            id: 'request-changes',
            label: 'Request changes',
            tone: 'secondary',
            onClick: handleBackToDashboard,
          }}
          primaryAction={{
            id: 'approve',
            label: 'Approve design',
            showArrow: true,
            onClick: handleApproveLead,
          }}
        />

        {footer}
      </div>
    )
  }

  // Dashboard view
  return (
    <div className="min-h-screen flex flex-col bg-white text-foreground">
      {shell}

      <main className="flex-1 mx-auto w-full max-w-[1280px] px-6 py-8">
        <div className="flex items-baseline justify-between mb-6">
          <div>
            <h1 className="text-2xl font-medium tracking-tight">Partner Dashboard</h1>
            <p className="text-sm text-foreground/40 mt-0.5">{leads.length} active leads</p>
          </div>
          {approvedInSession.length > 0 && (
            <div className="flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-sm">
              <Icon name="checkmark" size="small" />
              {approvedInSession.length} design{approvedInSession.length > 1 ? 's' : ''} approved this session
            </div>
          )}
        </div>

        <Tabs
          items={TABS}
          value={activeTab}
          onValueChange={setActiveTab}
          className="mb-6"
        />

        {filteredLeads.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-foreground/30">
            <Icon name="folder" size="medium" />
            <p className="mt-3 text-sm">No leads in this stage</p>
          </div>
        ) : (
          <div className="border border-border rounded-sm overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-foreground/[0.02]">
                  <th className="text-left px-4 py-3 text-[10px] uppercase tracking-[0.12em] text-foreground/40 font-normal">Club / School</th>
                  <th className="text-left px-4 py-3 text-[10px] uppercase tracking-[0.12em] text-foreground/40 font-normal">Design</th>
                  <th className="text-left px-4 py-3 text-[10px] uppercase tracking-[0.12em] text-foreground/40 font-normal">Colours</th>
                  <th className="text-left px-4 py-3 text-[10px] uppercase tracking-[0.12em] text-foreground/40 font-normal">Status</th>
                  <th className="text-right px-4 py-3 text-[10px] uppercase tracking-[0.12em] text-foreground/40 font-normal">Quote</th>
                  <th className="text-left px-4 py-3 text-[10px] uppercase tracking-[0.12em] text-foreground/40 font-normal">Date</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody>
                {filteredLeads.map((lead, i) => (
                  <tr
                    key={lead.id}
                    className={`border-b border-border last:border-0 ${i % 2 === 0 ? '' : 'bg-foreground/[0.015]'}`}
                  >
                    <td className="px-4 py-3.5 font-medium">{lead.clubName}</td>
                    <td className="px-4 py-3.5 text-foreground/60">{lead.designName}</td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1">
                        {lead.colours.map((c) => (
                          <ColourSwatch key={c} colour={c} />
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`inline-block text-[10px] uppercase tracking-[0.1em] px-2 py-0.5 rounded-sm font-medium ${STATUS_COLOURS[lead.status]}`}>
                        {lead.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right tabular-nums">
                      ${lead.quoteTotal.toLocaleString()}
                    </td>
                    <td className="px-4 py-3.5 text-foreground/40 text-xs">{lead.dateCreated}</td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center justify-end gap-2">
                        {(lead.status === 'Pending Approval' || lead.status === 'Approved' || lead.status === 'Quoted' || lead.status === 'New') && (
                          <Button
                            variant="secondary-small"
                            label="Share design link"
                            onClick={() => openApprovalView(lead.id)}
                          />
                        )}
                        {lead.status === 'Won' && (
                          <Button
                            variant="muted"
                            label="Reorder"
                            showArrow
                          />
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      <ActionBar
        variant="split-primary"
        primaryAction={{
          id: 'new-lead',
          label: '+ New Lead',
          onClick: () => {},
        }}
      />

      {footer}
    </div>
  )
}
