import { useState } from 'react'

export interface AdminCulturePageProps {
  onNavigate: (href: string) => void
}

type TabId = 'overview' | 'heritage' | 'traditions' | 'festivals' | 'arts' | 'cuisine' | 'experiences' | 'verification'

export function AdminCulturePage({ onNavigate }: AdminCulturePageProps) {
  const [activeTab, setActiveTab] = useState<TabId>('heritage')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [selectedContent, setSelectedContent] = useState<string | null>(null)
  
  // Map layers mock state
  const [layers, setLayers] = useState({
    heritageSites: true,
    festivals: true,
    museums: false,
    artisans: false,
    villages: true,
    experiences: true
  })

  const TABS = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊', route: '/admin' },
    { id: 'destinations', label: 'Destinations', icon: '🗺️', route: '/admin-destinations' },
    { id: 'eco', label: 'Eco Tourism', icon: '🌿', route: '/admin-eco' },
    { id: 'culture', label: 'Culture & Heritage', icon: '🏺', route: '/admin-culture' },
    { id: 'experiences', label: 'Experiences', icon: '🏘️', route: '/admin-experiences' },
    { id: 'marketplace', label: 'Marketplace', icon: '🛍️', route: '/admin-marketplace' },
    { id: 'stays', label: 'Eco Stays', icon: '🏡', route: '/admin-eco-stays' },
  ]

  const OP_TABS = [
    { id: 'bookings', label: 'Bookings', icon: '📅', route: '/admin-bookings' },
    { id: 'users', label: 'Users', icon: '👥', route: '/admin-users' },
    { id: 'notifications', label: 'Notifications', icon: '🔔', route: '/admin-notifications' },
    { id: 'sos', label: 'SOS / Emergency', icon: '🚨', route: '/admin-sos' },
    { id: 'reviews', label: 'Reviews & Moderation', icon: '⭐', route: '/admin-reviews' },
  ]

  const ANALYTICS_TABS = [
    { id: 'analytics', label: 'Analytics', icon: '📈', route: '/admin-analytics' },
    { id: 'ai', label: 'AI Intelligence', icon: '🤖', route: '/admin-ai' },
  ]
  
  const SYS_TABS = [
    { id: 'settings', label: 'Settings', icon: '⚙️', route: '/admin-settings' },
  ]

  const toggleLayer = (key: keyof typeof layers) => {
    setLayers(prev => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col md:flex-row font-sans">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed md:sticky top-0 left-0 h-screen w-64 bg-green-950 text-stone-300 flex flex-col z-50 transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'} overflow-y-auto`}>
        <div className="p-6">
          <div className="flex items-center gap-2 text-white text-xl font-serif mb-8">
            <span className="text-2xl">🌿</span>
            <span>YATREN</span>
          </div>

          <div className="space-y-6">
            <div>
              <div className="text-xs font-bold text-green-700/50 uppercase tracking-wider mb-3 px-3">MAIN</div>
              <div className="space-y-1">
                {TABS.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      onNavigate(tab.route)
                      setSidebarOpen(false)
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                      tab.id === 'culture'
                        ? 'bg-green-900/50 text-white font-medium'
                        : 'hover:bg-green-900/30 hover:text-white'
                    }`}
                  >
                    <span className="text-lg">{tab.icon}</span>
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-bold text-green-700/50 uppercase tracking-wider mb-3 px-3">OPERATIONS</div>
              <div className="space-y-1">
                {OP_TABS.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      onNavigate(tab.route)
                      setSidebarOpen(false)
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors hover:bg-green-900/30 hover:text-white`}
                  >
                    <span className="text-lg">{tab.icon}</span>
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-bold text-green-700/50 uppercase tracking-wider mb-3 px-3">ANALYTICS</div>
              <div className="space-y-1">
                {ANALYTICS_TABS.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      onNavigate(tab.route)
                      setSidebarOpen(false)
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors hover:bg-green-900/30 hover:text-white`}
                  >
                    <span className="text-lg">{tab.icon}</span>
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <div className="text-xs font-bold text-green-700/50 uppercase tracking-wider mb-3 px-3">SYSTEM</div>
              <div className="space-y-1">
                {SYS_TABS.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      onNavigate(tab.route)
                      setSidebarOpen(false)
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors hover:bg-green-900/30 hover:text-white`}
                  >
                    <span className="text-lg">{tab.icon}</span>
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-stone-200 p-4 md:p-6 sticky top-0 z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <button 
                className="md:hidden p-2 -ml-2 text-stone-600 hover:bg-stone-100 rounded-lg"
                onClick={() => setSidebarOpen(true)}
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <div>
                <h1 className="text-2xl font-serif text-green-950">Culture & Heritage Management</h1>
                <p className="text-stone-500 text-sm mt-1">Preserve, verify, and manage Jharkhand's cultural and heritage content.</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 border border-stone-200 hover:bg-stone-50 text-stone-700 font-medium rounded-lg text-sm transition-colors">
                Import Data
              </button>
              <button className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium rounded-lg text-sm transition-colors">
                Refresh
              </button>
              <button className="px-4 py-2 bg-green-700 hover:bg-green-800 text-white font-medium rounded-lg text-sm transition-colors shadow-sm flex items-center gap-2">
                <span>+</span> Add Cultural Content
              </button>
            </div>
          </div>

          {/* Nav Tabs */}
          <div className="mt-6 -mb-6 overflow-x-auto hide-scrollbar">
            <div className="flex gap-6 border-b border-stone-200 min-w-max px-2">
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'heritage', label: 'Heritage Sites' },
                { id: 'traditions', label: 'Traditions' },
                { id: 'festivals', label: 'Festivals' },
                { id: 'arts', label: 'Arts & Crafts' },
                { id: 'cuisine', label: 'Cuisine' },
                { id: 'experiences', label: 'Cultural Experiences' },
                { id: 'verification', label: 'Verification' },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as TabId)}
                  className={`pb-3 text-sm font-medium transition-colors relative whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'text-green-700'
                      : 'text-stone-500 hover:text-stone-800'
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-green-700 rounded-t-full"></span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            
            {/* KPIs */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
                <span className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">🏺 Heritage Sites</span>
                <span className="text-2xl font-serif text-green-950">192</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
                <span className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">🎭 Experiences</span>
                <span className="text-2xl font-serif text-green-950">284</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
                <span className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">🎉 Festivals</span>
                <span className="text-2xl font-serif text-green-950">86</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
                <span className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">🎨 Traditional Arts</span>
                <span className="text-2xl font-serif text-green-950">142</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
                <span className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">🍛 Culinary Traditions</span>
                <span className="text-2xl font-serif text-green-950">74</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-yellow-200 shadow-sm flex flex-col justify-between bg-yellow-50/50">
                <span className="text-yellow-700 text-xs font-medium uppercase tracking-wider mb-1">🟡 Pending Verification</span>
                <span className="text-2xl font-serif text-yellow-900">38</span>
              </div>
            </div>

            {/* Overview Map */}
            {activeTab === 'overview' && (
              <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden flex flex-col h-[600px]">
                <div className="p-4 border-b border-stone-200 flex justify-between items-center bg-stone-50/50">
                  <h2 className="font-serif text-lg text-stone-800">Cultural Heritage Map</h2>
                </div>
                <div className="flex-1 flex">
                  {/* GIS Map Simulation */}
                  <div className="flex-1 relative bg-stone-100 overflow-hidden">
                    <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23000000\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-[70%] h-[70%] border border-yellow-600/20 bg-yellow-500/5 rounded-full blur-3xl"></div>
                    </div>
                    {/* Map Pins */}
                    {layers.heritageSites && <div className="absolute top-[30%] left-[65%] bg-amber-700 text-white w-8 h-8 rounded-full flex items-center justify-center shadow-lg border-2 border-white z-10 cursor-pointer" title="Baidyanath Temple">🏺</div>}
                    {layers.festivals && <div className="absolute top-[50%] left-[45%] bg-purple-600 text-white w-6 h-6 rounded-full flex items-center justify-center shadow-lg border border-white z-10 text-xs cursor-pointer" title="Sarhul Festival">🎉</div>}
                    {layers.experiences && <div className="absolute top-[45%] left-[48%] bg-stone-700 text-white w-6 h-6 rounded-full flex items-center justify-center shadow-lg border border-white z-10 text-xs cursor-pointer" title="Tribal Food Experience">🎭</div>}
                  </div>
                  {/* Layers Panel */}
                  <div className="w-64 border-l border-stone-200 bg-white flex flex-col">
                    <div className="p-4 border-b border-stone-200 bg-stone-50/50">
                      <h3 className="font-bold text-stone-800 text-sm">GIS Layers</h3>
                    </div>
                    <div className="flex-1 overflow-y-auto p-4 space-y-3">
                      {Object.entries(layers).map(([key, value]) => (
                        <label key={key} className="flex items-center gap-3 cursor-pointer">
                          <input 
                            type="checkbox" 
                            checked={value}
                            onChange={() => toggleLayer(key as keyof typeof layers)}
                            className="w-4 h-4 text-green-600 border-stone-300 rounded focus:ring-green-600"
                          />
                          <span className="text-sm text-stone-700 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Heritage Sites / Content Tab */}
            {activeTab === 'heritage' && (
              <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden flex flex-col">
                {/* Search & Filters */}
                <div className="p-4 border-b border-stone-200 flex flex-col md:flex-row gap-4 items-center bg-stone-50/50">
                  <div className="relative flex-1 w-full">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400">🔍</span>
                    <input 
                      type="text" 
                      placeholder="Search site, tradition, festival, art..." 
                      className="w-full pl-10 pr-4 py-2 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-green-600/20 focus:border-green-600 text-sm"
                    />
                  </div>
                  <div className="flex gap-2 w-full md:w-auto overflow-x-auto hide-scrollbar pb-2 md:pb-0">
                    <select className="px-3 py-2 bg-white border border-stone-200 rounded-lg text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-green-600/20">
                      <option>Content Type</option>
                      <option>Heritage Site</option>
                      <option>Festival</option>
                      <option>Tradition</option>
                      <option>Art</option>
                      <option>Music</option>
                      <option>Dance</option>
                      <option>Cuisine</option>
                      <option>Craft</option>
                    </select>
                    <select className="px-3 py-2 bg-white border border-stone-200 rounded-lg text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-green-600/20">
                      <option>Status</option>
                      <option>Published</option>
                      <option>Draft</option>
                      <option>Pending Review</option>
                      <option>Archived</option>
                    </select>
                    <select className="px-3 py-2 bg-white border border-stone-200 rounded-lg text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-green-600/20">
                      <option>Verification</option>
                      <option>Verified</option>
                      <option>Pending</option>
                      <option>Needs Review</option>
                    </select>
                    <select className="px-3 py-2 bg-white border border-stone-200 rounded-lg text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-green-600/20">
                      <option>Region</option>
                      <option>Deoghar</option>
                      <option>Ranchi</option>
                    </select>
                    <button className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium rounded-lg text-sm transition-colors whitespace-nowrap">
                      Apply Filters
                    </button>
                  </div>
                </div>

                {/* Content Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-stone-100 text-stone-500 font-medium">
                      <tr>
                        <th className="px-4 py-3">Content</th>
                        <th className="px-4 py-3">Type</th>
                        <th className="px-4 py-3">Region</th>
                        <th className="px-4 py-3">Verification</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3">Updated</th>
                        <th className="px-4 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200 text-stone-700">
                      <tr className="hover:bg-stone-50 transition-colors cursor-pointer" onClick={() => setSelectedContent('Baidyanath Temple')}>
                        <td className="px-4 py-3 font-medium text-stone-900">Baidyanath Temple</td>
                        <td className="px-4 py-3 text-stone-600">Heritage Site</td>
                        <td className="px-4 py-3">Deoghar</td>
                        <td className="px-4 py-3">
                          <span className="inline-flex items-center gap-1 text-green-700 font-medium text-xs">
                            <span className="bg-green-100 p-0.5 rounded-full">✓</span> Verified
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-green-50 text-green-700 text-xs font-medium border border-green-200/50">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Published
                          </span>
                        </td>
                        <td className="px-4 py-3 text-stone-500">Today</td>
                        <td className="px-4 py-3 text-right">
                          <button className="text-green-700 hover:text-green-800 font-medium text-xs px-2 py-1 bg-green-50 rounded">View</button>
                        </td>
                      </tr>
                      <tr className="hover:bg-stone-50 transition-colors cursor-pointer" onClick={() => setSelectedContent('Tribal Craft Tradition')}>
                        <td className="px-4 py-3 font-medium text-stone-900">Tribal Craft Tradition</td>
                        <td className="px-4 py-3 text-stone-600">Traditional Craft</td>
                        <td className="px-4 py-3">Ranchi</td>
                        <td className="px-4 py-3">
                          <span className="inline-flex items-center gap-1 text-yellow-700 font-medium text-xs">
                            🟡 Pending
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-stone-100 text-stone-600 text-xs font-medium border border-stone-200">
                            Draft
                          </span>
                        </td>
                        <td className="px-4 py-3 text-stone-500">Yesterday</td>
                        <td className="px-4 py-3 text-right">
                          <button className="text-green-700 hover:text-green-800 font-medium text-xs px-2 py-1 bg-green-50 rounded">View</button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Other Tabs Placeholder */}
            {['traditions', 'festivals', 'arts', 'cuisine', 'experiences', 'verification'].includes(activeTab) && (
              <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden p-12 text-center text-stone-500">
                <div className="text-stone-400 mb-2">Detailed {activeTab} view requires additional components.</div>
                <button 
                  onClick={() => setActiveTab('heritage')}
                  className="px-4 py-2 mt-4 bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium rounded-lg text-sm transition-colors"
                >
                  Return to Heritage Sites
                </button>
              </div>
            )}
            
          </div>
        </div>
      </main>

      {/* Content Detail Drawer */}
      {selectedContent && (
        <>
          <div className="fixed inset-0 bg-black/30 z-50 transition-opacity" onClick={() => setSelectedContent(null)} />
          <div className="fixed inset-y-0 right-0 w-full md:w-[600px] bg-white z-50 shadow-2xl flex flex-col transform transition-transform duration-300">
            <div className="px-6 py-4 border-b border-stone-200 flex justify-between items-start bg-stone-50">
              <div>
                <h2 className="text-2xl font-serif text-stone-800">{selectedContent}</h2>
                <div className="flex items-center gap-3 mt-1 text-sm text-stone-500">
                  <span className="font-medium text-stone-700">🏺 Heritage Site</span>
                  <span>📍 Deoghar</span>
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-green-50 text-green-700 text-xs font-medium border border-green-200/50">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Published
                  </span>
                </div>
              </div>
              <button onClick={() => setSelectedContent(null)} className="text-stone-400 hover:text-stone-600 text-2xl font-light">&times;</button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              
              {/* Cultural Sensitivity Warning */}
              <section className="bg-amber-50/50 rounded-xl p-4 border border-amber-200/50">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">⚠️</span>
                  <h3 className="text-sm font-bold text-amber-900 uppercase tracking-wider">Community Review Required</h3>
                </div>
                <p className="text-sm text-amber-800 mb-3">This site is considered a <strong>Sacred Site</strong>. Appropriate community review was completed before publication.</p>
                <div className="flex items-center justify-between text-xs font-medium border-t border-amber-200/50 pt-3">
                  <span className="text-amber-800">Status: Approved by Temple Trust</span>
                  <span className="text-stone-500">Oct 12, 2026</span>
                </div>
              </section>

              {/* Historical Context */}
              <section className="space-y-4">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider border-b border-stone-200 pb-2">Historical Context</h3>
                <div className="space-y-4 text-sm text-stone-700">
                  <div>
                    <span className="block text-stone-500 text-xs mb-1">Historical Period</span>
                    <span className="font-medium">Ancient India / 8th Century AD</span>
                  </div>
                  <div>
                    <span className="block text-stone-500 text-xs mb-1">Cultural Significance</span>
                    <p className="leading-relaxed">One of the twelve Jyotirlingas, making it a highly revered pilgrimage site in Hinduism. Known for its complex architecture and significant role in the Shravani Mela.</p>
                  </div>
                </div>
              </section>

              {/* Verified Sources */}
              <section className="space-y-4">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider border-b border-stone-200 pb-2">Sources</h3>
                <div className="bg-stone-50 rounded-lg p-4 text-sm border border-stone-200">
                  <div className="flex items-start gap-3">
                    <div className="text-green-600 mt-0.5">✓</div>
                    <div>
                      <span className="font-medium text-stone-900">Archaeological Survey of India (ASI)</span>
                      <p className="text-stone-500 text-xs mt-1">Report on Eastern India Monuments, Vol II</p>
                      <div className="flex gap-4 mt-2 text-xs text-stone-400">
                        <span>Checked By: Cultural Reviewer</span>
                        <span>Verified: Sep 2026</span>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Media Rights */}
              <section className="space-y-4">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider border-b border-stone-200 pb-2">Media & Usage Rights</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="aspect-video bg-stone-200 rounded-lg overflow-hidden relative border border-stone-300">
                    <div className="absolute inset-0 flex items-center justify-center text-stone-400">Image 1</div>
                    <div className="absolute bottom-0 inset-x-0 bg-black/60 p-2 text-[10px] text-white">
                      Licensed: Ministry of Tourism
                    </div>
                  </div>
                  <div className="aspect-video bg-stone-200 rounded-lg overflow-hidden relative border border-stone-300">
                    <div className="absolute inset-0 flex items-center justify-center text-stone-400">Image 2</div>
                    <div className="absolute bottom-0 inset-x-0 bg-black/60 p-2 text-[10px] text-white">
                      Creative Commons BY-SA 4.0
                    </div>
                  </div>
                </div>
              </section>

              {/* Respectful Travel Guidelines */}
              <section className="space-y-4">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider border-b border-stone-200 pb-2">Visitor Etiquette & Access</h3>
                <div className="bg-stone-50 rounded-lg p-4 text-sm border border-stone-200">
                  <ul className="space-y-3 text-stone-700">
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 mt-0.5">🔒</span>
                      <span><strong>Photography Restrictions:</strong> No photography allowed inside the inner sanctum.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-stone-400 mt-0.5">•</span>
                      <span><strong>Dress Code:</strong> Modest clothing required. Traditional attire recommended for religious ceremonies.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-stone-400 mt-0.5">•</span>
                      <span><strong>Respect sacred spaces:</strong> Maintain silence in prayer areas and follow priest instructions.</span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* AI Conflict Mock */}
              {selectedContent === 'Tribal Craft Tradition' && (
                <section className="bg-red-50/50 rounded-xl p-4 border border-red-200/50">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg">⚠️</span>
                    <h3 className="text-sm font-bold text-red-900 uppercase tracking-wider">Possible Information Conflict</h3>
                  </div>
                  <p className="text-sm text-red-800 mb-3">Two sources provide different regional origins for this specific craft technique.</p>
                  <div className="bg-white rounded border border-red-100 p-2 text-xs mb-3 space-y-2">
                    <div><strong>Source A:</strong> Originates in Gumla district (1980 survey).</div>
                    <div><strong>Source B:</strong> Originates in Simdega district (2005 local census).</div>
                  </div>
                  <div className="flex gap-2">
                    <button className="text-xs bg-red-100 text-red-800 hover:bg-red-200 px-3 py-1.5 rounded font-medium">Investigate</button>
                    <button className="text-xs border border-red-200 text-red-700 hover:bg-red-50 px-3 py-1.5 rounded font-medium">Assign Reviewer</button>
                  </div>
                </section>
              )}
            </div>
            
            <div className="p-4 border-t border-stone-200 bg-white flex justify-end gap-3">
              <button className="px-4 py-2 border border-stone-200 hover:bg-stone-50 text-stone-700 font-medium rounded-lg text-sm transition-colors">
                View Audit History
              </button>
              <button className="px-6 py-2 bg-stone-800 hover:bg-stone-900 text-white font-medium rounded-lg text-sm transition-colors shadow-sm">
                Edit Content
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
