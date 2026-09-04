import { useState } from 'react'

export interface AdminAnalyticsPageProps {
  onNavigate: (href: string) => void
}

type DateRange = 'Today' | '7 Days' | '30 Days' | '90 Days' | '6 Months' | '1 Year' | 'Custom'
type AnalyticsTab = 'overview' | 'tourism' | 'users' | 'destinations' | 'bookings' | 'revenue' | 'sustainability' | 'marketplace' | 'experiences' | 'operations'

export function AdminAnalyticsPage({ onNavigate }: AdminAnalyticsPageProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<AnalyticsTab>('overview')
  const [dateRange, setDateRange] = useState<DateRange>('30 Days')
  const [compareEnabled, setCompareEnabled] = useState(true)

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
                      tab.id === 'analytics'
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
                <h1 className="text-2xl font-serif text-green-950">Analytics & Intelligence</h1>
                <p className="text-stone-500 text-sm mt-1 max-w-lg">Understand tourism demand, platform performance, sustainability, and operational trends across Jharkhand.</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center border border-stone-200 rounded-lg bg-stone-50 overflow-hidden">
                <select 
                  className="px-3 py-2 bg-transparent text-sm text-stone-700 font-medium focus:outline-none focus:ring-0 border-r border-stone-200"
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value as DateRange)}
                >
                  <option>Today</option>
                  <option>7 Days</option>
                  <option>30 Days</option>
                  <option>90 Days</option>
                  <option>6 Months</option>
                  <option>1 Year</option>
                  <option>Custom</option>
                </select>
                <label className="flex items-center gap-2 px-3 py-2 text-sm text-stone-600 cursor-pointer hover:bg-stone-100 transition-colors">
                  <input type="checkbox" checked={compareEnabled} onChange={() => setCompareEnabled(!compareEnabled)} className="rounded text-green-700" />
                  Compare
                </label>
              </div>
              <button className="px-4 py-2 border border-stone-200 bg-white hover:bg-stone-50 text-stone-700 font-medium rounded-lg text-sm transition-colors shadow-sm">
                Export
              </button>
              <button className="px-4 py-2 bg-green-700 hover:bg-green-800 text-white font-medium rounded-lg text-sm transition-colors shadow-sm flex items-center gap-2">
                Refresh
              </button>
            </div>
          </div>

          {/* Nav Tabs */}
          <div className="mt-6 -mb-6 overflow-x-auto hide-scrollbar">
            <div className="flex gap-6 border-b border-stone-200 min-w-max px-2">
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'tourism', label: 'Tourism' },
                { id: 'users', label: 'Users' },
                { id: 'destinations', label: 'Destinations' },
                { id: 'bookings', label: 'Bookings' },
                { id: 'revenue', label: 'Revenue' },
                { id: 'sustainability', label: 'Sustainability' },
                { id: 'marketplace', label: 'Marketplace' },
                { id: 'experiences', label: 'Experiences' },
                { id: 'operations', label: 'Operations' },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as AnalyticsTab)}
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
            
            {/* Reporting Period Label */}
            <div className="text-xs text-stone-500 uppercase tracking-wider font-bold">
              Reporting Period: {dateRange} {compareEnabled && 'vs Previous Period'}
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
                <div className="text-stone-500 text-xs font-bold uppercase tracking-wider mb-2 flex justify-between">
                  <span>👥 Active Travelers</span>
                </div>
                <div className="text-2xl font-serif text-stone-900">42,842</div>
                {compareEnabled && <div className="text-xs font-medium text-green-600 mt-1 flex items-center gap-1"><span className="text-lg leading-none">↑</span> 12.4%</div>}
              </div>
              
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
                <div className="text-stone-500 text-xs font-bold uppercase tracking-wider mb-2 flex justify-between">
                  <span>🗺️ Dest. Views</span>
                </div>
                <div className="text-2xl font-serif text-stone-900">284K</div>
                {compareEnabled && <div className="text-xs font-medium text-green-600 mt-1 flex items-center gap-1"><span className="text-lg leading-none">↑</span> 8.2%</div>}
              </div>

              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
                <div className="text-stone-500 text-xs font-bold uppercase tracking-wider mb-2 flex justify-between">
                  <span>📅 Bookings</span>
                </div>
                <div className="text-2xl font-serif text-stone-900">8,421</div>
                {compareEnabled && <div className="text-xs font-medium text-red-600 mt-1 flex items-center gap-1"><span className="text-lg leading-none">↓</span> 2.1%</div>}
              </div>

              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
                <div className="text-stone-500 text-xs font-bold uppercase tracking-wider mb-2 flex justify-between">
                  <span>💰 GBV</span>
                </div>
                <div className="text-2xl font-serif text-green-700">₹2.84Cr</div>
                {compareEnabled && <div className="text-xs font-medium text-green-600 mt-1 flex items-center gap-1"><span className="text-lg leading-none">↑</span> 15.8%</div>}
              </div>

              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
                <div className="text-stone-500 text-xs font-bold uppercase tracking-wider mb-2 flex justify-between">
                  <span>🌿 Eco Visits</span>
                </div>
                <div className="text-2xl font-serif text-stone-900">82K</div>
                {compareEnabled && <div className="text-xs font-medium text-green-600 mt-1 flex items-center gap-1"><span className="text-lg leading-none">↑</span> 24.5%</div>}
              </div>

              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
                <div className="text-stone-500 text-xs font-bold uppercase tracking-wider mb-2 flex justify-between">
                  <span>🛍️ Market Sales</span>
                </div>
                <div className="text-2xl font-serif text-stone-900">₹48.2L</div>
                {compareEnabled && <div className="text-xs font-medium text-green-600 mt-1 flex items-center gap-1"><span className="text-lg leading-none">↑</span> 6.4%</div>}
              </div>
            </div>

            {/* Overview Content */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                
                {/* AI Tourism Intelligence Block */}
                <section className="bg-white rounded-xl border border-purple-200 shadow-sm overflow-hidden flex flex-col">
                  <div className="bg-purple-50/50 p-4 border-b border-purple-100 flex items-center gap-3">
                    <span className="text-2xl">🤖</span>
                    <div>
                      <h2 className="font-bold text-purple-900 text-lg">AI Tourism Intelligence</h2>
                      <p className="text-purple-700 text-sm">Automated insights and anomaly detection based on live data.</p>
                    </div>
                  </div>
                  <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* Insight 1 */}
                    <div className="p-4 rounded-lg border border-stone-200 bg-white hover:border-purple-300 transition-colors shadow-sm relative overflow-hidden group cursor-pointer">
                      <div className="absolute top-0 right-0 p-2 text-stone-400 group-hover:text-purple-500">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                      </div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-green-700 bg-green-50 px-2 py-0.5 rounded inline-block mb-2 border border-green-200">Demand Forecast</div>
                      <h3 className="font-bold text-stone-900 text-sm mb-2">Nature tourism demand may increase next month.</h3>
                      <div className="text-xs text-stone-600 space-y-1 mb-3">
                        <div className="flex justify-between"><span>Eco views</span> <span className="font-medium text-stone-800">+42%</span></div>
                        <div className="flex justify-between"><span>Saves</span> <span className="font-medium text-stone-800">+28%</span></div>
                      </div>
                      <div className="flex justify-between items-end border-t border-stone-100 pt-2 mt-auto">
                        <span className="text-[10px] text-stone-400 font-mono">Last 30 Days</span>
                        <span className="text-[10px] text-stone-500 font-bold bg-stone-100 px-1.5 py-0.5 rounded">High Confidence</span>
                      </div>
                    </div>

                    {/* Insight 2 */}
                    <div className="p-4 rounded-lg border border-stone-200 bg-white hover:border-purple-300 transition-colors shadow-sm relative overflow-hidden group cursor-pointer">
                      <div className="absolute top-0 right-0 p-2 text-stone-400 group-hover:text-purple-500">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                      </div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2 py-0.5 rounded inline-block mb-2 border border-blue-200">Dest. Opportunity</div>
                      <h3 className="font-bold text-stone-900 text-sm mb-2">Under-discovered destinations show rising engagement.</h3>
                      <div className="text-xs text-stone-600 space-y-1 mb-3">
                        <div className="flex justify-between"><span>Sita Falls</span> <span className="font-medium text-stone-800">Views ↑</span></div>
                        <div className="flex justify-between"><span>Palamu</span> <span className="font-medium text-stone-800">Saves ↑</span></div>
                      </div>
                      <div className="flex justify-between items-end border-t border-stone-100 pt-2 mt-auto">
                        <span className="text-[10px] text-stone-400 font-mono">Last 7 Days</span>
                        <span className="text-[10px] text-stone-500 font-bold bg-stone-100 px-1.5 py-0.5 rounded">Med Confidence</span>
                      </div>
                    </div>

                    {/* Insight 3 */}
                    <div className="p-4 rounded-lg border border-red-200 bg-red-50/30 hover:border-purple-300 transition-colors shadow-sm relative overflow-hidden group cursor-pointer">
                      <div className="absolute top-0 right-0 p-2 text-stone-400 group-hover:text-purple-500">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                      </div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-red-700 bg-red-100 px-2 py-0.5 rounded inline-block mb-2 border border-red-200">Sustainability Risk</div>
                      <h3 className="font-bold text-stone-900 text-sm mb-2">Visitor pressure increased in Netarhat area.</h3>
                      <div className="text-xs text-stone-600 space-y-1 mb-3">
                        <div className="flex justify-between"><span>Capacity Load</span> <span className="font-medium text-red-700">89% (High)</span></div>
                        <div className="flex justify-between"><span>Impact Score</span> <span className="font-medium text-stone-800">-12 pts</span></div>
                      </div>
                      <div className="flex justify-between items-end border-t border-red-100 pt-2 mt-auto">
                        <span className="text-[10px] text-stone-400 font-mono">Last 7 Days</span>
                        <span className="text-[10px] text-stone-500 font-bold bg-stone-100 px-1.5 py-0.5 rounded">High Confidence</span>
                      </div>
                    </div>

                    {/* Insight 4 */}
                    <div className="p-4 rounded-lg border border-stone-200 bg-white hover:border-purple-300 transition-colors shadow-sm relative overflow-hidden group cursor-pointer">
                      <div className="absolute top-0 right-0 p-2 text-stone-400 group-hover:text-purple-500">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                      </div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded inline-block mb-2 border border-amber-200">Market Opportunity</div>
                      <h3 className="font-bold text-stone-900 text-sm mb-2">Demand for authentic bamboo crafts is increasing.</h3>
                      <div className="text-xs text-stone-600 space-y-1 mb-3">
                        <div className="flex justify-between"><span>Search Vol.</span> <span className="font-medium text-stone-800">+56%</span></div>
                        <div className="flex justify-between"><span>Stock Alert</span> <span className="font-medium text-amber-700">Low</span></div>
                      </div>
                      <div className="flex justify-between items-end border-t border-stone-100 pt-2 mt-auto">
                        <span className="text-[10px] text-stone-400 font-mono">Last 30 Days</span>
                        <span className="text-[10px] text-stone-500 font-bold bg-stone-100 px-1.5 py-0.5 rounded">High Confidence</span>
                      </div>
                    </div>
                  </div>
                </section>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  
                  {/* Left Col: Charts */}
                  <div className="lg:col-span-2 space-y-6">
                    {/* Tourism Demand Chart */}
                    <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-5">
                      <div className="flex justify-between items-center mb-6">
                        <div>
                          <h2 className="text-lg font-serif text-stone-900">Tourism Demand</h2>
                          <p className="text-sm text-stone-500">Historical views vs forecast.</p>
                        </div>
                        <div className="flex bg-stone-100 p-1 rounded-lg">
                          <button className="px-3 py-1 text-xs font-medium rounded bg-white shadow-sm text-stone-800">Daily</button>
                          <button className="px-3 py-1 text-xs font-medium rounded text-stone-500 hover:text-stone-800">Weekly</button>
                          <button className="px-3 py-1 text-xs font-medium rounded text-stone-500 hover:text-stone-800">Monthly</button>
                        </div>
                      </div>
                      
                      {/* Bar/Line Chart Mockup */}
                      <div className="h-64 flex items-end justify-between gap-1 mt-4 border-b border-stone-200 pb-2 relative">
                        {/* Forecast Area Background */}
                        <div className="absolute right-0 top-0 bottom-2 w-1/4 bg-purple-50/50 border-l border-purple-200/50 flex flex-col justify-between">
                          <span className="text-[10px] text-purple-600 font-bold uppercase tracking-wider text-center pt-2">AI Forecast</span>
                        </div>
                        
                        {/* Bars */}
                        {[30, 45, 20, 60, 55, 70, 65, 80, 95, 85, 75, 90, 80, 85].map((h, i) => (
                          <div key={i} className="flex-1 flex flex-col justify-end items-center group relative z-10">
                            {/* Line mock via absolute positioning */}
                            <div 
                              className={`w-full ${i > 10 ? 'bg-purple-300' : 'bg-green-700/80'} rounded-t-sm transition-all duration-300 group-hover:opacity-80`} 
                              style={{ height: `${h}%` }}
                            ></div>
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-between text-[10px] font-mono text-stone-400 mt-2">
                        <span>Jul 01</span>
                        <span>Jul 15</span>
                        <span className="text-purple-600 font-bold">Aug 01</span>
                        <span className="text-purple-600">Aug 14 (Est)</span>
                      </div>
                    </div>

                    {/* Top Destinations */}
                    <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden flex flex-col">
                      <div className="p-4 border-b border-stone-200 flex justify-between items-center bg-stone-50/50">
                        <h2 className="text-lg font-serif text-stone-900">Top Destinations</h2>
                        <button className="text-sm font-medium text-green-700 hover:text-green-800">View All</button>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm whitespace-nowrap">
                          <thead className="bg-stone-100 text-stone-500 font-medium">
                            <tr>
                              <th className="px-4 py-3">Destination</th>
                              <th className="px-4 py-3 text-right">Views</th>
                              <th className="px-4 py-3 text-right">Saves</th>
                              <th className="px-4 py-3 text-right">Trip Adds</th>
                              <th className="px-4 py-3 text-right">Bookings</th>
                              <th className="px-4 py-3 text-center">Rating</th>
                              <th className="px-4 py-3">Trend</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-stone-200 text-stone-700">
                            <tr className="hover:bg-stone-50 transition-colors">
                              <td className="px-4 py-3 font-bold text-stone-900">Hundru Falls</td>
                              <td className="px-4 py-3 text-right">48.2K</td>
                              <td className="px-4 py-3 text-right">8.4K</td>
                              <td className="px-4 py-3 text-right">2.8K</td>
                              <td className="px-4 py-3 text-right font-medium">1.2K</td>
                              <td className="px-4 py-3 text-center text-amber-500 font-medium">⭐ 4.8</td>
                              <td className="px-4 py-3 text-green-600 font-medium">↑ 12%</td>
                            </tr>
                            <tr className="hover:bg-stone-50 transition-colors">
                              <td className="px-4 py-3 font-bold text-stone-900">Netarhat</td>
                              <td className="px-4 py-3 text-right">32.1K</td>
                              <td className="px-4 py-3 text-right">6.2K</td>
                              <td className="px-4 py-3 text-right">1.9K</td>
                              <td className="px-4 py-3 text-right font-medium">840</td>
                              <td className="px-4 py-3 text-center text-amber-500 font-medium">⭐ 4.9</td>
                              <td className="px-4 py-3 text-green-600 font-medium">↑ 18%</td>
                            </tr>
                            <tr className="hover:bg-stone-50 transition-colors">
                              <td className="px-4 py-3 font-bold text-stone-900">Betla National Park</td>
                              <td className="px-4 py-3 text-right">28.5K</td>
                              <td className="px-4 py-3 text-right">4.8K</td>
                              <td className="px-4 py-3 text-right">1.2K</td>
                              <td className="px-4 py-3 text-right font-medium">620</td>
                              <td className="px-4 py-3 text-center text-amber-500 font-medium">⭐ 4.7</td>
                              <td className="px-4 py-3 text-red-500 font-medium">↓ 2%</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>

                  {/* Right Col: Map & Info */}
                  <div className="space-y-6 flex flex-col">
                    {/* Geographic Intelligence Map */}
                    <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden flex flex-col flex-1 min-h-[400px]">
                      <div className="p-4 border-b border-stone-200 flex justify-between items-center z-10 bg-white">
                        <h2 className="text-lg font-serif text-stone-900 flex items-center gap-2">
                          <span className="text-red-500">📍</span> Tourism Activity Map
                        </h2>
                        <button className="p-1 text-stone-400 hover:text-stone-700 bg-stone-100 rounded">
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" /></svg>
                        </button>
                      </div>
                      
                      {/* Map Area */}
                      <div className="flex-1 bg-stone-100 relative overflow-hidden flex flex-col items-center justify-center">
                        <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'40\' height=\'40\' viewBox=\'0 0 40 40\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M0 0h40v40H0V0zm20 20h20v20H20V20zM0 20h20v20H0V20z\' fill=\'#e5e7eb\' fill-opacity=\'1\' fill-rule=\'evenodd\'/%3E%3C/svg%3E")' }}></div>
                        
                        {/* Map UI Overlay */}
                        <div className="absolute top-2 left-2 flex flex-col gap-2 z-10">
                          <div className="bg-white/90 backdrop-blur p-2 rounded shadow-sm border border-stone-200 text-xs font-medium space-y-1">
                            <label className="flex items-center gap-2 cursor-pointer text-stone-700"><input type="checkbox" defaultChecked className="rounded text-green-600" /> Visitor Density</label>
                            <label className="flex items-center gap-2 cursor-pointer text-stone-700"><input type="checkbox" defaultChecked className="rounded text-blue-600" /> Destination Demand</label>
                            <label className="flex items-center gap-2 cursor-pointer text-stone-700"><input type="checkbox" className="rounded text-green-600" /> Eco Tourism</label>
                            <label className="flex items-center gap-2 cursor-pointer text-stone-700"><input type="checkbox" className="rounded text-red-600" /> Emergency Incidents</label>
                          </div>
                        </div>

                        {/* Mock Heatmap / Markers */}
                        <div className="absolute top-[40%] left-[45%] w-24 h-24 bg-green-500/20 rounded-full blur-xl animate-pulse"></div>
                        <div className="absolute top-[40%] left-[45%] w-12 h-12 bg-green-500/40 rounded-full blur-md"></div>
                        <div className="absolute top-[40%] left-[45%] w-3 h-3 bg-green-600 rounded-full shadow-lg border border-white"></div>
                        
                        <div className="absolute top-[60%] left-[30%] w-16 h-16 bg-blue-500/20 rounded-full blur-lg"></div>
                        <div className="absolute top-[60%] left-[30%] w-2 h-2 bg-blue-600 rounded-full shadow-lg border border-white"></div>

                        <div className="absolute bottom-2 right-2 text-[10px] text-stone-400 bg-white/70 px-1 rounded">Aggregated data only. Individual traveler locations hidden.</div>
                      </div>
                    </div>

                    {/* Data Quality & Transparency */}
                    <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-4">
                      <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider border-b border-stone-100 pb-2 mb-3">Data Sources & Freshness</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between items-center">
                          <span className="text-stone-600">Bookings Database</span>
                          <span className="text-xs font-bold text-green-700 bg-green-50 px-2 py-0.5 rounded border border-green-200/50">🟢 Live</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-stone-600">Marketplace</span>
                          <span className="text-xs font-bold text-green-700 bg-green-50 px-2 py-0.5 rounded border border-green-200/50">🟢 Live</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-stone-600">Weather / Environmental</span>
                          <span className="text-xs font-medium text-stone-500">8 min ago</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-stone-600">Emergency System (SOS)</span>
                          <span className="text-xs font-bold text-green-700 bg-green-50 px-2 py-0.5 rounded border border-green-200/50">🟢 Live</span>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            )}
            
            {activeTab !== 'overview' && (
              <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden p-12 text-center text-stone-500">
                <div className="text-stone-400 mb-2">Detailed {activeTab} analytics view requires additional dashboard widgets.</div>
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

    </div>
  )
}
