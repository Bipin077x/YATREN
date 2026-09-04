import { useState } from 'react'

export interface AdminSettingsPageProps {
  onNavigate: (href: string) => void
}

type SettingsTab = 'general' | 'integrations' | 'security' | 'api' | 'ai' | 'health' | 'danger'

export function AdminSettingsPage({ onNavigate }: AdminSettingsPageProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<SettingsTab>('general')
  const [maintenanceMode, setMaintenanceMode] = useState(false)
  const [showUnsavedChanges, setShowUnsavedChanges] = useState(true) // Mock unsaved changes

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

  const SETTINGS_NAV = [
    { id: 'general', label: 'General' },
    { id: 'integrations', label: 'Integrations' },
    { id: 'security', label: 'Security' },
    { id: 'api', label: 'API Keys' },
    { id: 'ai', label: 'AI Configuration' },
    { id: 'health', label: 'System Health' },
    { id: 'danger', label: 'Danger Zone', danger: true },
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

      {/* Main Sidebar */}
      <aside className={`fixed md:sticky top-0 left-0 h-screen w-64 bg-green-950 text-stone-300 flex flex-col z-50 transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'} overflow-y-auto shrink-0`}>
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
                  <button key={tab.id} onClick={() => { onNavigate(tab.route); setSidebarOpen(false) }} className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors hover:bg-green-900/30 hover:text-white`}>
                    <span className="text-lg">{tab.icon}</span> {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-bold text-green-700/50 uppercase tracking-wider mb-3 px-3">OPERATIONS</div>
              <div className="space-y-1">
                {OP_TABS.map(tab => (
                  <button key={tab.id} onClick={() => { onNavigate(tab.route); setSidebarOpen(false) }} className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors hover:bg-green-900/30 hover:text-white`}>
                    <span className="text-lg">{tab.icon}</span> {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-bold text-green-700/50 uppercase tracking-wider mb-3 px-3">ANALYTICS</div>
              <div className="space-y-1">
                {ANALYTICS_TABS.map(tab => (
                  <button key={tab.id} onClick={() => { onNavigate(tab.route); setSidebarOpen(false) }} className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors hover:bg-green-900/30 hover:text-white`}>
                    <span className="text-lg">{tab.icon}</span> {tab.label}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <div className="text-xs font-bold text-green-700/50 uppercase tracking-wider mb-3 px-3">SYSTEM</div>
              <div className="space-y-1">
                {SYS_TABS.map(tab => (
                  <button key={tab.id} onClick={() => { onNavigate(tab.route); setSidebarOpen(false) }} className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${tab.id === 'settings' ? 'bg-green-900/50 text-white font-medium' : 'hover:bg-green-900/30 hover:text-white'}`}>
                    <span className="text-lg">{tab.icon}</span> {tab.label}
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
        <header className="bg-white border-b border-stone-200 p-4 md:p-6 sticky top-0 z-10 flex-shrink-0">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <button className="md:hidden p-2 -ml-2 text-stone-600 hover:bg-stone-100 rounded-lg" onClick={() => setSidebarOpen(true)}>
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
              </button>
              <div>
                <h1 className="text-2xl font-serif text-green-950">System Settings</h1>
                <p className="text-stone-500 text-sm mt-1">Configure platform behavior, integrations, security, and operational controls.</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 border border-stone-200 hover:bg-stone-50 text-stone-700 font-medium rounded-lg text-sm transition-colors shadow-sm">
                View Audit Log
              </button>
              <button className="px-4 py-2 border border-stone-200 hover:bg-stone-50 text-stone-700 font-medium rounded-lg text-sm transition-colors shadow-sm">
                Reset
              </button>
              <button className="px-4 py-2 bg-green-700 hover:bg-green-800 text-white font-medium rounded-lg text-sm transition-colors shadow-sm relative">
                Save Changes
                {showUnsavedChanges && <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></span>}
              </button>
            </div>
          </div>
        </header>

        {/* Content Area with Inner Layout */}
        <div className="flex-1 flex overflow-hidden">
          
          {/* Inner Settings Sidebar */}
          <div className="w-64 bg-white border-r border-stone-200 overflow-y-auto hidden lg:block shrink-0">
            <div className="p-4">
              <div className="relative mb-6">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400">🔍</span>
                <input type="text" placeholder="Search settings..." className="w-full pl-9 pr-3 py-2 rounded-lg bg-stone-100 border-transparent focus:bg-white focus:border-green-500 focus:ring-2 focus:ring-green-500/20 text-sm transition-all" />
              </div>
              <div className="space-y-1">
                {SETTINGS_NAV.map(nav => (
                  <button
                    key={nav.id}
                    onClick={() => setActiveTab(nav.id as SettingsTab)}
                    className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      activeTab === nav.id 
                        ? (nav.danger ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700')
                        : (nav.danger ? 'text-red-600 hover:bg-red-50/50' : 'text-stone-600 hover:bg-stone-50 hover:text-stone-900')
                    }`}
                  >
                    {nav.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Configuration Panel */}
          <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-stone-50">
            <div className="max-w-4xl mx-auto space-y-8">

              {activeTab === 'general' && (
                <>
                  <section className="bg-white rounded-xl border border-stone-200 shadow-sm p-6">
                    <h2 className="text-lg font-serif text-stone-900 mb-6 border-b border-stone-100 pb-2">General</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-stone-700 mb-1">Platform Name</label>
                        <input type="text" defaultValue="YATREN" className="w-full px-3 py-2 border border-stone-300 rounded-lg shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-stone-700 mb-1">Default Language</label>
                        <select className="w-full px-3 py-2 border border-stone-300 rounded-lg shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm">
                          <option>English</option>
                          <option>Hindi</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-stone-700 mb-1">Default Currency</label>
                        <select className="w-full px-3 py-2 border border-stone-300 rounded-lg shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm">
                          <option>INR ₹</option>
                          <option>USD $</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-stone-700 mb-1">Default Time Zone</label>
                        <select className="w-full px-3 py-2 border border-stone-300 rounded-lg shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm">
                          <option>Asia/Kolkata</option>
                        </select>
                      </div>
                    </div>
                  </section>

                  <section className="bg-white rounded-xl border border-stone-200 shadow-sm p-6">
                    <h2 className="text-lg font-serif text-stone-900 mb-6 border-b border-stone-100 pb-2">Maintenance Mode</h2>
                    <div className="flex items-center justify-between p-4 bg-stone-50 rounded-lg border border-stone-200 mb-4">
                      <div>
                        <div className="font-medium text-stone-900 flex items-center gap-2">
                          Status: {maintenanceMode ? <span className="text-red-600 flex items-center gap-1">🔴 Maintenance Mode</span> : <span className="text-green-600 flex items-center gap-1">🟢 Operational</span>}
                        </div>
                        <p className="text-sm text-stone-500 mt-1">When enabled, only administrators can access the platform.</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" checked={maintenanceMode} onChange={() => setMaintenanceMode(!maintenanceMode)} />
                        <div className="w-11 h-6 bg-stone-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600"></div>
                      </label>
                    </div>
                  </section>
                </>
              )}

              {activeTab === 'integrations' && (
                <section className="space-y-6">
                  <h2 className="text-lg font-serif text-stone-900 border-b border-stone-200 pb-2">Integrations</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Integration Cards */}
                    {[
                      { name: 'Weather API', status: 'Connected', lastSync: 'Live', provider: 'OpenWeather' },
                      { name: 'GIS Provider', status: 'Connected', lastSync: 'Live', provider: 'Mapbox' },
                      { name: 'Payment Gateway', status: 'Connected', lastSync: 'Live', provider: 'Razorpay' },
                      { name: 'SMS Gateway', status: 'Connected', lastSync: 'Live', provider: 'Twilio' },
                      { name: 'AI Service', status: 'Connected', lastSync: 'Live', provider: 'Gemini Pro' },
                      { name: 'Email Provider', status: 'Degraded', lastSync: '10 mins ago', provider: 'SendGrid' },
                    ].map(integration => (
                      <div key={integration.name} className="bg-white rounded-xl border border-stone-200 shadow-sm p-5">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="font-bold text-stone-900">{integration.name}</h3>
                            <p className="text-xs text-stone-500 mt-0.5">Provider: {integration.provider}</p>
                          </div>
                          <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                            integration.status === 'Connected' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-yellow-50 text-yellow-700 border-yellow-200'
                          }`}>
                            {integration.status === 'Connected' ? '🟢 Connected' : '🟡 Degraded'}
                          </span>
                        </div>
                        <div className="flex justify-between items-center text-xs text-stone-500 pt-3 border-t border-stone-100 mt-auto">
                          <span>Last Sync: {integration.lastSync}</span>
                          <button className="text-green-700 font-medium hover:text-green-800">Configure</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {activeTab === 'ai' && (
                <>
                  <section className="bg-white rounded-xl border border-stone-200 shadow-sm p-6">
                    <h2 className="text-lg font-serif text-stone-900 mb-6 border-b border-stone-100 pb-2">🤖 AI Configuration</h2>
                    
                    <div className="bg-stone-900 text-stone-300 rounded-xl border border-stone-800 shadow-sm p-5 mb-6">
                      <h3 className="text-white font-medium mb-3">AI Safety Controls (Guardrails)</h3>
                      <div className="space-y-3 text-sm">
                        <label className="flex items-center justify-between opacity-80 cursor-not-allowed">
                          <span>Human approval for sensitive actions</span>
                          <input type="checkbox" checked disabled className="rounded text-green-600 bg-stone-700 border-stone-600" />
                        </label>
                        <label className="flex items-center justify-between opacity-80 cursor-not-allowed">
                          <span>Evidence requirement for insights</span>
                          <input type="checkbox" checked disabled className="rounded text-green-600 bg-stone-700 border-stone-600" />
                        </label>
                        <label className="flex items-center justify-between opacity-80 cursor-not-allowed">
                          <span>Strict confidence display</span>
                          <input type="checkbox" checked disabled className="rounded text-green-600 bg-stone-700 border-stone-600" />
                        </label>
                        <div className="pt-3 border-t border-stone-700 mt-3 text-xs text-stone-400">
                          These core safety controls are locked at the platform level and cannot be disabled.
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="font-bold text-stone-800 text-sm uppercase tracking-wider">Feature Controls</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                          'AI Trip Planner',
                          'Demand Forecasting',
                          'Anomaly Detection',
                          'Review Analysis',
                          'Emergency Decision Support',
                        ].map(feature => (
                          <div key={feature} className="flex justify-between items-center p-3 border border-stone-200 rounded bg-stone-50">
                            <span className="text-sm font-medium text-stone-700">{feature}</span>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input type="checkbox" className="sr-only peer" defaultChecked />
                              <div className="w-9 h-5 bg-stone-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-green-600"></div>
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>
                </>
              )}

              {activeTab === 'health' && (
                <section className="bg-white rounded-xl border border-stone-200 shadow-sm p-6">
                  <h2 className="text-lg font-serif text-stone-900 mb-6 border-b border-stone-100 pb-2">System Health</h2>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <div className="p-4 border border-stone-200 rounded-lg bg-stone-50">
                      <div className="text-xs text-stone-500 uppercase tracking-wider mb-1">CPU Usage</div>
                      <div className="text-xl font-mono text-stone-900">24%</div>
                    </div>
                    <div className="p-4 border border-stone-200 rounded-lg bg-stone-50">
                      <div className="text-xs text-stone-500 uppercase tracking-wider mb-1">Memory</div>
                      <div className="text-xl font-mono text-stone-900">4.2 GB</div>
                    </div>
                    <div className="p-4 border border-stone-200 rounded-lg bg-stone-50">
                      <div className="text-xs text-stone-500 uppercase tracking-wider mb-1">API Latency</div>
                      <div className="text-xl font-mono text-stone-900">142ms</div>
                    </div>
                    <div className="p-4 border border-stone-200 rounded-lg bg-stone-50">
                      <div className="text-xs text-stone-500 uppercase tracking-wider mb-1">Error Rate</div>
                      <div className="text-xl font-mono text-green-600">0.01%</div>
                    </div>
                  </div>

                  <h3 className="font-bold text-stone-800 text-sm uppercase tracking-wider mb-4">Core Services</h3>
                  <div className="space-y-3">
                    {[
                      { name: 'Frontend / Edge', status: 'Operational' },
                      { name: 'Core Backend API', status: 'Operational' },
                      { name: 'PostgreSQL Database', status: 'Operational' },
                      { name: 'Redis Cache', status: 'Operational' },
                      { name: 'Background Workers', status: 'Operational' },
                    ].map(service => (
                      <div key={service.name} className="flex justify-between items-center p-3 border border-stone-100 rounded-lg bg-stone-50/50">
                        <span className="text-sm font-medium text-stone-800">{service.name}</span>
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border bg-green-50 text-green-700 border-green-200">🟢 {service.status}</span>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {activeTab === 'api' && (
                <section className="bg-white rounded-xl border border-stone-200 shadow-sm p-6">
                  <div className="flex justify-between items-center mb-6 border-b border-stone-100 pb-2">
                    <h2 className="text-lg font-serif text-stone-900">API Keys</h2>
                    <button className="text-sm font-medium text-white bg-green-700 px-3 py-1.5 rounded hover:bg-green-800">Generate Key</button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm whitespace-nowrap">
                      <thead className="bg-stone-50 text-stone-500 font-medium">
                        <tr>
                          <th className="px-4 py-3 rounded-tl-lg">Key Name</th>
                          <th className="px-4 py-3">Service</th>
                          <th className="px-4 py-3">Created</th>
                          <th className="px-4 py-3">Status</th>
                          <th className="px-4 py-3 rounded-tr-lg text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100">
                        <tr>
                          <td className="px-4 py-3 font-mono text-stone-800">prod_mobile_app_...</td>
                          <td className="px-4 py-3">Mobile API</td>
                          <td className="px-4 py-3 text-stone-500">10 Aug 2026</td>
                          <td className="px-4 py-3"><span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded">Active</span></td>
                          <td className="px-4 py-3 text-right">
                            <button className="text-red-600 hover:text-red-800 font-medium text-xs">Revoke</button>
                          </td>
                        </tr>
                        <tr>
                          <td className="px-4 py-3 font-mono text-stone-800">sync_partner_gateway_...</td>
                          <td className="px-4 py-3">External Sync</td>
                          <td className="px-4 py-3 text-stone-500">01 Jan 2026</td>
                          <td className="px-4 py-3"><span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded">Active</span></td>
                          <td className="px-4 py-3 text-right">
                            <button className="text-red-600 hover:text-red-800 font-medium text-xs">Revoke</button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="mt-4 text-xs text-stone-500 bg-stone-50 p-3 rounded border border-stone-200">
                    <strong>Security Note:</strong> Full secret keys are never displayed after creation. If a key is compromised, revoke it immediately and generate a new one.
                  </div>
                </section>
              )}

              {activeTab === 'security' && (
                <section className="bg-white rounded-xl border border-stone-200 shadow-sm p-6">
                  <h2 className="text-lg font-serif text-stone-900 mb-6 border-b border-stone-100 pb-2">Security Settings</h2>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-bold text-stone-800 text-sm uppercase tracking-wider mb-3">Admin Security</h3>
                      <div className="space-y-3">
                        <label className="flex items-center justify-between p-3 border border-stone-200 rounded bg-stone-50">
                          <div>
                            <span className="text-sm font-medium text-stone-800 block">Require MFA for Administrators</span>
                            <span className="text-xs text-stone-500">Enforce multi-factor authentication for all users with elevated privileges.</span>
                          </div>
                          <input type="checkbox" defaultChecked className="rounded text-green-600 w-4 h-4" />
                        </label>
                        <label className="flex items-center justify-between p-3 border border-stone-200 rounded bg-stone-50">
                          <div>
                            <span className="text-sm font-medium text-stone-800 block">Require Re-authentication for Sensitive Actions</span>
                            <span className="text-xs text-stone-500">Require password/MFA prompt before changing system settings or suspending users.</span>
                          </div>
                          <input type="checkbox" defaultChecked className="rounded text-green-600 w-4 h-4" />
                        </label>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="font-bold text-stone-800 text-sm uppercase tracking-wider mb-3">Session Configuration</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-stone-700 mb-1">Admin Session Idle Timeout</label>
                          <select className="w-full px-3 py-2 border border-stone-300 rounded-lg shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm">
                            <option>15 Minutes</option>
                            <option selected>30 Minutes</option>
                            <option>1 Hour</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-stone-700 mb-1">Maximum Login Attempts</label>
                          <select className="w-full px-3 py-2 border border-stone-300 rounded-lg shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm">
                            <option>3</option>
                            <option selected>5</option>
                            <option>10</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {activeTab === 'danger' && (
                <section className="bg-red-50 rounded-xl border border-red-200 shadow-sm p-6">
                  <h2 className="text-lg font-serif text-red-900 mb-2">⚠️ Danger Zone</h2>
                  <p className="text-sm text-red-700 mb-6">Actions in this area have severe platform-wide consequences. Require elevated authorization.</p>
                  
                  <div className="space-y-4">
                    <div className="flex flex-col md:flex-row justify-between md:items-center p-4 border border-red-200 bg-white rounded-lg gap-4">
                      <div>
                        <strong className="text-sm text-stone-900 block mb-1">Disable Platform Registration</strong>
                        <span className="text-xs text-stone-500">Prevent new users from signing up across all apps and web interfaces.</span>
                      </div>
                      <button className="px-4 py-2 bg-red-100 hover:bg-red-200 text-red-800 font-medium rounded-lg text-sm transition-colors whitespace-nowrap">Disable Registration</button>
                    </div>

                    <div className="flex flex-col md:flex-row justify-between md:items-center p-4 border border-red-200 bg-white rounded-lg gap-4">
                      <div>
                        <strong className="text-sm text-stone-900 block mb-1">Rotate Critical Platform Credentials</strong>
                        <span className="text-xs text-stone-500">Forces rotation of internal JWT secrets and database connection strings. This will log out everyone.</span>
                      </div>
                      <button className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg text-sm transition-colors whitespace-nowrap shadow-sm">Rotate Credentials</button>
                    </div>
                  </div>
                </section>
              )}

            </div>
          </div>
        </div>
      </main>

    </div>
  )
}
