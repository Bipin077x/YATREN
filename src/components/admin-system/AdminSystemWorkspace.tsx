import { useState, useEffect } from 'react'

export interface AdminSystemWorkspaceProps {
  onNavigate: (href: string) => void
}

type SystemTab = 'overview' | 'api' | 'infrastructure' | 'incidents' | 'jobs' | 'ai'

export function AdminSystemWorkspace({ onNavigate }: AdminSystemWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<SystemTab>('overview')
  const [timeRange, setTimeRange] = useState('1h')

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
        <div className="w-8 h-8 bg-emerald-700 text-white rounded-full flex items-center justify-center font-bold text-xs">SY</div>
      </div>
    </header>
  )

  return (
    <div className="min-h-screen bg-stone-100 font-sans text-stone-900 pb-24 lg:pb-0 flex flex-col overflow-hidden">
      <TopNav />

      {/* Sub Header for System Workspace */}
      <div className="bg-white border-b border-stone-200 shrink-0 shadow-sm z-40">
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-serif text-stone-900 mb-0.5 flex items-center gap-2">System Health</h1>
            <p className="text-xs text-stone-500 font-medium">Monitor platform availability, APIs, integrations, and operational incidents.</p>
          </div>
          
          <div className="flex flex-col items-end gap-2">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-lg shadow-sm">
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse"></div>
                <span className="text-xs font-bold text-amber-900 tracking-wide uppercase">Partial Degradation</span>
              </div>
            </div>
            <div className="text-[10px] text-stone-400 font-bold tracking-wider uppercase">
              Last Updated: 27 Aug 2026 · 11:12 PM IST
            </div>
          </div>
        </div>

        {/* View Toggle / Tabs */}
        <div className="px-4 sm:px-6 lg:px-8 flex gap-4 border-t border-stone-100 overflow-x-auto hide-scrollbar">
          {[
            { id: 'overview', label: 'Service Overview' },
            { id: 'api', label: 'API & Integrations' },
            { id: 'infrastructure', label: 'Infrastructure & DB' },
            { id: 'incidents', label: 'Incidents & Logs' },
            { id: 'jobs', label: 'Background Jobs' },
            { id: 'ai', label: 'AI Infrastructure' }
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id as SystemTab)} 
              className={`py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${activeTab === tab.id ? 'border-[#1a1c1e] text-stone-900' : 'border-transparent text-stone-500 hover:text-stone-700'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <main className="flex-1 overflow-hidden flex flex-col relative">

        {/* Floating AI Assistant Callout */}
        <div className="absolute bottom-6 right-6 z-50 max-w-sm hidden md:block">
          <div className="bg-white border border-stone-200 shadow-xl rounded-2xl p-4">
            <h3 className="font-bold text-stone-900 flex items-center gap-2 mb-2"><span className="text-xl">🤖</span> Operations Assistant</h3>
            <p className="text-xs text-stone-600 mb-3">Ask questions about logs, metrics, and active incidents.</p>
            <div className="space-y-2">
              <button className="text-[10px] text-left font-bold text-stone-700 bg-stone-50 border border-stone-200 p-2 rounded-lg hover:bg-stone-100 w-full transition-colors">"Correlate recent API errors with GIS degradation."</button>
              <button className="text-[10px] text-left font-bold text-stone-700 bg-stone-50 border border-stone-200 p-2 rounded-lg hover:bg-stone-100 w-full transition-colors">"Summarize the root cause of INC-8402."</button>
            </div>
          </div>
        </div>

        {/* ================= VIEW: SERVICE OVERVIEW ================= */}
        {activeTab === 'overview' && (
          <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 max-w-[1800px] mx-auto w-full custom-scrollbar space-y-6">
            
            {/* Global KPIs */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { label: 'Uptime', value: '99.95%', status: 'healthy' },
                { label: 'API Success Rate', value: '99.8%', status: 'healthy' },
                { label: 'Avg Latency', value: '182 ms', status: 'healthy' },
                { label: 'Error Rate', value: '0.2%', status: 'healthy' },
                { label: 'Active Incidents', value: '2', status: 'warning' },
                { label: 'Failed Jobs', value: '4', status: 'warning' },
              ].map((kpi, i) => (
                <div key={i} className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm relative group">
                  <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1 flex justify-between items-center">
                    {kpi.label}
                  </div>
                  <div className="text-xl font-black font-mono text-stone-900">{kpi.value}</div>
                  <div className={`text-[10px] font-bold mt-1 ${kpi.status === 'healthy' ? 'text-emerald-600' : 'text-amber-600'}`}>
                    {kpi.status === 'healthy' ? 'Within SLA target' : 'Action required'}
                  </div>
                </div>
              ))}
            </div>

            <h2 className="text-lg font-serif text-stone-900 mt-8 mb-4">Core Services</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {[
                { name: 'Web Application', status: 'operational', uptime: '100%' },
                { name: 'API Gateway', status: 'operational', uptime: '99.99%' },
                { name: 'Database', status: 'operational', uptime: '100%' },
                { name: 'Authentication', status: 'operational', uptime: '100%' },
                { name: 'GIS / Maps', status: 'degraded', uptime: '98.50%', activeIncident: 'INC-8402' },
                { name: 'Payments', status: 'operational', uptime: '100%' },
                { name: 'Notifications', status: 'operational', uptime: '99.90%' },
                { name: 'AI Services', status: 'operational', uptime: '99.95%' },
                { name: 'Storage', status: 'operational', uptime: '100%' },
              ].map((service, i) => (
                <div key={i} className="bg-white p-5 rounded-xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer flex flex-col justify-between h-32">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-stone-900 text-sm">{service.name}</h3>
                    {service.status === 'operational' ? (
                      <span className="text-emerald-500 text-sm">🟢</span>
                    ) : service.status === 'degraded' ? (
                      <span className="text-amber-500 text-sm animate-pulse">🟡</span>
                    ) : (
                      <span className="text-red-500 text-sm animate-pulse">🔴</span>
                    )}
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider mb-1 mt-2 text-stone-500">
                      {service.status === 'operational' ? 'Operational' : service.status === 'degraded' ? 'Degraded' : 'Outage'}
                    </div>
                    <div className="flex justify-between items-center text-xs text-stone-500 font-mono">
                      <span>Uptime: {service.uptime}</span>
                      {service.activeIncident && (
                        <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 font-sans">{service.activeIncident}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* ================= VIEW: API & INTEGRATIONS ================= */}
        {activeTab === 'api' && (
          <div className="flex-1 overflow-y-auto p-4 md:p-8 max-w-[1600px] mx-auto w-full custom-scrollbar space-y-8">
            
            <div className="flex justify-between items-end mb-4">
              <h2 className="text-xl font-serif text-stone-900">API Health</h2>
              <div className="flex gap-2">
                <select className="text-xs font-bold text-stone-700 bg-white border border-stone-300 rounded px-2 py-1 outline-none">
                  <option>Last 1 Hour</option>
                  <option>Last 24 Hours</option>
                  <option>Last 7 Days</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-6">
                <h3 className="font-bold text-stone-900 mb-4 text-sm uppercase tracking-wider">Error Rate Over Time</h3>
                {/* Mock Chart Area */}
                <div className="h-48 border-l border-b border-stone-200 relative flex items-end">
                   <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-50 py-1">
                    <div className="border-t border-stone-200 w-full"></div>
                    <div className="border-t border-stone-200 w-full"></div>
                    <div className="border-t border-stone-200 w-full"></div>
                  </div>
                  {/* Mock spline line for errors */}
                  <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                    <path d="M 0 95 Q 20 90, 40 95 T 70 85 T 80 40 T 90 20 T 100 25" fill="none" stroke="#f59e0b" strokeWidth="2" />
                  </svg>
                  <div className="absolute right-0 top-10 bg-amber-50 border border-amber-200 p-2 rounded shadow-sm text-[10px]">
                    <div className="font-bold text-amber-900">Spike detected</div>
                    <div className="text-amber-800">10:15 PM</div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-6">
                <h3 className="font-bold text-stone-900 mb-4 text-sm uppercase tracking-wider">Latency (P95)</h3>
                {/* Mock Chart Area */}
                <div className="h-48 border-l border-b border-stone-200 relative flex items-end">
                   <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-50 py-1">
                    <div className="border-t border-stone-200 w-full"></div>
                    <div className="border-t border-stone-200 w-full"></div>
                    <div className="border-t border-stone-200 w-full"></div>
                  </div>
                  {/* Mock spline line for latency */}
                  <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                    <path d="M 0 60 Q 20 65, 40 55 T 60 60 T 80 40 T 100 45" fill="none" stroke="#3b82f6" strokeWidth="2" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm">
              <div className="p-4 bg-stone-50 border-b border-stone-200 flex justify-between items-center">
                <h3 className="font-bold text-stone-900 text-sm">Endpoint Performance</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-white border-b border-stone-200">
                    <tr>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Method / Endpoint</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px] text-right">Requests</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px] text-right">Success</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px] text-right">Errors</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px] text-right">P95 Latency</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px] text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 font-mono text-xs">
                    <tr className="admin-row transition-colors cursor-pointer">
                      <td className="px-6 py-4 font-bold text-stone-900"><span className="text-blue-600">GET</span> /api/v1/destinations</td>
                      <td className="px-6 py-4 text-right text-stone-600">142,510</td>
                      <td className="px-6 py-4 text-right text-emerald-600">99.9%</td>
                      <td className="px-6 py-4 text-right text-stone-500">0.1%</td>
                      <td className="px-6 py-4 text-right text-stone-600">85ms</td>
                      <td className="px-6 py-4 text-center">🟢</td>
                    </tr>
                    <tr className="admin-row transition-colors cursor-pointer">
                      <td className="px-6 py-4 font-bold text-stone-900"><span className="text-emerald-600">POST</span> /api/v1/bookings/checkout</td>
                      <td className="px-6 py-4 text-right text-stone-600">4,200</td>
                      <td className="px-6 py-4 text-right text-emerald-600">99.5%</td>
                      <td className="px-6 py-4 text-right text-stone-500">0.5%</td>
                      <td className="px-6 py-4 text-right text-stone-600">420ms</td>
                      <td className="px-6 py-4 text-center">🟢</td>
                    </tr>
                    <tr className="hover:bg-amber-50/30 transition-colors bg-amber-50/10 cursor-pointer">
                      <td className="px-6 py-4 font-bold text-stone-900"><span className="text-blue-600">GET</span> /api/v1/maps/tiles</td>
                      <td className="px-6 py-4 text-right text-stone-600">895,122</td>
                      <td className="px-6 py-4 text-right text-amber-600 font-bold">94.2%</td>
                      <td className="px-6 py-4 text-right text-red-600 font-bold">5.8%</td>
                      <td className="px-6 py-4 text-right text-amber-600 font-bold">1,850ms</td>
                      <td className="px-6 py-4 text-center">🟡</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm mt-8">
              <div className="p-4 bg-stone-50 border-b border-stone-200">
                <h3 className="font-bold text-stone-900 text-sm">External Integrations</h3>
              </div>
              <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="border border-stone-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-bold text-sm">Payment Gateway</span>
                    <span>🟢</span>
                  </div>
                  <div className="text-xs font-mono text-stone-500">Latency: 210ms<br/>Success: 99.8%</div>
                </div>
                <div className="border border-stone-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-bold text-sm">Weather API</span>
                    <span>🟢</span>
                  </div>
                  <div className="text-xs font-mono text-stone-500">Latency: 140ms<br/>Success: 100%</div>
                </div>
                <div className="border border-stone-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-bold text-sm">SMS Provider</span>
                    <span>🟢</span>
                  </div>
                  <div className="text-xs font-mono text-stone-500">Latency: 350ms<br/>Delivery: 98.2%</div>
                </div>
                <div className="border border-amber-200 bg-amber-50 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-bold text-amber-900 text-sm">Map Provider</span>
                    <span className="animate-pulse">🟡</span>
                  </div>
                  <div className="text-xs font-mono text-amber-800">Latency: 2100ms<br/>Success: 92.1%</div>
                </div>
              </div>
            </div>
            
          </div>
        )}

        {/* ================= VIEW: INCIDENTS ================= */}
        {activeTab === 'incidents' && (
          <div className="flex-1 overflow-y-auto p-4 md:p-8 max-w-[1400px] mx-auto w-full custom-scrollbar space-y-6">
            
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-serif text-stone-900">Technical Incidents</h2>
              <button className="admin-button bg-[#1a1c1e] text-white px-4 py-2 rounded-lg text-xs font-bold shadow-sm">+ Create Incident</button>
            </div>

            <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl shadow-sm overflow-hidden">
              <div className="p-4 bg-red-50 border-b border-red-100 flex items-start gap-4">
                <div className="text-2xl mt-1 animate-pulse">⚠️</div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <div className="flex items-center gap-2">
                      <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-amber-200">High Severity</span>
                      <span className="bg-stone-100 text-stone-600 px-2 py-0.5 rounded font-bold text-[10px] uppercase font-mono">INC-8402</span>
                    </div>
                    <span className="text-xs font-bold text-amber-700 bg-amber-100 px-2 py-1 rounded-full uppercase tracking-wider">Investigating</span>
                  </div>
                  <h3 className="font-bold text-stone-900 text-lg mb-1">GIS Tile Server Latency Spikes</h3>
                  <p className="text-sm text-stone-700 mb-3">Map tiles are experiencing P95 latency over 2000ms, resulting in slow map loads on the traveler frontend. Geocoding and routing services remain unaffected.</p>
                  
                  <div className="flex items-center gap-6 text-xs text-stone-600 font-mono mb-4 border-t border-red-100 pt-3">
                    <div><strong className="font-sans text-stone-500 uppercase text-[10px] block mb-0.5">Service</strong> GIS / Maps</div>
                    <div><strong className="font-sans text-stone-500 uppercase text-[10px] block mb-0.5">Started</strong> 10:15 PM IST</div>
                    <div><strong className="font-sans text-stone-500 uppercase text-[10px] block mb-0.5">Duration</strong> 57 minutes</div>
                    <div><strong className="font-sans text-stone-500 uppercase text-[10px] block mb-0.5">Commander</strong> D. Patel</div>
                  </div>

                  <div className="flex gap-2">
                    <button className="bg-white border border-stone-300 text-stone-800 hover:bg-stone-50 font-bold px-3 py-1.5 rounded text-xs shadow-sm transition-colors">Update Status</button>
                    <button className="bg-white border border-stone-300 text-stone-800 hover:bg-stone-50 font-bold px-3 py-1.5 rounded text-xs shadow-sm transition-colors">View Associated Logs</button>
                    <button className="text-blue-600 hover:text-blue-800 font-bold px-3 py-1.5 rounded text-xs transition-colors flex items-center gap-1"><span>🤖</span> AI Diagnosis</button>
                  </div>
                </div>
              </div>

              <div className="p-4 hover:bg-stone-50 transition-colors border-b border-stone-100">
                <div className="flex justify-between items-start mb-1">
                  <div className="flex items-center gap-2">
                    <span className="bg-stone-100 text-stone-600 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-stone-200">Medium Severity</span>
                    <span className="bg-stone-100 text-stone-600 px-2 py-0.5 rounded font-bold text-[10px] uppercase font-mono">INC-8401</span>
                  </div>
                  <span className="text-xs font-bold text-stone-500 bg-stone-100 px-2 py-1 rounded-full uppercase tracking-wider">Resolved</span>
                </div>
                <h3 className="font-bold text-stone-900 text-sm mb-1 line-through opacity-70">Background Job Worker Timeout</h3>
                <p className="text-xs text-stone-500 mb-2">Image optimization queue fell behind resulting in delayed profile picture updates.</p>
                <div className="text-[10px] font-mono text-stone-400">Resolved at 08:30 PM IST • Duration: 45m</div>
              </div>
            </div>

            <div className="mt-8">
              <h2 className="text-lg font-serif text-stone-900 mb-4">Error Tracking (Last 24h)</h2>
              <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-stone-50 border-b border-stone-200">
                    <tr>
                      <th className="px-4 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Error Type</th>
                      <th className="px-4 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Occurrences</th>
                      <th className="px-4 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Service</th>
                      <th className="px-4 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Last Seen</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 font-mono text-xs">
                    <tr className="admin-row cursor-pointer">
                      <td className="px-4 py-3 font-bold text-red-600">TimeoutError: Upstream map provider</td>
                      <td className="px-4 py-3 text-stone-600">1,204</td>
                      <td className="px-4 py-3 text-stone-600">GIS</td>
                      <td className="px-4 py-3 text-stone-500">2 min ago</td>
                    </tr>
                    <tr className="admin-row cursor-pointer">
                      <td className="px-4 py-3 font-bold text-stone-800">ValidationError: Invalid coordinate format</td>
                      <td className="px-4 py-3 text-stone-600">42</td>
                      <td className="px-4 py-3 text-stone-600">API Gateway</td>
                      <td className="px-4 py-3 text-stone-500">14 min ago</td>
                    </tr>
                    <tr className="admin-row cursor-pointer">
                      <td className="px-4 py-3 font-bold text-stone-800">WorkerKilled: Memory limit exceeded</td>
                      <td className="px-4 py-3 text-stone-600">4</td>
                      <td className="px-4 py-3 text-stone-600">Background Jobs</td>
                      <td className="px-4 py-3 text-stone-500">3 hrs ago</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

      </main>
    </div>
  )
}
