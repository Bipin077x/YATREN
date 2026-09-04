import { useState } from 'react'

export interface AdminSeoWorkspaceProps {
  onNavigate: (href: string) => void
}

type SeoTab = 'health' | 'pages' | 'technical' | 'performance'

export function AdminSeoWorkspace({ onNavigate }: AdminSeoWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<SeoTab>('health')
  const [activePageId, setActivePageId] = useState<string | null>(null)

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

  const handleOpenPage = (id: string | null) => {
    setActivePageId(id)
  }

  return (
    <div className="min-h-screen bg-stone-100 font-sans text-stone-900 pb-24 lg:pb-0 flex flex-col overflow-hidden">
      <TopNav />

      {/* Sub Header for SEO Workspace */}
      <div className="bg-white border-b border-stone-200 shrink-0 shadow-sm z-40">
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-serif text-stone-900 mb-0.5 flex items-center gap-2">SEO & Discoverability</h1>
            <p className="text-xs text-stone-500 font-medium">Manage search visibility, metadata, indexing, structured content, and technical SEO.</p>
          </div>
          
          <div className="flex flex-col items-end gap-2">
            <div className="flex gap-4 text-xs font-bold overflow-x-auto hide-scrollbar w-full lg:w-auto">
              <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
                <span className="text-stone-400 uppercase tracking-wider text-[10px]">Indexed Pages</span>
                <span className="text-stone-900 text-lg font-mono">1,402</span>
              </div>
              <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
                <span className="text-stone-400 uppercase tracking-wider text-[10px]">Search Impressions (30d)</span>
                <span className="text-stone-900 text-lg font-mono">1.2M</span>
              </div>
              <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
                <span className="text-amber-500 uppercase tracking-wider text-[10px]">SEO Issues</span>
                <span className="text-amber-600 text-lg font-mono">14</span>
              </div>
              <div className="flex flex-col items-center px-4 shrink-0">
                <span className="text-emerald-500 uppercase tracking-wider text-[10px]">Sitemap Status</span>
                <span className="text-emerald-600 text-lg flex items-center gap-1"><span>🟢</span> Valid</span>
              </div>
            </div>
          </div>
        </div>

        {/* View Toggle / Tabs */}
        {!activePageId && (
          <div className="px-4 sm:px-6 lg:px-8 flex justify-between border-t border-stone-100 overflow-x-auto hide-scrollbar">
            <div className="flex gap-4">
              {[
                { id: 'health', label: 'SEO Health' },
                { id: 'pages', label: 'Page SEO Library' },
                { id: 'technical', label: 'Technical & Indexing' },
                { id: 'performance', label: 'Search Performance' }
              ].map(tab => (
                <button 
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as SeoTab)} 
                  className={`py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${activeTab === tab.id ? 'border-[#1a1c1e] text-stone-900' : 'border-transparent text-stone-500 hover:text-stone-700'}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 py-2">
              <button className="bg-white border border-stone-300 text-stone-700 px-4 py-1.5 rounded text-xs font-bold shadow-sm hover:bg-stone-50 transition-colors">
                Run SEO Audit
              </button>
            </div>
          </div>
        )}
      </div>

      <main className="flex-1 overflow-hidden flex flex-col relative">

        {/* Floating AI Assistant Callout */}
        <div className="absolute bottom-6 right-6 z-50 max-w-sm hidden md:block">
          <div className="bg-white border border-stone-200 shadow-xl rounded-2xl p-4">
            <h3 className="font-bold text-stone-900 flex items-center gap-2 mb-2"><span className="text-xl">🤖</span> SEO Assistant</h3>
            <p className="text-xs text-stone-600 mb-3">Ask for help optimizing meta descriptions or finding broken internal links.</p>
            <div className="space-y-2">
              <button className="text-[10px] text-left font-bold text-stone-700 bg-stone-50 border border-stone-200 p-2 rounded-lg hover:bg-stone-100 w-full transition-colors">"Draft a meta description for the Betla National Park destination page."</button>
            </div>
          </div>
        </div>

        {/* ================= VIEW: SEO HEALTH ================= */}
        {activeTab === 'health' && !activePageId && (
          <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 max-w-[1800px] mx-auto w-full custom-scrollbar space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white border border-emerald-200 rounded-xl p-5 shadow-sm">
                <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-2">Technical Indexing</div>
                <div className="flex items-center gap-3">
                  <div className="text-3xl">🟢</div>
                  <div>
                    <div className="text-lg font-bold text-emerald-900 font-mono">98/100</div>
                    <div className="text-xs text-stone-500">Robots.txt & Sitemap Valid</div>
                  </div>
                </div>
              </div>
              <div className="bg-white border border-emerald-200 rounded-xl p-5 shadow-sm">
                <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-2">Core Web Vitals</div>
                <div className="flex items-center gap-3">
                  <div className="text-3xl">🟢</div>
                  <div>
                    <div className="text-lg font-bold text-emerald-900 font-mono">Fast</div>
                    <div className="text-xs text-stone-500">LCP &lt; 2.5s • CLS &lt; 0.1</div>
                  </div>
                </div>
              </div>
              <div className="bg-white border border-amber-200 rounded-xl p-5 shadow-sm">
                <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-2">Content Metadata</div>
                <div className="flex items-center gap-3">
                  <div className="text-3xl">🟡</div>
                  <div>
                    <div className="text-lg font-bold text-amber-900 font-mono">82/100</div>
                    <div className="text-xs text-stone-500">14 Missing Meta Descriptions</div>
                  </div>
                </div>
              </div>
              <div className="bg-white border border-amber-200 rounded-xl p-5 shadow-sm">
                <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-2">Structured Data</div>
                <div className="flex items-center gap-3">
                  <div className="text-3xl">🟡</div>
                  <div>
                    <div className="text-lg font-bold text-amber-900 font-mono">90/100</div>
                    <div className="text-xs text-stone-500">2 Schema Validation Warnings</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm">
              <div className="p-4 border-b border-stone-200 bg-stone-50 flex justify-between items-center">
                <h3 className="font-bold text-stone-900">SEO Issue Summary</h3>
                <span className="text-xs text-stone-500 font-mono">Last Audit: Today, 08:00 AM</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-white border-b border-stone-100">
                    <tr>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Severity</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Issue</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Affected Pages</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    <tr className="hover:bg-amber-50/30 transition-colors">
                      <td className="px-5 py-4"><span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-amber-200">Medium</span></td>
                      <td className="px-5 py-4 font-bold text-stone-700 text-xs">Missing Meta Description</td>
                      <td className="px-5 py-4 text-stone-600 text-xs font-mono">14 Pages</td>
                      <td className="px-5 py-4"><button className="text-xs font-bold text-[#1a1c1e] hover:underline">View Pages</button></td>
                    </tr>
                    <tr className="hover:bg-amber-50/30 transition-colors">
                      <td className="px-5 py-4"><span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-amber-200">Medium</span></td>
                      <td className="px-5 py-4 font-bold text-stone-700 text-xs">Broken Internal Link</td>
                      <td className="px-5 py-4 text-stone-600 text-xs font-mono">2 Pages</td>
                      <td className="px-5 py-4"><button className="text-xs font-bold text-[#1a1c1e] hover:underline">View Pages</button></td>
                    </tr>
                    <tr className="admin-row transition-colors">
                      <td className="px-5 py-4"><span className="bg-stone-200 text-stone-700 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-stone-300">Low</span></td>
                      <td className="px-5 py-4 font-bold text-stone-700 text-xs">Title Tag Too Long (&gt;60 chars)</td>
                      <td className="px-5 py-4 text-stone-600 text-xs font-mono">5 Pages</td>
                      <td className="px-5 py-4"><button className="text-xs font-bold text-[#1a1c1e] hover:underline">View Pages</button></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* ================= VIEW: PAGE SEO LIBRARY ================= */}
        {activeTab === 'pages' && !activePageId && (
          <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 max-w-[1800px] mx-auto w-full custom-scrollbar space-y-6">
            
            <div className="flex justify-between items-center bg-white p-3 rounded-xl border border-stone-200 shadow-sm flex-col lg:flex-row gap-4">
              <div className="relative w-full lg:w-96">
                <span className="absolute left-3 top-2 text-stone-400 text-sm">🔍</span>
                <input type="text" placeholder="Search page name, URL slug..." className="w-full pl-9 pr-4 py-2 text-sm border border-stone-300 rounded-lg focus:outline-none focus:border-[#1a1c1e] bg-white" />
              </div>
              <div className="flex gap-2 w-full lg:w-auto overflow-x-auto hide-scrollbar">
                <select className="bg-white border border-stone-300 rounded-lg text-xs font-bold py-2 px-3 outline-none shrink-0">
                  <option>All Page Types</option>
                  <option>Destination</option>
                  <option>Experience</option>
                  <option>Eco Stay</option>
                  <option>Editorial</option>
                </select>
                <select className="bg-white border border-stone-300 rounded-lg text-xs font-bold py-2 px-3 outline-none shrink-0">
                  <option>Indexing: All</option>
                  <option>Indexed</option>
                  <option>Noindex</option>
                </select>
                <select className="bg-white border border-stone-300 rounded-lg text-xs font-bold py-2 px-3 outline-none shrink-0">
                  <option>SEO Status: All</option>
                  <option>Optimized</option>
                  <option>Needs Review</option>
                </select>
              </div>
            </div>

            <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-stone-50 border-b border-stone-200">
                    <tr>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Page</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Type</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Indexing</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">SEO Status</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Updated</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {/* Destination Page */}
                    <tr className="admin-row transition-colors cursor-pointer border-l-2 border-l-transparent" onClick={() => handleOpenPage('PAGE-BETLA')}>
                      <td className="px-5 py-4">
                        <div className="font-bold text-stone-900">Betla National Park</div>
                        <div className="text-[10px] text-stone-500 font-mono">/destinations/betla-national-park</div>
                      </td>
                      <td className="px-5 py-4 font-bold text-stone-700 text-xs">Destination</td>
                      <td className="px-5 py-4"><span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-emerald-200">Indexed</span></td>
                      <td className="px-5 py-4"><span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-emerald-200">Optimized</span></td>
                      <td className="px-5 py-4 text-stone-600 text-xs font-mono">Aug 20, 2026</td>
                    </tr>
                    
                    {/* Eco Stay Page - Missing Description */}
                    <tr className="hover:bg-amber-50/30 transition-colors cursor-pointer border-l-2 border-l-amber-500 bg-amber-50/10">
                      <td className="px-5 py-4">
                        <div className="font-bold text-stone-900">Netarhat Cloud Resort</div>
                        <div className="text-[10px] text-stone-500 font-mono">/stays/netarhat-cloud-resort</div>
                      </td>
                      <td className="px-5 py-4 font-bold text-stone-700 text-xs">Eco Stay</td>
                      <td className="px-5 py-4"><span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-emerald-200">Indexed</span></td>
                      <td className="px-5 py-4"><span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-amber-200">Needs Review</span></td>
                      <td className="px-5 py-4 text-stone-600 text-xs font-mono">Aug 26, 2026</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* ================= VIEW: PAGE SEO DETAIL (EDITOR) ================= */}
        {activePageId === 'PAGE-BETLA' && (
          <div className="flex-1 flex flex-col lg:flex-row overflow-hidden max-w-[1800px] mx-auto w-full">
            
            {/* LEFT: Editor */}
            <div className="flex-1 bg-white flex flex-col min-w-0 overflow-y-auto custom-scrollbar p-6 lg:p-10 border-r border-stone-200">
              
              <div className="mb-6 pb-4 border-b border-stone-200">
                <button onClick={() => setActivePageId(null)} className="text-stone-500 hover:text-stone-900 font-bold text-xs mb-4 flex items-center gap-1">← Back to Pages</button>
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-2xl font-serif text-stone-900 mb-1">Betla National Park</h2>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono bg-stone-100 text-stone-600 px-2 py-0.5 rounded border border-stone-200">/destinations/betla-national-park</span>
                      <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-emerald-200">Destination</span>
                    </div>
                  </div>
                  <button className="admin-button bg-[#1a1c1e] text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-stone-800 transition-colors">Save SEO Changes</button>
                </div>
              </div>

              <div className="space-y-8 max-w-3xl">
                
                {/* Metadata Editor */}
                <div className="space-y-4">
                  <h3 className="font-bold text-stone-900 text-sm border-b border-stone-100 pb-2">Page Metadata</h3>
                  
                  <div>
                    <div className="flex justify-between mb-1">
                      <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider">SEO Title Tag</label>
                      <span className="text-[10px] font-mono text-emerald-600">54 / 60 chars</span>
                    </div>
                    <input 
                      type="text" 
                      defaultValue="Betla National Park Safari & Tourism | YATREN" 
                      className="w-full border border-stone-300 rounded p-2 text-sm bg-white font-bold text-stone-900 outline-none focus:border-[#1a1c1e]" 
                    />
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider">Meta Description</label>
                      <span className="text-[10px] font-mono text-stone-500">148 / 160 chars</span>
                    </div>
                    <textarea 
                      defaultValue="Explore Betla National Park, one of India's first tiger reserves. Discover safaris, rich wildlife, and eco-friendly stays in the heart of Jharkhand." 
                      className="w-full border border-stone-300 rounded p-2 text-sm bg-white text-stone-900 outline-none focus:border-[#1a1c1e] min-h-[80px] resize-none"
                    ></textarea>
                    <button className="mt-2 text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200 px-2 py-1 rounded hover:bg-blue-100 transition-colors flex items-center gap-1">
                      <span>🤖</span> Improve with AI Suggestion
                    </button>
                  </div>
                </div>

                {/* Indexing & Canonical */}
                <div className="space-y-4">
                  <h3 className="font-bold text-stone-900 text-sm border-b border-stone-100 pb-2">Indexing & Canonical</h3>
                  
                  <div className="flex gap-6">
                    <label className="flex items-center gap-2 text-sm font-bold text-stone-700 cursor-pointer">
                      <input type="radio" name="indexing" defaultChecked className="accent-[#1a1c1e]" />
                      Index (Allow Search Engines)
                    </label>
                    <label className="flex items-center gap-2 text-sm font-bold text-red-700 cursor-pointer">
                      <input type="radio" name="indexing" className="accent-red-600" />
                      Noindex (Hide from Search Engines)
                    </label>
                  </div>

                  <div className="pt-2">
                    <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1">Canonical URL</label>
                    <input 
                      type="text" 
                      defaultValue="https://yatren.com/destinations/betla-national-park" 
                      className="w-full border border-stone-200 rounded p-2 text-xs font-mono text-stone-600 bg-stone-50 outline-none focus:border-[#1a1c1e]" 
                    />
                    <p className="text-[10px] text-stone-500 mt-1">Leave as default self-referential canonical unless duplicating content.</p>
                  </div>
                </div>

                {/* Structured Data */}
                <div className="space-y-4">
                  <h3 className="font-bold text-stone-900 text-sm border-b border-stone-100 pb-2 flex items-center justify-between">
                    Structured Data (Schema.org)
                    <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-emerald-200">Valid Schema</span>
                  </h3>
                  
                  <div className="bg-stone-900 rounded-lg p-4 font-mono text-xs text-emerald-400 overflow-x-auto">
<pre>{`{
  "@context": "https://schema.org",
  "@type": "TouristDestination",
  "name": "Betla National Park",
  "description": "Explore Betla National Park...",
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "23.8878",
    "longitude": "84.1903"
  }
}`}</pre>
                  </div>
                </div>

              </div>
            </div>

            {/* RIGHT: Search Preview Panel */}
            <div className="w-full lg:w-[420px] bg-stone-50 flex flex-col shrink-0 custom-scrollbar overflow-y-auto p-6">
              <h3 className="font-bold text-stone-900 text-sm mb-4 uppercase tracking-wider text-[10px] text-stone-500">Live Search Preview</h3>
              
              <div className="bg-white p-4 rounded-lg shadow-sm border border-stone-200 mb-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-7 h-7 bg-emerald-100 rounded-full flex items-center justify-center text-xs">🌿</div>
                  <div>
                    <div className="text-xs text-stone-800">YATREN</div>
                    <div className="text-[10px] text-stone-500">https://yatren.com › destinations › betla...</div>
                  </div>
                </div>
                <h4 className="text-[18px] text-[#1a0dab] hover:underline cursor-pointer leading-tight mb-1">Betla National Park Safari & Tourism | YATREN</h4>
                <p className="text-sm text-[#4d5156] leading-snug">
                  Explore Betla National Park, one of India's first tiger reserves. Discover safaris, rich wildlife, and eco-friendly stays in the heart of Jharkhand.
                </p>
              </div>

              <h3 className="font-bold text-stone-900 text-sm mb-4 uppercase tracking-wider text-[10px] text-stone-500">Internal Links & Authority</h3>
              <div className="bg-white border border-stone-200 rounded-lg p-4 shadow-sm">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs text-stone-600 font-bold">Inbound Internal Links</span>
                  <span className="text-xs font-mono font-bold text-stone-900">42 Pages</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-stone-600 font-bold">Outbound Internal Links</span>
                  <span className="text-xs font-mono font-bold text-stone-900">12 Pages</span>
                </div>
              </div>
            </div>
            
          </div>
        )}

      </main>
    </div>
  )
}
