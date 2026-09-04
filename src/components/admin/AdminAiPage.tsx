import { useState } from 'react'

export interface AdminAiPageProps {
  onNavigate: (href: string) => void
}

type AiTab = 'overview' | 'insights' | 'forecasts' | 'anomalies' | 'recommendations' | 'models' | 'evaluations' | 'audit'

export function AdminAiPage({ onNavigate }: AdminAiPageProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<AiTab>('overview')
  const [selectedInsight, setSelectedInsight] = useState<string | null>(null)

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
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                      tab.id === 'ai'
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
        <header className="bg-white border-b border-stone-200 p-4 md:p-6 sticky top-0 z-10 flex-shrink-0">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <button 
                className="md:hidden p-2 -ml-2 mt-1 text-stone-600 hover:bg-stone-100 rounded-lg"
                onClick={() => setSidebarOpen(true)}
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <div>
                <h1 className="text-2xl font-serif text-green-950">AI Intelligence Center</h1>
                <p className="text-stone-500 text-sm mt-1 max-w-lg">AI-powered insights, forecasts, anomaly detection, and decision support for Jharkhand tourism.</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 rounded-lg border border-green-200 text-sm">
                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                <span className="font-medium text-green-800">Operational</span>
              </div>
              <button className="px-4 py-2 border border-stone-200 hover:bg-stone-50 text-stone-700 font-medium rounded-lg text-sm transition-colors shadow-sm">
                Refresh
              </button>
              <button className="px-4 py-2 border border-stone-200 hover:bg-stone-50 text-stone-700 font-medium rounded-lg text-sm transition-colors shadow-sm flex items-center gap-2">
                ⚙️ AI Settings
              </button>
            </div>
          </div>

          {/* Nav Tabs */}
          <div className="mt-6 -mb-6 overflow-x-auto hide-scrollbar">
            <div className="flex gap-6 border-b border-stone-200 min-w-max px-2">
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'insights', label: 'Insights' },
                { id: 'forecasts', label: 'Forecasts' },
                { id: 'anomalies', label: 'Anomalies' },
                { id: 'recommendations', label: 'Recommendations' },
                { id: 'models', label: 'Models' },
                { id: 'evaluations', label: 'AI Evaluations' },
                { id: 'audit', label: 'Audit Logs' },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as AiTab)}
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
        <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-stone-100">
          <div className="max-w-7xl mx-auto space-y-6">
            
            {/* KPIs */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
                <div className="text-stone-500 text-[10px] font-bold uppercase tracking-wider mb-2">🤖 Active Models</div>
                <div className="text-2xl font-serif text-stone-900">12</div>
              </div>
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
                <div className="text-stone-500 text-[10px] font-bold uppercase tracking-wider mb-2">💡 Insights Generated</div>
                <div className="text-2xl font-serif text-stone-900">1,842</div>
              </div>
              <div className="bg-orange-50/50 p-4 rounded-xl border border-orange-200 shadow-sm">
                <div className="text-orange-700 text-[10px] font-bold uppercase tracking-wider mb-2">⚠️ Active Anomalies</div>
                <div className="text-2xl font-serif text-orange-900">18</div>
              </div>
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
                <div className="text-stone-500 text-[10px] font-bold uppercase tracking-wider mb-2">📈 Forecasts</div>
                <div className="text-2xl font-serif text-stone-900">42</div>
              </div>
              <div className="bg-yellow-50/50 p-4 rounded-xl border border-yellow-200 shadow-sm">
                <div className="text-yellow-700 text-[10px] font-bold uppercase tracking-wider mb-2">🟡 Awaiting Review</div>
                <div className="text-2xl font-serif text-yellow-900">24</div>
              </div>
              <div className="bg-green-50/50 p-4 rounded-xl border border-green-200 shadow-sm">
                <div className="text-green-700 text-[10px] font-bold uppercase tracking-wider mb-2">✓ Human Approved</div>
                <div className="text-2xl font-serif text-green-900">1,284</div>
              </div>
            </div>

            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Left Col */}
                <div className="lg:col-span-2 space-y-6">
                  
                  {/* Intelligence Overview Cards */}
                  <div className="bg-stone-900 rounded-xl border border-stone-800 shadow-sm overflow-hidden p-6 text-white">
                    <h2 className="text-lg font-serif mb-4 flex items-center gap-2">
                      <span className="text-purple-400">🤖</span> Intelligence Overview
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                      <div className="p-3 bg-stone-800/50 rounded border border-stone-700">
                        <div className="text-[10px] text-stone-400 uppercase font-bold tracking-wider mb-1">Tourism Demand</div>
                        <div className="text-lg text-green-400 font-medium">↑ 18%</div>
                        <div className="text-[9px] text-stone-500 mt-1">AI Estimate</div>
                      </div>
                      <div className="p-3 bg-stone-800/50 rounded border border-stone-700">
                        <div className="text-[10px] text-stone-400 uppercase font-bold tracking-wider mb-1">Dest. Demand</div>
                        <div className="text-lg text-green-400 font-medium">↑ 12%</div>
                        <div className="text-[9px] text-stone-500 mt-1">AI Estimate</div>
                      </div>
                      <div className="p-3 bg-stone-800/50 rounded border border-stone-700">
                        <div className="text-[10px] text-stone-400 uppercase font-bold tracking-wider mb-1">Marketplace</div>
                        <div className="text-lg text-green-400 font-medium">↑ 9%</div>
                        <div className="text-[9px] text-stone-500 mt-1">AI Estimate</div>
                      </div>
                      <div className="p-3 bg-stone-800/50 rounded border border-orange-900/50">
                        <div className="text-[10px] text-stone-400 uppercase font-bold tracking-wider mb-1">Eco Pressure</div>
                        <div className="text-lg text-orange-400 font-medium">Medium</div>
                        <div className="text-[9px] text-stone-500 mt-1">AI Estimate</div>
                      </div>
                      <div className="p-3 bg-stone-800/50 rounded border border-stone-700">
                        <div className="text-[10px] text-stone-400 uppercase font-bold tracking-wider mb-1">Booking Risk</div>
                        <div className="text-lg text-stone-200 font-medium">Low</div>
                        <div className="text-[9px] text-stone-500 mt-1">AI Estimate</div>
                      </div>
                    </div>
                  </div>

                  {/* Priority Insights */}
                  <div>
                    <h2 className="text-lg font-serif text-stone-900 mb-3 flex items-center gap-2">
                      <span>🔎</span> Priority Insights
                    </h2>
                    <div className="space-y-3">
                      {/* Insight Card 1 */}
                      <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-5 flex flex-col md:flex-row md:items-start justify-between gap-4">
                        <div className="space-y-3 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-green-700 bg-green-50 px-2 py-0.5 rounded border border-green-200">📈 Tourism Demand Increase</span>
                            <span className="text-[10px] text-stone-500 font-mono">Last 30 Days</span>
                          </div>
                          <h3 className="font-bold text-stone-900">Nature tourism searches increased 24% over the last 30 days.</h3>
                          <div className="bg-stone-50 p-3 rounded border border-stone-100 flex flex-wrap gap-4 text-xs text-stone-600">
                            <div><strong className="text-stone-800 block mb-1">Evidence</strong> <span>Searches +24%</span> <span className="mx-1">•</span> <span>Saves +18%</span> <span className="mx-1">•</span> <span>Trip Plans +16%</span></div>
                            <div className="border-l border-stone-200 pl-4"><strong className="text-stone-800 block mb-1">Confidence</strong> <span className="text-green-700 font-medium">89%</span></div>
                            <div className="border-l border-stone-200 pl-4"><strong className="text-stone-800 block mb-1">Sources</strong> <span>Analytics, Search</span></div>
                          </div>
                          <div className="text-sm">
                            <strong className="text-stone-800">Recommendation:</strong> Review visitor-capacity monitoring for high-demand nature destinations.
                          </div>
                        </div>
                        <div className="flex md:flex-col gap-2 shrink-0">
                          <button onClick={() => setSelectedInsight('INS-01')} className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium rounded-lg text-sm transition-colors w-full text-center">
                            Review
                          </button>
                        </div>
                      </div>
                      
                      {/* Insight Card 2 - Anomaly */}
                      <div className="bg-white rounded-xl border border-orange-200 shadow-sm p-5 flex flex-col md:flex-row md:items-start justify-between gap-4 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-1 h-full bg-orange-500"></div>
                        <div className="space-y-3 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-orange-700 bg-orange-50 px-2 py-0.5 rounded border border-orange-200">⚠️ Booking Spike Anomaly</span>
                            <span className="text-[10px] text-stone-500 font-mono">Last 24 Hours</span>
                            <span className="text-[10px] font-bold text-orange-700">🟠 High Severity</span>
                          </div>
                          <h3 className="font-bold text-stone-900">Bookings for Patratu Valley are 42% above expected range.</h3>
                          <div className="bg-orange-50/50 p-3 rounded border border-orange-100 flex flex-wrap gap-4 text-xs text-stone-700">
                            <div><strong className="text-orange-900 block mb-1">Observed</strong> <span>142 Bookings</span></div>
                            <div className="border-l border-orange-200 pl-4"><strong className="text-orange-900 block mb-1">Expected</strong> <span>~100 Bookings</span></div>
                            <div className="border-l border-orange-200 pl-4"><strong className="text-orange-900 block mb-1">Confidence</strong> <span className="font-medium">94%</span></div>
                            <div className="border-l border-orange-200 pl-4"><strong className="text-orange-900 block mb-1">Possible Cause</strong> <span>Local social media trend (Hypothesis)</span></div>
                          </div>
                        </div>
                        <div className="flex md:flex-col gap-2 shrink-0">
                          <button className="px-4 py-2 bg-orange-100 hover:bg-orange-200 text-orange-800 font-medium rounded-lg text-sm transition-colors w-full text-center">
                            Investigate
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Tourism Forecast Chart */}
                  <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-5">
                    <div className="flex justify-between items-center mb-6">
                      <div>
                        <h2 className="text-lg font-serif text-stone-900">📈 Tourism Demand Forecast</h2>
                        <p className="text-sm text-stone-500">Historical performance vs 90-day predictive modeling.</p>
                      </div>
                      <select className="px-3 py-1.5 border border-stone-200 rounded text-sm bg-white">
                        <option>30 Days</option>
                        <option>90 Days</option>
                        <option>6 Months</option>
                      </select>
                    </div>
                    
                    {/* Forecast Chart Mockup */}
                    <div className="h-64 mt-4 border-b border-l border-stone-200 pb-2 pl-2 relative">
                      {/* Grid lines */}
                      <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-2 pl-2">
                        {[0, 1, 2, 3].map(i => <div key={i} className="w-full border-t border-stone-100 h-0"></div>)}
                      </div>
                      
                      {/* Historical Line */}
                      <svg className="absolute inset-0 w-full h-full pb-2 pl-2 overflow-visible">
                        {/* Historical */}
                        <path d="M 0 80 Q 50 120 100 100 T 200 60 T 300 110 T 400 90" fill="none" stroke="#15803d" strokeWidth="3" />
                        
                        {/* Forecast Divider */}
                        <line x1="400" y1="0" x2="400" y2="250" stroke="#d6d3d1" strokeDasharray="4,4" />
                        <rect x="400" y="0" width="250" height="256" fill="#f3e8ff" opacity="0.4" />
                        <text x="410" y="20" fontSize="10" fill="#9333ea" fontWeight="bold" letterSpacing="0.05em">FORECAST</text>

                        {/* Forecast Line with Confidence Interval */}
                        <path d="M 400 90 Q 450 70 500 50 T 600 40 T 650 30" fill="none" stroke="#9333ea" strokeWidth="3" strokeDasharray="5,5" />
                        <path d="M 400 90 Q 450 50 500 20 T 600 10 T 650 5 L 650 55 T 600 70 T 500 80 Q 450 100 400 90 Z" fill="#9333ea" opacity="0.1" />
                      </svg>
                    </div>
                    
                    <div className="flex justify-between items-center text-xs text-stone-500 mt-2">
                      <div className="flex gap-4">
                        <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-green-700 inline-block"></span> Historical</span>
                        <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-purple-600 inline-block"></span> Forecast</span>
                        <span className="flex items-center gap-1"><span className="w-3 h-3 bg-purple-100 inline-block border border-purple-200"></span> Confidence Interval (±6%)</span>
                      </div>
                      <div className="font-mono">
                        Forecast Value: <strong className="text-stone-900 font-sans">+18% ± 6%</strong> (High Conf.)
                      </div>
                    </div>
                  </div>
                  
                </div>

                {/* Right Col */}
                <div className="space-y-6 flex flex-col">
                  
                  {/* AI Guardrails Box */}
                  <div className="bg-stone-900 text-stone-300 rounded-xl border border-stone-800 shadow-sm p-5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                      <span className="text-8xl">🛡️</span>
                    </div>
                    <h2 className="text-lg font-serif text-white mb-4 relative z-10">🛡️ AI Guardrails</h2>
                    <div className="space-y-2 text-sm relative z-10 mb-6">
                      <div className="flex items-center gap-2"><span className="text-green-500">✓</span> Human approval required</div>
                      <div className="flex items-center gap-2"><span className="text-green-500">✓</span> Evidence required</div>
                      <div className="flex items-center gap-2"><span className="text-green-500">✓</span> Confidence displayed</div>
                      <div className="flex items-center gap-2"><span className="text-green-500">✓</span> Audit logging enabled</div>
                    </div>
                    <div className="bg-stone-950 p-3 rounded border border-stone-800 relative z-10">
                      <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">AI Cannot Automatically:</div>
                      <ul className="text-xs space-y-1 text-stone-400 list-disc pl-4">
                        <li>Suspend users or remove reviews</li>
                        <li>Dispatch emergency responders</li>
                        <li>Process refunds or alter bookings</li>
                        <li>Change Eco Scores or prices</li>
                      </ul>
                    </div>
                  </div>

                  {/* Active Models */}
                  <div className="bg-white rounded-xl border border-stone-200 shadow-sm flex flex-col">
                    <div className="p-4 border-b border-stone-200 flex justify-between items-center bg-stone-50/50">
                      <h2 className="text-sm font-bold text-stone-900 uppercase tracking-wider">Active Models</h2>
                      <button className="text-xs font-medium text-green-700 hover:text-green-800">Manage</button>
                    </div>
                    <div className="p-0">
                      <div className="divide-y divide-stone-100 text-sm">
                        <div className="p-4 hover:bg-stone-50">
                          <div className="flex justify-between items-start mb-1">
                            <span className="font-bold text-stone-800">Tourism Demand Model</span>
                            <span className="text-[10px] bg-green-50 text-green-700 px-1.5 py-0.5 rounded border border-green-200">🟢 Active</span>
                          </div>
                          <div className="text-xs text-stone-500">v2.4 • RMSE: 0.12 • Updated Today</div>
                        </div>
                        <div className="p-4 hover:bg-stone-50">
                          <div className="flex justify-between items-start mb-1">
                            <span className="font-bold text-stone-800">Anomaly Detection</span>
                            <span className="text-[10px] bg-green-50 text-green-700 px-1.5 py-0.5 rounded border border-green-200">🟢 Active</span>
                          </div>
                          <div className="text-xs text-stone-500">v1.8 • F1: 0.94 • Updated Yesterday</div>
                        </div>
                        <div className="p-4 hover:bg-stone-50">
                          <div className="flex justify-between items-start mb-1">
                            <span className="font-bold text-stone-800">Risk Scoring Model</span>
                            <span className="text-[10px] bg-yellow-50 text-yellow-700 px-1.5 py-0.5 rounded border border-yellow-200">🟡 Degraded</span>
                          </div>
                          <div className="text-xs text-stone-500">v1.2 • Drift Detected • Review Required</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Data Sources Quality */}
                  <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-4">
                    <h2 className="text-sm font-bold text-stone-900 uppercase tracking-wider border-b border-stone-100 pb-2 mb-3">Data Quality & Freshness</h2>
                    <div className="space-y-3 text-sm">
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-stone-700 font-medium">Completeness</span>
                          <span className="text-xs font-mono text-green-700">99.2%</span>
                        </div>
                        <div className="w-full bg-stone-100 rounded-full h-1.5"><div className="bg-green-500 h-1.5 rounded-full" style={{ width: '99%' }}></div></div>
                      </div>
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-stone-700 font-medium">Consistency</span>
                          <span className="text-xs font-mono text-green-700">98.4%</span>
                        </div>
                        <div className="w-full bg-stone-100 rounded-full h-1.5"><div className="bg-green-500 h-1.5 rounded-full" style={{ width: '98%' }}></div></div>
                      </div>
                      <div className="pt-2 border-t border-stone-100">
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-stone-500">Bookings / Reviews DB</span>
                          <span className="text-stone-400 font-mono">Live Sync</span>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            )}
            
            {activeTab !== 'overview' && (
              <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden p-12 text-center text-stone-500">
                <div className="text-stone-400 mb-2">Detailed {activeTab} view requires additional components.</div>
                <button 
                  onClick={() => setActiveTab('overview')}
                  className="px-4 py-2 mt-4 bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium rounded-lg text-sm transition-colors"
                >
                  Return to Overview
                </button>
              </div>
            )}
            
          </div>
        </div>
      </main>

      {/* Insight Review Drawer */}
      {selectedInsight && (
        <>
          <div className="fixed inset-0 bg-black/30 z-50 transition-opacity" onClick={() => setSelectedInsight(null)} />
          <div className="fixed inset-y-0 right-0 w-full md:w-[500px] bg-white z-50 shadow-2xl flex flex-col transform transition-transform duration-300">
            <div className="px-6 py-4 border-b border-stone-200 flex justify-between items-start bg-stone-50">
              <div>
                <h2 className="text-xl font-serif text-stone-800">Human Review Required</h2>
                <div className="text-sm text-stone-500 mt-1">Verify AI findings before implementation.</div>
              </div>
              <button onClick={() => setSelectedInsight(null)} className="text-stone-400 hover:text-stone-600 text-2xl font-light">&times;</button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              <section className="bg-white rounded-xl border border-stone-200 shadow-sm p-5">
                <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">AI Finding</h3>
                <p className="font-bold text-stone-900">Demand for eco destinations is increasing.</p>
                
                <div className="mt-4 grid grid-cols-2 gap-4 text-sm border-t border-stone-100 pt-4">
                  <div>
                    <span className="block text-xs text-stone-500 mb-1">Confidence</span>
                    <span className="font-mono text-green-700 font-bold bg-green-50 px-2 py-0.5 rounded border border-green-200 inline-block">87%</span>
                  </div>
                  <div>
                    <span className="block text-xs text-stone-500 mb-1">Period</span>
                    <span className="font-mono text-stone-800">Last 30 Days</span>
                  </div>
                </div>
              </section>

              <section className="bg-stone-50 rounded-xl border border-stone-200 shadow-sm p-5">
                <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-3">Supporting Evidence</h3>
                <ul className="space-y-2 text-sm text-stone-700">
                  <li className="flex justify-between pb-2 border-b border-stone-200/50"><span>Eco Destination Views</span> <strong className="text-green-700">+22%</strong></li>
                  <li className="flex justify-between pb-2 border-b border-stone-200/50"><span>Eco Tour Saves</span> <strong className="text-green-700">+19%</strong></li>
                  <li className="flex justify-between"><span>Eco Stay Bookings</span> <strong className="text-green-700">+14%</strong></li>
                </ul>
                <div className="mt-4 text-xs text-stone-500">
                  <strong className="text-stone-700">Sources:</strong> Analytics DB, Bookings DB, Search Logs
                </div>
              </section>

              <section className="bg-blue-50/50 rounded-xl border border-blue-200 shadow-sm p-5">
                <h3 className="text-xs font-bold text-blue-800 uppercase tracking-wider mb-2">Recommended Action</h3>
                <p className="text-sm text-blue-900 font-medium">Increase visitor-capacity monitoring for high-demand eco destinations.</p>
              </section>

            </div>
            
            <div className="p-4 border-t border-stone-200 bg-stone-50 flex justify-between gap-3">
              <button onClick={() => setSelectedInsight(null)} className="px-4 py-2 text-red-600 bg-white border border-red-200 hover:bg-red-50 font-medium rounded-lg text-sm transition-colors">
                Reject
              </button>
              <button onClick={() => setSelectedInsight(null)} className="px-6 py-2 bg-green-700 hover:bg-green-800 text-white font-medium rounded-lg text-sm transition-colors shadow-sm">
                Confirm & Accept
              </button>
            </div>
          </div>
        </>
      )}

    </div>
  )
}
