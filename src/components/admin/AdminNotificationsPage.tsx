import { useState } from 'react'

export interface AdminNotificationsPageProps {
  onNavigate: (href: string) => void
}

type TabId = 'overview' | 'all' | 'create' | 'scheduled' | 'templates' | 'emergency' | 'campaigns' | 'reports'

export function AdminNotificationsPage({ onNavigate }: AdminNotificationsPageProps) {
  const [activeTab, setActiveTab] = useState<TabId>('all')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [selectedNotification, setSelectedNotification] = useState<string | null>(null)
  
  // Modals state
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showEmergencyModal, setShowEmergencyModal] = useState(false)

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
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors hover:bg-green-900/30 hover:text-white`}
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
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                      tab.id === 'notifications'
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
                <h1 className="text-2xl font-serif text-green-950">Notifications & Communication</h1>
                <p className="text-stone-500 text-sm mt-1">Create, schedule, monitor, and manage traveler communications.</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 border border-stone-200 hover:bg-stone-50 text-stone-700 font-medium rounded-lg text-sm transition-colors">
                Templates
              </button>
              <button className="px-4 py-2 border border-stone-200 hover:bg-stone-50 text-stone-700 font-medium rounded-lg text-sm transition-colors">
                Delivery Reports
              </button>
              <button className="px-4 py-2 border border-stone-200 hover:bg-stone-50 text-stone-700 font-medium rounded-lg text-sm transition-colors">
                Refresh
              </button>
              <button onClick={() => setShowCreateModal(true)} className="px-4 py-2 bg-green-700 hover:bg-green-800 text-white font-medium rounded-lg text-sm transition-colors shadow-sm flex items-center gap-2">
                <span>+</span> Create Notification
              </button>
            </div>
          </div>

          {/* Nav Tabs */}
          <div className="mt-6 -mb-6 overflow-x-auto hide-scrollbar">
            <div className="flex gap-6 border-b border-stone-200 min-w-max px-2">
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'all', label: 'All Notifications' },
                { id: 'create', label: 'Create' },
                { id: 'scheduled', label: 'Scheduled' },
                { id: 'templates', label: 'Templates' },
                { id: 'emergency', label: 'Emergency Alerts' },
                { id: 'campaigns', label: 'Campaigns' },
                { id: 'reports', label: 'Delivery Reports' },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => {
                    if(tab.id === 'emergency') {
                      setShowEmergencyModal(true);
                    } else if (tab.id === 'create') {
                      setShowCreateModal(true);
                    } else {
                      setActiveTab(tab.id as TabId);
                    }
                  }}
                  className={`pb-3 text-sm font-medium transition-colors relative whitespace-nowrap flex items-center gap-2 ${
                    activeTab === tab.id
                      ? 'text-green-700'
                      : 'text-stone-500 hover:text-stone-800'
                  }`}
                >
                  {tab.id === 'emergency' && <span className="text-red-500">🚨</span>}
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
                <span className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">🔔 Sent Today</span>
                <span className="text-2xl font-serif text-green-950">12,842</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
                <span className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">👥 Recipients</span>
                <span className="text-2xl font-serif text-green-950">9,421</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
                <span className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">✓ Delivered</span>
                <span className="text-2xl font-serif text-green-700">98.4%</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
                <span className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">👁️ Open Rate</span>
                <span className="text-2xl font-serif text-green-700">74.2%</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-yellow-200 shadow-sm flex flex-col justify-between bg-yellow-50/50">
                <span className="text-yellow-700 text-xs font-medium uppercase tracking-wider mb-1">⚠️ Failed</span>
                <span className="text-2xl font-serif text-yellow-900">1.6%</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-red-200 shadow-sm flex flex-col justify-between bg-red-50/50">
                <span className="text-red-700 text-xs font-medium uppercase tracking-wider mb-1">🚨 Emergency Alerts</span>
                <span className="text-2xl font-serif text-red-900">4</span>
              </div>
            </div>

            {/* Notifications Table (All Tab) */}
            {activeTab === 'all' && (
              <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden flex flex-col">
                {/* Search & Filters */}
                <div className="p-4 border-b border-stone-200 flex flex-col md:flex-row gap-4 items-center bg-stone-50/50">
                  <div className="relative flex-1 w-full">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400">🔍</span>
                    <input 
                      type="text" 
                      placeholder="Search title, campaign, notification ID..." 
                      className="w-full pl-10 pr-4 py-2 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-green-600/20 focus:border-green-600 text-sm"
                    />
                  </div>
                  <div className="flex gap-2 w-full md:w-auto overflow-x-auto hide-scrollbar pb-2 md:pb-0">
                    <select className="px-3 py-2 bg-white border border-stone-200 rounded-lg text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-green-600/20">
                      <option>Notification Type</option>
                      <option>Booking</option>
                      <option>Trip</option>
                      <option>Weather</option>
                      <option>Emergency</option>
                    </select>
                    <select className="px-3 py-2 bg-white border border-stone-200 rounded-lg text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-green-600/20">
                      <option>Status</option>
                      <option>Draft</option>
                      <option>Scheduled</option>
                      <option>Sent</option>
                      <option>Failed</option>
                    </select>
                    <select className="px-3 py-2 bg-white border border-stone-200 rounded-lg text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-green-600/20">
                      <option>Audience</option>
                      <option>All Travelers</option>
                      <option>Active Travelers</option>
                      <option>Hosts</option>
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
                        <th className="px-4 py-3">Notification</th>
                        <th className="px-4 py-3">Type</th>
                        <th className="px-4 py-3">Audience</th>
                        <th className="px-4 py-3 text-right">Sent</th>
                        <th className="px-4 py-3 text-right">Delivered</th>
                        <th className="px-4 py-3 text-right">Opened</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200 text-stone-700">
                      <tr className="hover:bg-stone-50 transition-colors">
                        <td className="px-4 py-3 font-medium text-stone-900 cursor-pointer hover:text-green-700" onClick={() => setSelectedNotification('NTF-9901')}>
                          Monsoon Safety Advisory
                        </td>
                        <td className="px-4 py-3">Weather</td>
                        <td className="px-4 py-3 text-stone-600">Travelers near Netarhat</td>
                        <td className="px-4 py-3 text-right">2,842</td>
                        <td className="px-4 py-3 text-right">2,798</td>
                        <td className="px-4 py-3 text-right text-stone-500">2,104</td>
                        <td className="px-4 py-3">
                          <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-green-50 text-green-700 text-xs font-medium border border-green-200/50">
                            🟢 Sent
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button className="text-green-700 hover:text-green-800 font-medium text-xs px-3 py-1.5 bg-green-50 rounded" onClick={() => setSelectedNotification('NTF-9901')}>View</button>
                        </td>
                      </tr>
                      <tr className="hover:bg-stone-50 transition-colors">
                        <td className="px-4 py-3 font-medium text-stone-900 cursor-pointer hover:text-green-700" onClick={() => setSelectedNotification('NTF-9902')}>
                          Booking Confirmation
                        </td>
                        <td className="px-4 py-3">Booking</td>
                        <td className="px-4 py-3 text-stone-600">Active Bookings</td>
                        <td className="px-4 py-3 text-right">184</td>
                        <td className="px-4 py-3 text-right">182</td>
                        <td className="px-4 py-3 text-right text-stone-500">—</td>
                        <td className="px-4 py-3">
                          <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-green-50 text-green-700 text-xs font-medium border border-green-200/50">
                            🟢 Sent
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button className="text-green-700 hover:text-green-800 font-medium text-xs px-3 py-1.5 bg-green-50 rounded" onClick={() => setSelectedNotification('NTF-9902')}>View</button>
                        </td>
                      </tr>
                      <tr className="hover:bg-red-50/20 transition-colors">
                        <td className="px-4 py-3 font-medium text-red-900 flex items-center gap-2 cursor-pointer" onClick={() => setSelectedNotification('NTF-9903')}>
                          <span className="text-red-500">🚨</span> Highway 33 Closure
                        </td>
                        <td className="px-4 py-3 text-red-700">Emergency</td>
                        <td className="px-4 py-3 text-stone-600">All Travelers (Radius)</td>
                        <td className="px-4 py-3 text-right">8,201</td>
                        <td className="px-4 py-3 text-right">8,105</td>
                        <td className="px-4 py-3 text-right text-stone-500">6,500</td>
                        <td className="px-4 py-3">
                          <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-green-50 text-green-700 text-xs font-medium border border-green-200/50">
                            🟢 Sent
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button className="text-green-700 hover:text-green-800 font-medium text-xs px-3 py-1.5 bg-green-50 rounded" onClick={() => setSelectedNotification('NTF-9903')}>View</button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}
            
            {activeTab !== 'all' && (
              <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden p-12 text-center text-stone-500">
                <div className="text-stone-400 mb-2">Detailed {activeTab} view requires additional components.</div>
                <button 
                  onClick={() => setActiveTab('all')}
                  className="px-4 py-2 mt-4 bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium rounded-lg text-sm transition-colors"
                >
                  Return to All Notifications
                </button>
              </div>
            )}
            
          </div>
        </div>
      </main>

      {/* Notification Detail Drawer */}
      {selectedNotification && (
        <>
          <div className="fixed inset-0 bg-black/30 z-50 transition-opacity" onClick={() => setSelectedNotification(null)} />
          <div className="fixed inset-y-0 right-0 w-full md:w-[600px] bg-white z-50 shadow-2xl flex flex-col transform transition-transform duration-300">
            <div className="px-6 py-4 border-b border-stone-200 flex justify-between items-start bg-stone-50">
              <div>
                <h2 className="text-xl font-serif text-stone-800 flex items-center gap-3">
                  Notification #{selectedNotification}
                  <span className="text-sm font-sans font-medium px-2 py-0.5 bg-green-100 text-green-800 rounded border border-green-200">Sent</span>
                </h2>
                <div className="text-sm text-stone-500 mt-1">Weather Advisory • Push & In-App</div>
              </div>
              <button onClick={() => setSelectedNotification(null)} className="text-stone-400 hover:text-stone-600 text-2xl font-light">&times;</button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              
              {/* Message Content */}
              <section className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm">
                <h3 className="font-bold text-lg text-stone-900 mb-2">Monsoon Safety Advisory</h3>
                <div className="text-stone-700 bg-stone-50 p-4 rounded-lg border border-stone-200 font-sans text-sm">
                  Heavy rainfall is expected near selected destinations. Check local conditions before travelling. Please contact your eco-stay host if you need to reschedule.
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm text-stone-600 pt-4 mt-4 border-t border-stone-100">
                  <div>
                    <span className="block text-xs text-stone-400 uppercase tracking-wider mb-1">Audience</span>
                    <span className="font-medium text-stone-800">Travelers visiting Netarhat in the next 7 days</span>
                  </div>
                  <div>
                    <span className="block text-xs text-stone-400 uppercase tracking-wider mb-1">Created By</span>
                    <span className="font-medium text-stone-800">Admin (Sys)</span>
                  </div>
                  <div>
                    <span className="block text-xs text-stone-400 uppercase tracking-wider mb-1">Priority</span>
                    <span className="font-medium text-orange-600">🟠 High</span>
                  </div>
                  <div>
                    <span className="block text-xs text-stone-400 uppercase tracking-wider mb-1">Channels</span>
                    <span className="font-medium text-stone-800">Push, In-App</span>
                  </div>
                </div>
              </section>

              {/* Delivery Timeline */}
              <section className="space-y-4">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider border-b border-stone-200 pb-2">Communication Timeline</h3>
                <div className="space-y-4 pl-2 relative before:absolute before:inset-y-0 before:left-3 before:w-0.5 before:bg-stone-200">
                  <div className="relative pl-6">
                    <span className="absolute left-0 top-1.5 w-2 h-2 rounded-full bg-stone-400"></span>
                    <div className="text-sm font-medium text-stone-900">Created</div>
                    <div className="text-xs text-stone-500">Oct 12, 10:00 AM</div>
                  </div>
                  <div className="relative pl-6">
                    <span className="absolute left-0 top-1.5 w-2 h-2 rounded-full bg-green-500 ring-4 ring-green-50"></span>
                    <div className="text-sm font-medium text-stone-900">Approved & Scheduled</div>
                    <div className="text-xs text-stone-500">Oct 12, 10:15 AM by Operations Manager</div>
                  </div>
                  <div className="relative pl-6">
                    <span className="absolute left-0 top-1.5 w-2 h-2 rounded-full bg-green-500 ring-4 ring-green-50"></span>
                    <div className="text-sm font-medium text-stone-900">Sent</div>
                    <div className="text-xs text-stone-500">Oct 12, 11:00 AM</div>
                  </div>
                  <div className="relative pl-6">
                    <span className="absolute left-0 top-1.5 w-2 h-2 rounded-full bg-green-500 ring-4 ring-green-50"></span>
                    <div className="text-sm font-medium text-stone-900">Delivery Processing</div>
                    <div className="text-xs text-stone-500">98.4% Delivered (2,798/2,842)</div>
                  </div>
                </div>
              </section>

              {/* Delivery Failures */}
              <section className="space-y-4">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider border-b border-stone-200 pb-2 flex justify-between">
                  <span>Delivery Failures (44)</span>
                  <button className="text-xs text-green-700 font-medium normal-case">Export List</button>
                </h3>
                <div className="bg-stone-50 p-4 rounded-lg border border-stone-200 text-sm space-y-2">
                  <div className="flex justify-between text-stone-700">
                    <span>Invalid Push Token</span>
                    <span className="font-mono">38</span>
                  </div>
                  <div className="flex justify-between text-stone-700">
                    <span>Provider Timeout</span>
                    <span className="font-mono">6</span>
                  </div>
                </div>
              </section>
            </div>
            
            <div className="p-4 border-t border-stone-200 bg-stone-50 flex justify-end gap-3">
              <button className="px-4 py-2 text-stone-600 bg-white border border-stone-200 hover:bg-stone-100 font-medium rounded-lg text-sm transition-colors">
                Duplicate as Template
              </button>
            </div>
          </div>
        </>
      )}

      {/* Create Notification Drawer (Standard) */}
      {showCreateModal && (
        <>
          <div className="fixed inset-0 bg-black/30 z-50 transition-opacity" onClick={() => setShowCreateModal(false)} />
          <div className="fixed inset-y-0 right-0 w-full md:w-[700px] bg-white z-50 shadow-2xl flex flex-col transform transition-transform duration-300">
            <div className="px-6 py-4 border-b border-stone-200 flex justify-between items-center bg-stone-50">
              <div>
                <h2 className="text-2xl font-serif text-stone-800">Create Notification</h2>
                <p className="text-sm text-stone-500">Send standard transactional or campaign messages.</p>
              </div>
              <button onClick={() => setShowCreateModal(false)} className="text-stone-400 hover:text-stone-600 text-2xl font-light">&times;</button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              {/* Settings */}
              <section className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <label className="block font-medium text-stone-700 mb-1">Notification Type</label>
                    <select className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20 bg-white">
                      <option>Trip Update</option>
                      <option>Weather</option>
                      <option>Festival</option>
                      <option>Marketing Campaign</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-medium text-stone-700 mb-1">Priority</label>
                    <select className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20 bg-white">
                      <option>🟡 Normal</option>
                      <option>🟢 Low</option>
                      <option>🟠 High (Disruptions)</option>
                    </select>
                  </div>
                </div>
              </section>

              {/* Message */}
              <section className="space-y-4">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider border-b border-stone-200 pb-2">Content</h3>
                <div className="space-y-4 text-sm">
                  <div>
                    <label className="block font-medium text-stone-700 mb-1">Title</label>
                    <input type="text" className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20" placeholder="e.g. Monsoon Safety Advisory" />
                  </div>
                  <div>
                    <label className="block font-medium text-stone-700 mb-1">Message</label>
                    <textarea rows={4} className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20" placeholder="Enter message body... Use variables like {{traveler_name}}"></textarea>
                  </div>
                  
                  {/* AI Assistant Box */}
                  <div className="bg-purple-50/50 p-4 rounded-lg border border-purple-200/50">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-lg">🤖</span>
                      <h4 className="text-sm font-bold text-purple-900">AI Communication Assistant</h4>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-3 py-1.5 bg-white border border-purple-100 rounded text-xs text-purple-700 hover:bg-purple-50">Improve Clarity</button>
                      <button className="px-3 py-1.5 bg-white border border-purple-100 rounded text-xs text-purple-700 hover:bg-purple-50">Shorten Message</button>
                      <button className="px-3 py-1.5 bg-white border border-purple-100 rounded text-xs text-purple-700 hover:bg-purple-50">Translate to Hindi</button>
                    </div>
                  </div>
                </div>
              </section>

              {/* Audience & Channels */}
              <section className="space-y-4">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider border-b border-stone-200 pb-2">Audience & Targeting</h3>
                <div className="space-y-4 text-sm">
                  <div>
                    <label className="block font-medium text-stone-700 mb-1">Select Audience Group</label>
                    <select className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20 bg-white">
                      <option>Users with Upcoming Trips</option>
                      <option>All Travelers</option>
                      <option>Users Near Destination (Radius)</option>
                      <option>Hosts</option>
                    </select>
                  </div>
                  <div className="bg-stone-50 p-4 rounded-lg border border-stone-200">
                    <div className="font-medium text-stone-800 mb-2">Delivery Channels</div>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2"><input type="checkbox" defaultChecked className="rounded text-green-600" /> Push Notification</label>
                      <label className="flex items-center gap-2"><input type="checkbox" defaultChecked className="rounded text-green-600" /> In-App Alert</label>
                      <label className="flex items-center gap-2"><input type="checkbox" className="rounded text-green-600" /> Email</label>
                    </div>
                    <p className="text-xs text-stone-500 mt-2">Respects user marketing opt-out preferences.</p>
                  </div>
                </div>
              </section>
            </div>
            
            <div className="p-4 border-t border-stone-200 bg-white flex justify-end gap-3">
              <button onClick={() => setShowCreateModal(false)} className="px-4 py-2 border border-stone-200 hover:bg-stone-50 text-stone-700 font-medium rounded-lg text-sm transition-colors">
                Cancel
              </button>
              <button className="px-6 py-2 bg-stone-800 hover:bg-stone-900 text-white font-medium rounded-lg text-sm transition-colors shadow-sm">
                Preview & Schedule
              </button>
            </div>
          </div>
        </>
      )}

      {/* Emergency Broadcast Modal */}
      {showEmergencyModal && (
        <div className="fixed inset-0 bg-black/60 z-[60] flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full my-8">
            <div className="bg-red-600 rounded-t-xl p-6 text-white">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-3xl">🚨</span>
                <h2 className="text-2xl font-serif">Emergency Broadcast</h2>
              </div>
              <p className="text-red-100 text-sm">
                Warning: Emergency notifications override marketing opt-outs and reach large audiences. Only use verified emergency information.
              </p>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <label className="block font-medium text-stone-700 mb-1">Emergency Type</label>
                  <select className="w-full px-3 py-2 rounded-lg border border-red-300 focus:outline-none focus:ring-2 focus:ring-red-600/20 bg-white">
                    <option>Severe Weather / Flooding</option>
                    <option>Road Closure / Infrastructure</option>
                    <option>Civil Disturbance</option>
                    <option>Platform Safety</option>
                  </select>
                </div>
                <div>
                  <label className="block font-medium text-stone-700 mb-1">Official Source (Required)</label>
                  <input type="text" className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-red-600/20" placeholder="e.g. IMD Ranchi" />
                </div>
              </div>
              
              <div className="text-sm">
                <label className="block font-medium text-stone-700 mb-1">Affected Region / Audience</label>
                <select className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-red-600/20 bg-white mb-2">
                  <option>Travelers currently in Latehar District</option>
                  <option>All Active Users Statewide</option>
                  <option>Custom Polygon on Map</option>
                </select>
              </div>

              <div className="text-sm">
                <label className="block font-medium text-stone-700 mb-1">Broadcast Message</label>
                <textarea rows={3} className="w-full px-3 py-2 rounded-lg border border-red-300 bg-red-50/30 focus:outline-none focus:ring-2 focus:ring-red-600/20 font-medium" placeholder="Enter critical safety instructions..."></textarea>
                
                <div className="bg-orange-50/50 p-3 rounded mt-2 text-xs border border-orange-100 flex gap-2">
                  <span className="text-orange-500">🛡️</span>
                  <span className="text-stone-700"><strong>AI Safety Check:</strong> Message must include validity timeframe. Please add "Valid until [Time]".</span>
                </div>
              </div>
              
              <div className="bg-stone-50 p-4 rounded-lg border border-stone-200 text-sm">
                <h4 className="font-bold text-stone-800 mb-2">Live Preview (Mobile Push)</h4>
                <div className="bg-white p-3 rounded border border-stone-200 shadow-sm">
                  <div className="flex gap-2 items-center mb-1">
                    <span className="bg-red-600 text-white text-[10px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">Safety Alert</span>
                  </div>
                  <div className="font-bold text-stone-900 text-sm">⚠️ [Title]</div>
                  <div className="text-stone-600 text-xs mt-1">[Message body preview...]</div>
                </div>
              </div>
            </div>
            
            <div className="p-4 border-t border-stone-200 bg-stone-50 flex justify-end gap-3 rounded-b-xl">
              <button onClick={() => setShowEmergencyModal(false)} className="px-4 py-2 text-stone-600 font-medium rounded-lg text-sm hover:bg-stone-200">
                Cancel
              </button>
              <button onClick={() => setShowEmergencyModal(false)} className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg text-sm transition-colors shadow-sm">
                Review Before Sending
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}
