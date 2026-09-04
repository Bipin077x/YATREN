import { useState, useEffect } from 'react'

export interface AdminSOSPageProps {
  onNavigate: (href: string) => void
}

export function AdminSOSPage({ onNavigate }: AdminSOSPageProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [selectedIncident, setSelectedIncident] = useState<string | null>('SOS-10284')
  const [connectionStatus, setConnectionStatus] = useState<'online' | 'offline'>('online')

  // Modals state
  const [showAssignModal, setShowAssignModal] = useState(false)
  const [showResolveModal, setShowResolveModal] = useState(false)
  const [showBroadcastModal, setShowBroadcastModal] = useState(false)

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

  return (
    <div className="min-h-screen bg-stone-900 flex flex-col md:flex-row font-sans text-stone-300">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/80 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed md:sticky top-0 left-0 h-screen w-64 bg-stone-950 border-r border-stone-800 flex flex-col z-50 transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'} overflow-y-auto`}>
        <div className="p-6">
          <div className="flex items-center gap-2 text-white text-xl font-serif mb-8">
            <span className="text-2xl">🌿</span>
            <span>YATREN</span>
          </div>

          <div className="space-y-6">
            <div>
              <div className="text-xs font-bold text-stone-600 uppercase tracking-wider mb-3 px-3">MAIN</div>
              <div className="space-y-1">
                {TABS.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      onNavigate(tab.route)
                      setSidebarOpen(false)
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors hover:bg-stone-800 hover:text-white`}
                  >
                    <span className="text-lg">{tab.icon}</span>
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-bold text-stone-600 uppercase tracking-wider mb-3 px-3">OPERATIONS</div>
              <div className="space-y-1">
                {OP_TABS.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      onNavigate(tab.route)
                      setSidebarOpen(false)
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                      tab.id === 'sos'
                        ? 'bg-red-950 border border-red-900/50 text-red-400 font-medium'
                        : 'hover:bg-stone-800 hover:text-white'
                    }`}
                  >
                    <span className="text-lg">{tab.icon}</span>
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <div className="text-xs font-bold text-stone-600 uppercase tracking-wider mb-3 px-3">ANALYTICS</div>
              <div className="space-y-1">
                {ANALYTICS_TABS.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      onNavigate(tab.route)
                      setSidebarOpen(false)
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors hover:bg-stone-800 hover:text-white`}
                  >
                    <span className="text-lg">{tab.icon}</span>
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-bold text-stone-600 uppercase tracking-wider mb-3 px-3">SYSTEM</div>
              <div className="space-y-1">
                {SYS_TABS.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      onNavigate(tab.route)
                      setSidebarOpen(false)
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors hover:bg-stone-800 hover:text-white`}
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
      <main className="flex-1 flex flex-col h-screen overflow-hidden bg-stone-900">
        {/* Header */}
        <header className="bg-stone-950 border-b border-stone-800 p-4 sticky top-0 z-10 flex-shrink-0">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <button 
                className="md:hidden p-2 -ml-2 text-stone-400 hover:bg-stone-800 rounded-lg"
                onClick={() => setSidebarOpen(true)}
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <div>
                <h1 className="text-2xl font-serif text-white flex items-center gap-3">
                  <span className="text-red-500">🚨</span> Emergency Response Center
                </h1>
                <p className="text-stone-400 text-sm mt-1">Monitor, verify, and coordinate active traveler emergencies.</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-stone-900 rounded border border-stone-800">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-xs font-medium text-stone-300">System Operational</span>
              </div>
              <button className="px-4 py-2 border border-stone-700 hover:bg-stone-800 text-stone-300 font-medium rounded-lg text-sm transition-colors">
                Responder Directory
              </button>
              <button onClick={() => setShowBroadcastModal(true)} className="px-4 py-2 bg-red-700 hover:bg-red-800 text-white font-medium rounded-lg text-sm transition-colors shadow-sm flex items-center gap-2">
                Emergency Broadcast
              </button>
            </div>
          </div>
        </header>

        {/* Content Area - 3 Column Layout */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          
          {/* Left Column: Incident Queue */}
          <div className="w-full md:w-80 bg-stone-950 border-r border-stone-800 flex flex-col flex-shrink-0">
            <div className="p-4 border-b border-stone-800">
              <h2 className="text-lg font-bold text-white uppercase tracking-wider flex justify-between items-center">
                Active Incidents
                <span className="bg-red-600 text-white text-xs px-2 py-0.5 rounded-full">7</span>
              </h2>
              
              <div className="flex gap-2 mt-4 overflow-x-auto hide-scrollbar pb-1">
                <button className="px-3 py-1 bg-stone-800 text-white text-xs rounded font-medium border border-stone-700 whitespace-nowrap">All</button>
                <button className="px-3 py-1 bg-red-950 text-red-400 text-xs rounded font-medium border border-red-900 whitespace-nowrap">Critical</button>
                <button className="px-3 py-1 bg-transparent text-stone-400 text-xs rounded font-medium hover:bg-stone-800 whitespace-nowrap">High</button>
                <button className="px-3 py-1 bg-transparent text-stone-400 text-xs rounded font-medium hover:bg-stone-800 whitespace-nowrap">Medium</button>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-3 space-y-3">
              {/* Incident Card 1 */}
              <div 
                onClick={() => setSelectedIncident('SOS-10284')}
                className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                  selectedIncident === 'SOS-10284' 
                    ? 'bg-stone-800 border-red-500/50' 
                    : 'bg-stone-900 border-stone-800 hover:border-stone-700'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="font-mono text-xs text-stone-400">SOS-10284</div>
                  <div className="flex gap-2">
                    <span className="text-[10px] uppercase font-bold text-red-400 bg-red-950 px-1.5 py-0.5 rounded">Critical</span>
                    <span className="text-[10px] uppercase font-bold text-orange-400 bg-orange-950 px-1.5 py-0.5 rounded">Awaiting</span>
                  </div>
                </div>
                <h3 className="font-bold text-white text-sm mb-1 flex items-center gap-2">
                  <span>🩺</span> Medical Emergency
                </h3>
                <div className="text-xs text-stone-400 flex items-center gap-1 mb-2">
                  <span>📍</span> Near Netarhat
                </div>
                <div className="text-xs text-stone-500">Reported 4 min ago</div>
              </div>

              {/* Incident Card 2 */}
              <div 
                onClick={() => setSelectedIncident('SOS-10285')}
                className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                  selectedIncident === 'SOS-10285' 
                    ? 'bg-stone-800 border-orange-500/50' 
                    : 'bg-stone-900 border-stone-800 hover:border-stone-700'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="font-mono text-xs text-stone-400">SOS-10285</div>
                  <div className="flex gap-2">
                    <span className="text-[10px] uppercase font-bold text-orange-400 bg-orange-950 px-1.5 py-0.5 rounded">High</span>
                    <span className="text-[10px] uppercase font-bold text-yellow-400 bg-yellow-950 px-1.5 py-0.5 rounded">Assigned</span>
                  </div>
                </div>
                <h3 className="font-bold text-white text-sm mb-1 flex items-center gap-2">
                  <span>🧭</span> Lost Traveler
                </h3>
                <div className="text-xs text-stone-400 flex items-center gap-1 mb-2">
                  <span>📍</span> Betla National Park
                </div>
                <div className="text-xs text-stone-500">Reported 12 min ago</div>
              </div>
            </div>
          </div>

          {/* Center Column: GIS Map */}
          <div className="flex-1 relative bg-stone-800 flex flex-col">
            {/* Map Top Bar */}
            <div className="absolute top-4 left-4 right-4 z-10 flex justify-between items-start pointer-events-none">
              <div className="grid grid-cols-3 gap-2 pointer-events-auto">
                <div className="bg-stone-950/80 backdrop-blur border border-stone-700 p-2 rounded shadow flex flex-col">
                  <span className="text-[10px] uppercase tracking-wider text-stone-400">Active SOS</span>
                  <span className="text-lg font-bold text-white">7</span>
                </div>
                <div className="bg-stone-950/80 backdrop-blur border border-stone-700 p-2 rounded shadow flex flex-col">
                  <span className="text-[10px] uppercase tracking-wider text-stone-400">Responders</span>
                  <span className="text-lg font-bold text-orange-400">12</span>
                </div>
                <div className="bg-stone-950/80 backdrop-blur border border-stone-700 p-2 rounded shadow flex flex-col">
                  <span className="text-[10px] uppercase tracking-wider text-stone-400">Resolved Today</span>
                  <span className="text-lg font-bold text-green-500">24</span>
                </div>
              </div>
              <div className="flex flex-col gap-2 pointer-events-auto">
                <button className="bg-stone-950/80 backdrop-blur border border-stone-700 p-2 rounded shadow hover:bg-stone-900 transition-colors">
                  📡 Layers
                </button>
                <div className="bg-stone-950/80 backdrop-blur border border-stone-700 p-2 rounded shadow flex flex-col gap-2">
                  <button className="text-stone-300 hover:text-white">+</button>
                  <div className="h-px bg-stone-700"></div>
                  <button className="text-stone-300 hover:text-white">−</button>
                </div>
              </div>
            </div>
            
            {/* Connection Warning */}
            {connectionStatus === 'offline' && (
              <div className="absolute top-20 left-1/2 -translate-x-1/2 z-20 bg-red-600 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-3">
                <span className="text-xl">⚠️</span>
                <div>
                  <div className="font-bold text-sm">Connection Lost</div>
                  <div className="text-xs text-red-100">Live location and responder status may be outdated. Last synchronized: 18:44</div>
                </div>
              </div>
            )}

            {/* Map Mockup */}
            <div className="flex-1 w-full h-full bg-[#1a1c1a] relative overflow-hidden flex items-center justify-center border-b md:border-b-0 border-stone-800">
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'#4ade80\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
              
              {/* Markers Mock */}
              {selectedIncident === 'SOS-10284' && (
                <>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center animate-pulse">
                    <div className="w-48 h-48 bg-red-500/10 rounded-full border border-red-500/30 flex items-center justify-center">
                      <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-white shadow-[0_0_15px_rgba(220,38,38,0.7)] z-10 text-sm">
                        🚨
                      </div>
                    </div>
                  </div>
                  <div className="absolute top-[40%] left-[60%] flex flex-col items-center">
                    <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white shadow-lg text-xs">🚓</div>
                  </div>
                  <div className="absolute top-[60%] left-[45%] flex flex-col items-center">
                    <div className="w-6 h-6 bg-white rounded flex items-center justify-center text-red-600 shadow-lg text-xs font-bold">🚑</div>
                  </div>
                  
                  {/* Route Line Mock */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none">
                    <path d="M 60% 40% Q 55% 45% 50% 50%" fill="none" stroke="#3b82f6" strokeWidth="3" strokeDasharray="6,6" className="opacity-70" />
                    <path d="M 45% 60% Q 48% 55% 50% 50%" fill="none" stroke="#ffffff" strokeWidth="3" strokeDasharray="6,6" className="opacity-70" />
                  </svg>
                </>
              )}
            </div>
          </div>

          {/* Right Column: Incident Details & Controls */}
          {selectedIncident && (
            <div className="w-full md:w-[450px] bg-stone-950 border-l border-stone-800 flex flex-col flex-shrink-0 z-20 shadow-[-10px_0_20px_rgba(0,0,0,0.5)]">
              <div className="p-4 border-b border-stone-800 flex justify-between items-start bg-stone-900/50">
                <div>
                  <h2 className="text-xl font-serif text-white flex items-center gap-3">
                    {selectedIncident}
                    <span className="text-[10px] font-sans font-bold px-2 py-0.5 bg-red-950 text-red-400 rounded border border-red-900">CRITICAL</span>
                  </h2>
                  <div className="text-sm font-medium text-stone-300 mt-1 flex items-center gap-2">
                    🩺 Medical Emergency
                  </div>
                </div>
                <button onClick={() => setSelectedIncident(null)} className="text-stone-500 hover:text-stone-300 text-2xl font-light">&times;</button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-5 space-y-6">
                
                {/* Location & Time */}
                <section className="bg-stone-900 rounded-lg p-4 border border-stone-800">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider">📍 Last Known Location</h3>
                    <div className="flex items-center gap-1.5 px-2 py-0.5 bg-green-950/50 text-green-400 rounded text-xs border border-green-900/50">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span> Live
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm mb-2">
                    <div>
                      <div className="text-stone-500 text-xs">Coordinates</div>
                      <div className="font-mono text-stone-300">23.4721° N, 84.2678° E</div>
                    </div>
                    <div>
                      <div className="text-stone-500 text-xs">Accuracy</div>
                      <div className="font-mono text-stone-300">±18m</div>
                    </div>
                  </div>
                  <div className="text-xs text-orange-400 font-medium">Last Updated: 18:44:02 (10 sec ago)</div>
                </section>

                {/* Traveler Info */}
                <section className="space-y-3">
                  <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider border-b border-stone-800 pb-2">Traveler Information</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-stone-500 text-xs">Name</div>
                      <div className="font-medium text-stone-200">Rahul Sharma</div>
                    </div>
                    <div>
                      <div className="text-stone-500 text-xs">Phone</div>
                      <div className="font-medium text-stone-200">+91 98765 43210</div>
                    </div>
                    <div className="col-span-2">
                      <div className="text-stone-500 text-xs">Current Trip</div>
                      <div className="font-medium text-stone-200 flex justify-between">
                        <span>Netarhat Weekend Retreat</span>
                        <span className="text-green-500 font-medium">TRP-8842</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Medical Auth Mock */}
                  <div className="bg-blue-950/30 p-3 rounded border border-blue-900/50 text-sm">
                    <div className="flex gap-2 items-center text-blue-400 font-medium mb-1 text-xs uppercase tracking-wider">
                      <span>🩺</span> Authorized Emergency Info
                    </div>
                    <div className="text-stone-300">
                      <span className="text-stone-500">Allergies:</span> Penicillin<br/>
                      <span className="text-stone-500">Blood Type:</span> O+
                    </div>
                  </div>
                </section>

                {/* Assign Responder / Services */}
                <section className="space-y-3">
                  <div className="flex justify-between items-center border-b border-stone-800 pb-2">
                    <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider">Assign Responder</h3>
                  </div>
                  
                  <div className="space-y-2">
                    {/* Available Responder 1 */}
                    <div className="bg-stone-900 p-3 rounded-lg border border-stone-800 hover:border-stone-600 transition-colors flex justify-between items-center">
                      <div>
                        <div className="font-bold text-white text-sm flex items-center gap-2">
                          <span className="bg-white text-red-600 text-xs px-1 rounded font-bold">🚑</span> Ambulance — Unit A12
                        </div>
                        <div className="text-xs text-stone-400 mt-1">📍 4.2 km • ETA: <span className="text-orange-400 font-medium">8 min</span></div>
                      </div>
                      <button onClick={() => setShowAssignModal(true)} className="px-3 py-1.5 bg-stone-800 hover:bg-stone-700 text-white text-xs font-medium rounded border border-stone-700">
                        Assign
                      </button>
                    </div>

                    {/* Available Responder 2 */}
                    <div className="bg-stone-900 p-3 rounded-lg border border-stone-800 hover:border-stone-600 transition-colors flex justify-between items-center">
                      <div>
                        <div className="font-bold text-white text-sm flex items-center gap-2">
                          <span className="bg-blue-600 text-white text-xs px-1 rounded font-bold">🚓</span> Police — Unit P21
                        </div>
                        <div className="text-xs text-stone-400 mt-1">📍 8.1 km • ETA: <span className="text-stone-300 font-medium">16 min</span></div>
                      </div>
                      <button onClick={() => setShowAssignModal(true)} className="px-3 py-1.5 bg-stone-800 hover:bg-stone-700 text-white text-xs font-medium rounded border border-stone-700">
                        Assign
                      </button>
                    </div>
                  </div>
                </section>

                {/* Timeline */}
                <section className="space-y-3">
                  <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider border-b border-stone-800 pb-2">Incident Timeline</h3>
                  <div className="space-y-3 pl-2 relative before:absolute before:inset-y-0 before:left-3 before:w-0.5 before:bg-stone-800">
                    <div className="relative pl-6">
                      <span className="absolute left-0 top-1.5 w-2 h-2 rounded-full bg-red-500 ring-4 ring-red-950"></span>
                      <div className="text-sm font-medium text-stone-200">SOS Activated</div>
                      <div className="text-xs text-stone-500">18:42:15</div>
                    </div>
                    <div className="relative pl-6">
                      <span className="absolute left-0 top-1.5 w-2 h-2 rounded-full bg-stone-500 ring-4 ring-stone-900"></span>
                      <div className="text-sm font-medium text-stone-400">Operator Notified</div>
                      <div className="text-xs text-stone-500">18:43:02</div>
                    </div>
                    <div className="relative pl-6">
                      <span className="absolute left-0 top-1.5 w-2 h-2 rounded-full bg-stone-800 border-2 border-stone-600"></span>
                      <div className="text-sm font-medium text-stone-600">Awaiting Assignment...</div>
                    </div>
                  </div>
                </section>

                {/* Operator Notes */}
                <section className="space-y-2">
                  <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider flex justify-between">
                    Operator Notes <span className="text-[10px] text-stone-600 font-normal">Internal</span>
                  </h3>
                  <textarea rows={2} placeholder="Add emergency note..." className="w-full px-3 py-2 text-sm rounded-lg border border-stone-700 bg-stone-900 text-white focus:outline-none focus:border-stone-500"></textarea>
                  <button className="text-xs font-medium text-stone-400 border border-stone-700 px-3 py-1.5 rounded hover:bg-stone-800">Save Note</button>
                </section>
                
                {/* AI Priority Recommendation */}
                <div className="bg-stone-900 p-3 rounded border border-stone-800 flex gap-3 items-start">
                  <span className="text-xl">🤖</span>
                  <div>
                    <div className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">AI Recommendation</div>
                    <div className="text-sm text-stone-300">
                      <strong>Priority: Critical.</strong> Medical emergency in remote location. Dispatch ambulance A12 immediately.
                    </div>
                  </div>
                </div>

              </div>
              
              {/* Bottom Actions */}
              <div className="p-4 border-t border-stone-800 bg-stone-950 grid grid-cols-2 gap-3">
                <button className="py-2.5 bg-green-700 hover:bg-green-600 text-white font-bold flex items-center justify-center gap-2 rounded-lg text-sm transition-colors">
                  <span>📞</span> Call Traveler
                </button>
                <button className="py-2.5 bg-stone-800 hover:bg-stone-700 text-white font-bold flex items-center justify-center gap-2 rounded-lg text-sm transition-colors border border-stone-700">
                  <span>💬</span> Message
                </button>
                <button 
                  onClick={() => setShowResolveModal(true)}
                  className="col-span-2 py-2.5 bg-stone-900 hover:bg-stone-800 text-stone-300 font-medium rounded-lg text-sm transition-colors border border-stone-800"
                >
                  Resolve Incident
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Assign Responder Modal */}
      {showAssignModal && (
        <div className="fixed inset-0 bg-black/70 z-[60] flex items-center justify-center p-4">
          <div className="bg-stone-900 border border-stone-800 rounded-xl shadow-2xl max-w-sm w-full p-6 text-stone-200">
            <h3 className="text-lg font-bold text-white mb-2">Assign Responder?</h3>
            <p className="text-sm text-stone-400 mb-4">You are assigning <strong className="text-white">Ambulance Unit A12</strong> to incident SOS-10284.</p>
            
            <div className="bg-stone-950 p-3 rounded border border-stone-800 mb-6 text-sm">
              <div className="flex justify-between mb-1">
                <span className="text-stone-500">Distance:</span>
                <span className="text-stone-300">4.2 km</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">ETA:</span>
                <span className="text-orange-400 font-medium">8 min</span>
              </div>
            </div>

            <div className="flex gap-3 justify-end">
              <button onClick={() => setShowAssignModal(false)} className="px-4 py-2 text-stone-400 hover:text-white font-medium text-sm">Cancel</button>
              <button onClick={() => { setShowAssignModal(false); }} className="px-4 py-2 bg-white text-stone-900 hover:bg-stone-200 rounded font-bold text-sm">Confirm Dispatch</button>
            </div>
          </div>
        </div>
      )}

      {/* Resolve Incident Modal */}
      {showResolveModal && (
        <div className="fixed inset-0 bg-black/70 z-[60] flex items-center justify-center p-4">
          <div className="bg-stone-900 border border-stone-800 rounded-xl shadow-2xl max-w-md w-full p-6 text-stone-200">
            <h3 className="text-lg font-bold text-white mb-2">Resolve Incident</h3>
            <p className="text-sm text-stone-400 mb-4">Select the resolution type to close SOS-10284.</p>
            
            <div className="space-y-4 mb-6">
              <div>
                <label className="block font-medium text-sm text-stone-400 mb-1">Resolution Type</label>
                <select className="w-full px-3 py-2 rounded-lg border border-stone-700 bg-stone-950 text-white focus:outline-none focus:border-stone-500 text-sm">
                  <option>Medical Assistance Provided</option>
                  <option>Traveler Safe</option>
                  <option>Transport Arranged</option>
                  <option>Transferred to Authority</option>
                  <option>False Alarm</option>
                </select>
              </div>
              <div>
                <label className="block font-medium text-sm text-stone-400 mb-1">Resolution Note (Required)</label>
                <textarea rows={3} className="w-full px-3 py-2 rounded-lg border border-stone-700 bg-stone-950 text-white focus:outline-none focus:border-stone-500 text-sm" placeholder="Summarize outcome for audit log..."></textarea>
              </div>
            </div>

            <div className="flex gap-3 justify-end">
              <button onClick={() => setShowResolveModal(false)} className="px-4 py-2 text-stone-400 hover:text-white font-medium text-sm">Cancel</button>
              <button onClick={() => { setShowResolveModal(false); setSelectedIncident(null); }} className="px-4 py-2 bg-green-700 text-white hover:bg-green-600 rounded font-bold text-sm">Confirm Resolution</button>
            </div>
          </div>
        </div>
      )}

      {/* Emergency Broadcast Modal */}
      {showBroadcastModal && (
        <div className="fixed inset-0 bg-black/80 z-[70] flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-stone-900 border border-red-900/50 rounded-xl shadow-2xl max-w-2xl w-full my-8 text-stone-200 overflow-hidden">
            <div className="bg-red-950 border-b border-red-900/50 p-6 text-white">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-3xl">🚨</span>
                <h2 className="text-2xl font-serif">Emergency Broadcast</h2>
              </div>
              <p className="text-red-200 text-sm">
                Warning: Emergency notifications override marketing opt-outs and reach large audiences immediately.
              </p>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <label className="block font-medium text-stone-400 mb-1">Emergency Type</label>
                  <select className="w-full px-3 py-2 rounded-lg border border-stone-700 bg-stone-950 text-white focus:outline-none focus:border-stone-500">
                    <option>Severe Weather / Flooding</option>
                    <option>Road Closure / Infrastructure</option>
                    <option>Safety Threat</option>
                  </select>
                </div>
                <div>
                  <label className="block font-medium text-stone-400 mb-1">Official Source (Required)</label>
                  <input type="text" className="w-full px-3 py-2 rounded-lg border border-stone-700 bg-stone-950 text-white focus:outline-none focus:border-stone-500" placeholder="e.g. State Police" />
                </div>
              </div>
              
              <div className="text-sm">
                <label className="block font-medium text-stone-400 mb-1">Affected Region / Audience</label>
                <select className="w-full px-3 py-2 rounded-lg border border-stone-700 bg-stone-950 text-white focus:outline-none focus:border-stone-500 mb-2">
                  <option>All Travelers in Latehar District</option>
                  <option>Statewide Active Users</option>
                </select>
              </div>

              <div className="text-sm">
                <label className="block font-medium text-stone-400 mb-1">Broadcast Message</label>
                <textarea rows={3} className="w-full px-3 py-2 rounded-lg border border-red-900/50 bg-red-950/20 text-white focus:outline-none focus:border-red-500 font-medium" placeholder="Enter critical safety instructions..."></textarea>
                
                <div className="bg-stone-800 p-3 rounded mt-2 text-xs border border-stone-700 flex gap-2 items-start">
                  <span className="text-lg">🤖</span>
                  <div className="text-stone-300">
                    <strong className="text-white block mb-1">AI Safety Check</strong> 
                    Ensure message contains validity timeframe (e.g. "Valid until [Time]"). Do not fabricate unverified road conditions.
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-4 border-t border-stone-800 bg-stone-950 flex justify-end gap-3">
              <button onClick={() => setShowBroadcastModal(false)} className="px-4 py-2 text-stone-400 hover:text-white font-medium rounded-lg text-sm">
                Cancel
              </button>
              <button onClick={() => setShowBroadcastModal(false)} className="px-6 py-2 bg-red-600 hover:bg-red-500 text-white font-bold rounded-lg text-sm transition-colors shadow-sm">
                Review & Send
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
