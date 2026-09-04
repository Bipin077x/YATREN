import { useState } from 'react'

export interface AdminEcoPageProps {
  onNavigate: (href: string) => void
}

type TabId = 'overview' | 'eco-destinations' | 'eco-stays' | 'eco-score' | 'conservation' | 'community' | 'environmental' | 'verification'

export function AdminEcoPage({ onNavigate }: AdminEcoPageProps) {
  const [activeTab, setActiveTab] = useState<TabId>('eco-destinations')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [selectedDestination, setSelectedDestination] = useState<string | null>(null)
  
  // Map layers mock state
  const [layers, setLayers] = useState({
    destinations: true,
    stays: true,
    forests: true,
    protected: true,
    wildlife: false,
    conservation: true,
    community: false,
    emergency: false,
    roads: false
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
                      tab.id === 'eco'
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
                <h1 className="text-2xl font-serif text-green-950">Eco Tourism Management</h1>
                <p className="text-stone-500 text-sm mt-1">Manage sustainable destinations, eco stays, conservation initiatives, and community tourism.</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium rounded-lg text-sm transition-colors">
                Refresh
              </button>
              <button className="px-4 py-2 border border-stone-200 hover:bg-stone-50 text-stone-700 font-medium rounded-lg text-sm transition-colors">
                Export
              </button>
              <button className="px-4 py-2 bg-green-700 hover:bg-green-800 text-white font-medium rounded-lg text-sm transition-colors shadow-sm flex items-center gap-2">
                <span>+</span> Add Eco Destination
              </button>
            </div>
          </div>

          {/* Nav Tabs */}
          <div className="mt-6 -mb-6 overflow-x-auto hide-scrollbar">
            <div className="flex gap-6 border-b border-stone-200 min-w-max px-2">
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'eco-destinations', label: 'Eco Destinations' },
                { id: 'eco-stays', label: 'Eco Stays' },
                { id: 'eco-score', label: 'Eco Score' },
                { id: 'conservation', label: 'Conservation' },
                { id: 'community', label: 'Community Impact' },
                { id: 'environmental', label: 'Environmental Data' },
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
                <span className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">🌿 Eco Destinations</span>
                <span className="text-2xl font-serif text-green-950">284</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
                <span className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">🏡 Eco Stays</span>
                <span className="text-2xl font-serif text-green-950">126</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
                <span className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">🏘️ Community Experiences</span>
                <span className="text-2xl font-serif text-green-950">214</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
                <span className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">🌳 Conservation Areas</span>
                <span className="text-2xl font-serif text-green-950">48</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
                <span className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">🌱 Average Eco Score</span>
                <span className="text-2xl font-serif text-green-700 font-medium">86 / 100</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
                <span className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">♻️ Verified Initiatives</span>
                <span className="text-2xl font-serif text-green-950">72</span>
              </div>
            </div>

            {/* Overview Tab (GIS Map) */}
            {activeTab === 'overview' && (
              <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden flex flex-col h-[600px]">
                <div className="p-4 border-b border-stone-200 flex justify-between items-center bg-stone-50/50">
                  <h2 className="font-serif text-lg text-stone-800">Sustainability Overview Map</h2>
                  <div className="flex gap-2 text-sm text-stone-500">
                    <span className="px-2 py-1 bg-white border border-stone-200 rounded">Lat: 23.3441</span>
                    <span className="px-2 py-1 bg-white border border-stone-200 rounded">Lng: 85.3096</span>
                  </div>
                </div>
                <div className="flex-1 flex">
                  {/* GIS Map Simulation */}
                  <div className="flex-1 relative bg-stone-100 overflow-hidden">
                    <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23000000\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-[80%] h-[80%] border border-green-600/30 bg-green-500/10 rounded-[100px] blur-3xl"></div>
                    </div>
                    {/* Map Pins */}
                    {layers.destinations && <div className="absolute top-[40%] left-[50%] bg-green-700 text-white w-8 h-8 rounded-full flex items-center justify-center shadow-lg border-2 border-white z-10 cursor-pointer" title="Hundru Falls">🌿</div>}
                    {layers.stays && <div className="absolute top-[45%] left-[48%] bg-stone-700 text-white w-6 h-6 rounded-full flex items-center justify-center shadow-lg border border-white z-10 text-xs cursor-pointer" title="Forest Eco Homestay">🏡</div>}
                    {layers.conservation && <div className="absolute top-[35%] left-[60%] bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center shadow-lg border border-white z-10 text-xs cursor-pointer" title="Forest Restoration Project">♻️</div>}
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
                    <div className="p-4 border-t border-stone-200 bg-stone-50/50">
                      <p className="text-xs text-stone-500 flex items-start gap-2">
                        <span className="text-blue-500">ℹ️</span>
                        Using official verified geographic data for environmental mapping.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Eco Destinations Tab */}
            {activeTab === 'eco-destinations' && (
              <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden flex flex-col">
                {/* Search & Filters */}
                <div className="p-4 border-b border-stone-200 flex flex-col md:flex-row gap-4 items-center bg-stone-50/50">
                  <div className="relative flex-1 w-full">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400">🔍</span>
                    <input 
                      type="text" 
                      placeholder="Search destination, stay, initiative..." 
                      className="w-full pl-10 pr-4 py-2 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-green-600/20 focus:border-green-600 text-sm"
                    />
                  </div>
                  <div className="flex gap-2 w-full md:w-auto overflow-x-auto hide-scrollbar pb-2 md:pb-0">
                    <select className="px-3 py-2 bg-white border border-stone-200 rounded-lg text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-green-600/20">
                      <option>Eco Category</option>
                      <option>Eco Destination</option>
                      <option>Eco Stay</option>
                      <option>Community Tourism</option>
                      <option>Conservation</option>
                      <option>Nature Activity</option>
                    </select>
                    <select className="px-3 py-2 bg-white border border-stone-200 rounded-lg text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-green-600/20">
                      <option>Status</option>
                      <option>Published</option>
                      <option>Pending Review</option>
                      <option>Verified</option>
                      <option>Needs Update</option>
                      <option>Archived</option>
                    </select>
                    <select className="px-3 py-2 bg-white border border-stone-200 rounded-lg text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-green-600/20">
                      <option>Eco Score</option>
                      <option>90–100</option>
                      <option>80–89</option>
                      <option>70–79</option>
                      <option>Below 70</option>
                    </select>
                    <select className="px-3 py-2 bg-white border border-stone-200 rounded-lg text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-green-600/20">
                      <option>District</option>
                      <option>Ranchi</option>
                      <option>Latehar</option>
                    </select>
                    <button className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium rounded-lg text-sm transition-colors whitespace-nowrap">
                      Apply Filters
                    </button>
                  </div>
                </div>

                {/* Destinations Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-stone-100 text-stone-500 font-medium">
                      <tr>
                        <th className="px-4 py-3">Destination</th>
                        <th className="px-4 py-3">District</th>
                        <th className="px-4 py-3 text-right">Eco Score</th>
                        <th className="px-4 py-3 text-right">Visitors</th>
                        <th className="px-4 py-3">Verification</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3">Updated</th>
                        <th className="px-4 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200 text-stone-700">
                      <tr className="hover:bg-stone-50 transition-colors cursor-pointer" onClick={() => setSelectedDestination('Hundru Falls')}>
                        <td className="px-4 py-3 font-medium text-stone-900">Hundru Falls</td>
                        <td className="px-4 py-3">Ranchi</td>
                        <td className="px-4 py-3 text-right font-bold text-green-700">92</td>
                        <td className="px-4 py-3 text-right">12,842</td>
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
                      <tr className="hover:bg-stone-50 transition-colors cursor-pointer" onClick={() => setSelectedDestination('Betla National Park')}>
                        <td className="px-4 py-3 font-medium text-stone-900">Betla National Park</td>
                        <td className="px-4 py-3">Latehar</td>
                        <td className="px-4 py-3 text-right font-bold text-green-700">89</td>
                        <td className="px-4 py-3 text-right">8,421</td>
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

            {activeTab === 'eco-score' && (
              <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden p-8 flex flex-col">
                <div className="flex justify-between items-center mb-6 border-b border-stone-200 pb-4">
                  <div>
                    <h2 className="text-xl font-serif text-stone-800">Eco Score Configuration</h2>
                    <p className="text-stone-500 text-sm">Configure methodology weights and verification sources.</p>
                  </div>
                  <button className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium rounded-lg text-sm transition-colors cursor-not-allowed opacity-50" title="Requires Elevated Permission">
                    Edit Methodology
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h3 className="font-bold text-stone-900 uppercase tracking-wider text-sm">Categories & Weights</h3>
                    <div className="space-y-3">
                      {[
                        { label: 'Conservation', weight: '25/25', max: 25 },
                        { label: 'Waste Management', weight: '20/20', max: 20 },
                        { label: 'Community Benefit', weight: '20/20', max: 20 },
                        { label: 'Visitor Management', weight: '20/20', max: 20 },
                        { label: 'Environmental Impact', weight: '15/15', max: 15 },
                      ].map(item => (
                        <div key={item.label} className="bg-stone-50 p-3 rounded-lg flex justify-between items-center border border-stone-100">
                          <span className="text-sm font-medium text-stone-700">{item.label}</span>
                          <div className="flex items-center gap-4">
                            <span className="text-xs text-stone-500">Max: {item.max}</span>
                            <span className="font-mono text-sm bg-white px-2 py-1 rounded border border-stone-200">{item.weight}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-stone-50 rounded-xl p-6 border border-stone-200">
                    <h3 className="font-bold text-stone-900 uppercase tracking-wider text-sm mb-4">Verification Policies</h3>
                    <ul className="space-y-3 text-sm text-stone-600">
                      <li className="flex items-start gap-2">
                        <span className="text-red-500">⚠️</span>
                        <span>Do not fabricate actual scores in production.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-red-500">⚠️</span>
                        <span>Do not accept unsupported claims as verified sustainability evidence.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-600">✓</span>
                        <span>Clearly distinguish Self-Reported vs Platform Verified vs Official Source.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
            
            {['eco-stays', 'conservation', 'community', 'environmental', 'verification'].includes(activeTab) && (
              <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden p-12 text-center text-stone-500">
                <div className="text-stone-400 mb-2">Detailed {activeTab} view requires additional components.</div>
                <button 
                  onClick={() => setActiveTab('eco-destinations')}
                  className="px-4 py-2 mt-4 bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium rounded-lg text-sm transition-colors"
                >
                  Return to Eco Destinations
                </button>
              </div>
            )}
            
          </div>
        </div>
      </main>

      {/* Destination Detail Drawer */}
      {selectedDestination && (
        <>
          <div className="fixed inset-0 bg-black/30 z-50 transition-opacity" onClick={() => setSelectedDestination(null)} />
          <div className="fixed inset-y-0 right-0 w-full md:w-[600px] bg-white z-50 shadow-2xl flex flex-col transform transition-transform duration-300">
            <div className="px-6 py-4 border-b border-stone-200 flex justify-between items-start bg-stone-50">
              <div>
                <h2 className="text-2xl font-serif text-stone-800">{selectedDestination}</h2>
                <div className="flex items-center gap-3 mt-1 text-sm text-stone-500">
                  <span className="font-medium text-stone-700">Eco Destination</span>
                  <span>📍 Ranchi</span>
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-green-50 text-green-700 text-xs font-medium border border-green-200/50">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Published
                  </span>
                </div>
              </div>
              <button onClick={() => setSelectedDestination(null)} className="text-stone-400 hover:text-stone-600 text-2xl font-light">&times;</button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              {/* Score Breakdown Section */}
              <section className="bg-stone-50 rounded-xl p-5 border border-stone-200 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider">Sustainability Score</h3>
                    <p className="text-xs text-stone-500 mt-0.5">Based on verified official metrics</p>
                  </div>
                  <div className="text-3xl font-serif text-green-700">92 <span className="text-xl text-stone-400">/ 100</span></div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-stone-700 font-medium">Conservation</span>
                    <div className="flex items-center gap-3 w-1/2">
                      <div className="flex-1 h-2 bg-stone-200 rounded-full overflow-hidden">
                        <div className="h-full bg-green-600 w-full"></div>
                      </div>
                      <span className="font-mono text-stone-600 w-12 text-right">25/25</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-stone-700 font-medium">Waste Management</span>
                    <div className="flex items-center gap-3 w-1/2">
                      <div className="flex-1 h-2 bg-stone-200 rounded-full overflow-hidden">
                        <div className="h-full bg-yellow-500 w-[90%]"></div>
                      </div>
                      <span className="font-mono text-stone-600 w-12 text-right">18/20</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-stone-700 font-medium">Community Benefit</span>
                    <div className="flex items-center gap-3 w-1/2">
                      <div className="flex-1 h-2 bg-stone-200 rounded-full overflow-hidden">
                        <div className="h-full bg-green-500 w-[95%]"></div>
                      </div>
                      <span className="font-mono text-stone-600 w-12 text-right">19/20</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-stone-700 font-medium">Visitor Management</span>
                    <div className="flex items-center gap-3 w-1/2">
                      <div className="flex-1 h-2 bg-stone-200 rounded-full overflow-hidden">
                        <div className="h-full bg-yellow-500 w-[75%]"></div>
                      </div>
                      <span className="font-mono text-stone-600 w-12 text-right">15/20</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-stone-700 font-medium">Environmental Impact</span>
                    <div className="flex items-center gap-3 w-1/2">
                      <div className="flex-1 h-2 bg-stone-200 rounded-full overflow-hidden">
                        <div className="h-full bg-green-600 w-full"></div>
                      </div>
                      <span className="font-mono text-stone-600 w-12 text-right">15/15</span>
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-stone-200 flex justify-between items-center text-sm">
                  <button className="text-green-700 hover:text-green-800 font-medium underline">View Score Methodology</button>
                  <span className="inline-flex items-center gap-1 text-green-700 font-medium text-xs">
                    <span className="bg-green-100 p-0.5 rounded-full">✓</span> Verified Score
                  </span>
                </div>
              </section>

              {/* Score History */}
              <section className="space-y-4">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider border-b border-stone-200 pb-2">Eco Score History</h3>
                <div className="bg-stone-50 rounded-lg p-4 flex gap-8 items-center border border-stone-200">
                  <div className="flex-1">
                    <div className="flex justify-between text-sm font-medium mb-2">
                      <span className="text-stone-500">2025</span>
                      <span className="text-stone-900">2026</span>
                    </div>
                    <div className="relative h-24 w-full">
                      {/* Fake line chart */}
                      <svg className="w-full h-full text-green-600" viewBox="0 0 100 40" preserveAspectRatio="none">
                        <polyline fill="none" stroke="currentColor" strokeWidth="2" points="0,30 50,35 100,10" />
                        <circle cx="0" cy="30" r="3" fill="currentColor" />
                        <circle cx="100" cy="10" r="3" fill="currentColor" />
                      </svg>
                      <span className="absolute bottom-1 left-0 text-xs font-mono text-stone-500">88</span>
                      <span className="absolute top-1 right-0 text-xs font-mono text-green-700 font-bold bg-green-50 px-1 rounded">92</span>
                    </div>
                  </div>
                  <div className="w-px h-16 bg-stone-200"></div>
                  <div className="w-1/3 space-y-3 text-sm">
                    <div>
                      <span className="block text-stone-500 text-xs">Last Evaluated</span>
                      <span className="font-medium text-stone-900">Oct 12, 2026</span>
                    </div>
                    <div>
                      <span className="block text-stone-500 text-xs">Reviewed By</span>
                      <span className="font-medium text-stone-900">Environmental Dept</span>
                    </div>
                  </div>
                </div>
              </section>

              {/* Verification Evidence */}
              <section className="space-y-4">
                <div className="flex justify-between items-end border-b border-stone-200 pb-2">
                  <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider">Verification Evidence</h3>
                  <button className="text-xs text-green-700 hover:text-green-800 font-medium">Review All Evidence</button>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 bg-white border border-stone-200 rounded-lg text-sm">
                    <span className="font-medium text-stone-700">Environmental Data</span>
                    <span className="inline-flex items-center gap-1 text-green-700 font-medium text-xs">✓ Verified</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white border border-stone-200 rounded-lg text-sm">
                    <span className="font-medium text-stone-700">Community Impact</span>
                    <span className="inline-flex items-center gap-1 text-green-700 font-medium text-xs">✓ Verified</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white border border-yellow-200 rounded-lg text-sm bg-yellow-50/50">
                    <span className="font-medium text-stone-700">Waste Management</span>
                    <span className="inline-flex items-center gap-1 text-yellow-700 font-medium text-xs">🟡 Pending Update</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white border border-stone-200 rounded-lg text-sm">
                    <span className="font-medium text-stone-700">Visitor Management</span>
                    <span className="inline-flex items-center gap-1 text-green-700 font-medium text-xs">✓ Verified</span>
                  </div>
                </div>
              </section>

              {/* Visitor Capacity */}
              <section className="space-y-4">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider border-b border-stone-200 pb-2">Visitor Management</h3>
                <div className="bg-stone-50 p-4 rounded-lg border border-stone-200 flex gap-6">
                  <div>
                    <span className="block text-stone-500 text-xs mb-1">Daily Capacity</span>
                    <span className="text-lg font-medium text-stone-900">2,000 <span className="text-sm font-normal text-stone-500">/ day</span></span>
                  </div>
                  <div className="w-px bg-stone-200"></div>
                  <div>
                    <span className="block text-stone-500 text-xs mb-1">Current Visitors</span>
                    <span className="text-lg font-medium text-stone-900">842</span>
                  </div>
                  <div className="w-px bg-stone-200"></div>
                  <div>
                    <span className="block text-stone-500 text-xs mb-1">Status</span>
                    <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-green-50 text-green-700 text-xs font-medium border border-green-200/50 mt-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Normal Load
                    </span>
                  </div>
                </div>
              </section>

              {/* AI Insight Mock */}
              <section className="bg-green-50/50 rounded-xl p-4 border border-green-200/50">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">🤖</span>
                  <h3 className="text-sm font-bold text-green-900 uppercase tracking-wider">AI Sustainability Intelligence</h3>
                </div>
                <p className="text-sm text-green-800 mb-3">Visitor activity patterns suggest a 15% lower environmental impact during off-peak hours compared to historical baseline.</p>
                <div className="flex items-center gap-4 text-xs font-medium">
                  <span className="bg-green-100 text-green-700 px-2 py-1 rounded">AI Recommendation</span>
                  <button className="text-green-700 hover:underline">Investigate Trend</button>
                </div>
              </section>
            </div>
            
            <div className="p-4 border-t border-stone-200 bg-white flex justify-end gap-3">
              <button className="px-4 py-2 border border-stone-200 hover:bg-stone-50 text-stone-700 font-medium rounded-lg text-sm transition-colors">
                View Guidelines
              </button>
              <button className="px-6 py-2 bg-stone-800 hover:bg-stone-900 text-white font-medium rounded-lg text-sm transition-colors shadow-sm">
                Manage Destination
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
