import { useState } from 'react'

export interface AdminAccessibilityWorkspaceProps {
  onNavigate: (href: string) => void
}

type A11yTab = 'overview' | 'audit' | 'backlog' | 'testing'

export function AdminAccessibilityWorkspace({ onNavigate }: AdminAccessibilityWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<A11yTab>('overview')
  const [activeIssue, setActiveIssue] = useState<string | null>(null)

  // Top Nav matching Admin Dashboard
  const TopNav = () => (
    <header className="admin-button bg-[#1a1c1e] text-white sticky top-0 z-50 px-4 md:px-8 py-3 flex items-center justify-between shrink-0 border-b border-[#2d3135]">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-lg md:text-xl font-serif cursor-pointer" onClick={() => onNavigate('/admin')}>
          <span className="text-xl md:text-2xl text-emerald-500">🌿</span>
          <span className="hidden md:inline font-bold tracking-tight">YATREN <span className="text-emerald-400 text-[10px] font-sans font-bold tracking-widest uppercase ml-2 px-1.5 py-0.5 rounded border border-emerald-500/30 bg-emerald-500/10">Admin</span></span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="text-stone-400 hover:text-white font-bold text-xs bg-[#2d3135] px-3 py-1.5 rounded-lg transition-colors" onClick={() => onNavigate('/admin')}>
          ← Back to Command Center
        </button>
        <div className="w-8 h-8 bg-emerald-700 text-white rounded-full flex items-center justify-center font-bold text-xs">SA</div>
      </div>
    </header>
  )

  const handleOpenIssue = (id: string | null) => {
    setActiveIssue(id)
  }

  return (
    <div className="min-h-screen bg-stone-100 font-sans text-stone-900 pb-24 lg:pb-0 flex flex-col overflow-hidden">
      <TopNav />

      {/* Sub Header for Accessibility */}
      <div className="bg-white border-b border-stone-200 shrink-0 shadow-sm z-40">
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-serif text-stone-900 mb-0.5 flex items-center gap-2">Accessibility & Inclusive Design</h1>
            <p className="text-xs text-stone-500 font-medium">Monitor accessibility, identify barriers, and coordinate remediation.</p>
          </div>
          
          <div className="flex flex-col items-end gap-2">
            <div className="flex gap-4 text-xs font-bold overflow-x-auto hide-scrollbar w-full lg:w-auto">
              <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
                <span className="text-stone-400 uppercase tracking-wider text-[10px]">Open Issues</span>
                <span className="text-stone-900 text-lg font-mono">14</span>
              </div>
              <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
                <span className="text-red-500 uppercase tracking-wider text-[10px]">Critical Issues</span>
                <span className="text-red-600 text-lg font-mono">2</span>
              </div>
              <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
                <span className="text-emerald-500 uppercase tracking-wider text-[10px]">Resolved (30d)</span>
                <span className="text-emerald-600 text-lg font-mono">42</span>
              </div>
              <div className="flex flex-col items-center px-4 shrink-0">
                <span className="text-stone-400 uppercase tracking-wider text-[10px]">Last Audit</span>
                <span className="text-stone-900 text-sm mt-1 font-mono">Today, 04:00 AM</span>
              </div>
            </div>
          </div>
        </div>

        {/* View Toggle / Tabs */}
        {!activeIssue && (
          <div className="px-4 sm:px-6 lg:px-8 flex justify-between border-t border-stone-100 overflow-x-auto hide-scrollbar">
            <div className="flex gap-4">
              {[
                { id: 'overview', label: 'Accessibility Overview' },
                { id: 'audit', label: 'Audit Results' },
                { id: 'backlog', label: 'Remediation Backlog' },
                { id: 'testing', label: 'Testing Matrix' }
              ].map(tab => (
                <button 
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as A11yTab)} 
                  className={`py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${activeTab === tab.id ? 'border-[#1a1c1e] text-stone-900' : 'border-transparent text-stone-500 hover:text-stone-700'}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 py-2">
              <button className="admin-button bg-[#1a1c1e] text-white px-4 py-1.5 rounded text-xs font-bold shadow-sm hover:bg-stone-800 transition-colors">
                Run Accessibility Audit
              </button>
            </div>
          </div>
        )}
      </div>

      <main className="flex-1 overflow-hidden flex flex-col relative">

        {/* ================= VIEW: OVERVIEW ================= */}
        {activeTab === 'overview' && !activeIssue && (
          <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 max-w-[1800px] mx-auto w-full custom-scrollbar space-y-6">
            
            <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="font-bold text-stone-900 text-lg">Platform Conformance (WCAG 2.2 AA Target)</h3>
                  <p className="text-xs text-stone-500">Based on manual testing and automated axe-core evaluations.</p>
                </div>
                <button className="text-xs font-bold text-[#1a1c1e] border border-stone-300 px-3 py-1.5 rounded hover:bg-stone-50 transition-colors">Export Report</button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="border border-stone-100 rounded-lg p-4 bg-stone-50 flex flex-col">
                  <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-2">Screen Reader</div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xl">🟡</span>
                    <span className="font-bold text-amber-800">Needs Attention</span>
                  </div>
                  <p className="text-xs text-stone-600 mt-2">Dynamic AI Chat updates not consistently announced via live regions.</p>
                </div>
                
                <div className="border border-stone-100 rounded-lg p-4 bg-stone-50 flex flex-col">
                  <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-2">Keyboard Navigation</div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xl">🟢</span>
                    <span className="font-bold text-emerald-800">Passed</span>
                  </div>
                  <p className="text-xs text-stone-600 mt-2">All primary flows (Booking, Search) navigable via keyboard with visible focus.</p>
                </div>

                <div className="border border-stone-100 rounded-lg p-4 bg-stone-50 flex flex-col">
                  <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-2">Color & Contrast</div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xl">🟢</span>
                    <span className="font-bold text-emerald-800">Passed</span>
                  </div>
                  <p className="text-xs text-stone-600 mt-2">No contrast failures detected on primary brand colors or UI components.</p>
                </div>

                <div className="border border-stone-100 rounded-lg p-4 bg-stone-50 flex flex-col">
                  <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-2">Interactive GIS (Maps)</div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xl">🔴</span>
                    <span className="font-bold text-red-800">Failed</span>
                  </div>
                  <p className="text-xs text-stone-600 mt-2">Missing text alternatives for map-based destination safety alerts.</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm flex flex-col">
                <div className="p-4 border-b border-stone-200 bg-stone-50">
                  <h3 className="font-bold text-stone-900">Audit Coverage</h3>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-center space-y-6">
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <span className="text-stone-700">Public Pages (Homepage, Search)</span>
                      <span className="font-mono text-stone-900">Tested (100%)</span>
                    </div>
                    <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden"><div className="bg-emerald-500 w-full h-full"></div></div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <span className="text-stone-700">Traveler Booking Flow</span>
                      <span className="font-mono text-stone-900">Tested (100%)</span>
                    </div>
                    <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden"><div className="bg-emerald-500 w-full h-full"></div></div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <span className="text-stone-700">Host / Artisan Dashboard</span>
                      <span className="font-mono text-stone-900">Partial (85%)</span>
                    </div>
                    <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden"><div className="bg-amber-500 w-[85%] h-full"></div></div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <span className="text-stone-700">Admin Workspaces</span>
                      <span className="font-mono text-stone-900">Testing Required</span>
                    </div>
                    <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden"><div className="bg-stone-300 w-[10%] h-full"></div></div>
                  </div>
                </div>
              </div>

              <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm">
                <div className="p-4 border-b border-stone-200 bg-stone-50 flex justify-between items-center">
                  <h3 className="font-bold text-stone-900">Critical & High Priority Issues</h3>
                  <button className="text-[10px] text-stone-500 font-bold uppercase tracking-wider hover:text-stone-900">View All</button>
                </div>
                <div className="divide-y divide-stone-100">
                  <div className="p-4 hover:bg-stone-50 transition-colors cursor-pointer" onClick={() => handleOpenIssue('A11Y-921')}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="bg-red-100 text-red-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-red-200">Critical</span>
                      <span className="text-xs font-bold text-stone-900">Map-Only Safety Warnings</span>
                    </div>
                    <p className="text-xs text-stone-600">GIS map renders safety warnings without providing a list-based text alternative.</p>
                    <div className="text-[10px] text-stone-400 font-mono mt-2">Component: Destination Map • Owner: UX Team</div>
                  </div>
                  <div className="p-4 hover:bg-stone-50 transition-colors cursor-pointer">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="bg-red-100 text-red-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-red-200">Critical</span>
                      <span className="text-xs font-bold text-stone-900">Blocked Keyboard Navigation in Checkout</span>
                    </div>
                    <p className="text-xs text-stone-600">Focus trap fails in the payment modal, preventing keyboard users from submitting payment.</p>
                    <div className="text-[10px] text-stone-400 font-mono mt-2">Flow: Checkout • Owner: Engineering</div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* ================= VIEW: ISSUE DETAIL (EDITOR) ================= */}
        {activeIssue === 'A11Y-921' && (
          <div className="flex-1 flex flex-col lg:flex-row overflow-hidden max-w-[1800px] mx-auto w-full">
            
            {/* LEFT: Editor */}
            <div className="flex-1 bg-white flex flex-col min-w-0 overflow-y-auto custom-scrollbar p-6 lg:p-10 border-r border-stone-200">
              
              <div className="mb-6 pb-4 border-b border-stone-200">
                <button onClick={() => setActiveIssue(null)} className="text-stone-500 hover:text-stone-900 font-bold text-xs mb-4 flex items-center gap-1">← Back to Dashboard</button>
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-2xl font-serif text-stone-900 mb-2">Map-Only Safety Warnings</h2>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono bg-stone-100 text-stone-600 px-2 py-0.5 rounded border border-stone-200">A11Y-921</span>
                      <span className="bg-red-100 text-red-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-red-200">Critical Severity</span>
                      <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-amber-200">In Progress</span>
                    </div>
                  </div>
                  <button className="admin-button bg-[#1a1c1e] text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-stone-800 transition-colors">Mark as Resolved</button>
                </div>
              </div>

              <div className="space-y-8 max-w-3xl">
                
                {/* Description */}
                <div>
                  <h3 className="font-bold text-stone-900 text-sm border-b border-stone-100 pb-2 mb-3">Issue Description</h3>
                  <div className="text-sm text-stone-700 space-y-3">
                    <p><strong className="text-stone-900">What is wrong:</strong> The Destination GIS Map overlays red warning polygons for high-risk wildlife or weather areas. There is no off-map programmatic text alternative exposing these active warnings to screen reader users or keyboard-only users who cannot reliably pan the map.</p>
                    <p><strong className="text-stone-900">Who is affected:</strong> Users relying on assistive technologies (screen readers) and keyboard-only users.</p>
                    <p><strong className="text-stone-900">How to reproduce:</strong> Navigate to `/destinations/betla`. Turn on VoiceOver or NVDA. Tab through the map container. Notice that active safety zones are entirely skipped in the accessibility tree.</p>
                  </div>
                </div>

                {/* WCAG Standard */}
                <div>
                  <h3 className="font-bold text-stone-900 text-sm border-b border-stone-100 pb-2 mb-3">WCAG Standard</h3>
                  <div className="bg-stone-50 border border-stone-200 rounded p-4">
                    <div className="font-bold text-stone-900 text-xs mb-1">WCAG 2.1 - 1.1.1 Non-text Content (Level A)</div>
                    <p className="text-xs text-stone-600">All non-text content that is presented to the user has a text alternative that serves the equivalent purpose.</p>
                    <div className="mt-3 font-bold text-stone-900 text-xs mb-1">WCAG 2.1 - 2.1.1 Keyboard (Level A)</div>
                    <p className="text-xs text-stone-600">All functionality of the content is operable through a keyboard interface.</p>
                  </div>
                </div>

                {/* Suggested Remediation */}
                <div>
                  <h3 className="font-bold text-stone-900 text-sm border-b border-stone-100 pb-2 mb-3 flex items-center gap-2">
                    <span className="text-emerald-600">✨</span> Suggested Remediation
                  </h3>
                  <div className="bg-stone-900 rounded-lg p-4 font-mono text-sm text-stone-300">
                    <p className="mb-2 text-emerald-400">// Implementation Guidance:</p>
                    <p className="mb-4">Do not attempt to make the map polygons themselves focusable. Instead, provide a "List View" toggle or a visually hidden region (`aria-live="polite"`) that outputs active alerts.</p>
                    <pre className="text-xs">{`<!-- Suggested Structure -->
<div class="map-container">
  <!-- Map Canvas -->
</div>
<div class="sr-only" aria-live="polite">
  <h2>Active Safety Alerts for this region:</h2>
  <ul>
    <li>Heavy rain warning: Avoid river paths.</li>
  </ul>
</div>`}</pre>
                  </div>
                </div>

              </div>
            </div>

            {/* RIGHT: Assignment Panel */}
            <div className="w-full lg:w-[380px] bg-stone-50 flex flex-col shrink-0 custom-scrollbar overflow-y-auto border-l border-stone-200 p-6">
              <h3 className="font-bold text-stone-900 text-sm mb-4 uppercase tracking-wider text-[10px] text-stone-500">Issue Assignment</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1 block">Owner Team</label>
                  <select className="w-full border border-stone-300 rounded p-2 text-sm bg-white font-bold text-stone-900 outline-none focus:border-[#1a1c1e]">
                    <option>UX Engineering</option>
                    <option>Platform Safety</option>
                    <option>Content Management</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1 block">Target Resolution</label>
                  <input type="date" defaultValue="2026-09-01" className="w-full border border-stone-300 rounded p-2 text-sm bg-white font-bold text-stone-900 outline-none focus:border-[#1a1c1e]" />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1 block">Status</label>
                  <select className="w-full border border-stone-300 rounded p-2 text-sm bg-white font-bold text-stone-900 outline-none focus:border-[#1a1c1e]">
                    <option>In Progress</option>
                    <option>Open</option>
                    <option>Ready for Testing</option>
                    <option>Won't Fix</option>
                  </select>
                </div>
              </div>

              <h3 className="font-bold text-stone-900 text-sm mt-8 mb-4 uppercase tracking-wider text-[10px] text-stone-500">History</h3>
              <div className="border-l-2 border-stone-200 ml-2 pl-4 space-y-4 relative">
                <div className="relative">
                  <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 bg-stone-300 rounded-full border-2 border-stone-50"></div>
                  <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider">Aug 27, 2026 - 10:15 AM</div>
                  <div className="text-xs font-bold text-stone-900 mt-0.5">Status changed to In Progress</div>
                  <div className="text-[10px] text-stone-500">by Dev Team</div>
                </div>
                <div className="relative">
                  <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 bg-stone-300 rounded-full border-2 border-stone-50"></div>
                  <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider">Aug 26, 2026 - 02:40 PM</div>
                  <div className="text-xs font-bold text-stone-900 mt-0.5">Issue Logged via Manual Audit</div>
                  <div className="text-[10px] text-stone-500">by A11y Admin</div>
                </div>
              </div>
            </div>
            
          </div>
        )}

      </main>
    </div>
  )
}
