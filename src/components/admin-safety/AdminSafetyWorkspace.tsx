import { useState } from 'react'

export interface AdminSafetyWorkspaceProps {
  onNavigate: (href: string) => void
}

export function AdminSafetyWorkspace({ onNavigate }: AdminSafetyWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<'map' | 'list' | 'detail'>('map')
  const [activeIncident, setActiveIncident] = useState<string | null>(null)
  const [publishAlertModal, setPublishAlertModal] = useState(false)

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

  const handleOpenIncident = (id: string) => {
    setActiveIncident(id)
    setActiveTab('detail')
  }

  return (
    <div className="min-h-screen bg-stone-100 font-sans text-stone-900 pb-24 lg:pb-0 flex flex-col overflow-hidden">
      <TopNav />

      {/* Sub Header for Safety Workspace */}
      <div className="bg-white border-b border-stone-200 shrink-0 shadow-sm z-40">
        {/* Critical Safety Banner */}
        <div className="bg-red-50 border-b border-red-200 px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl animate-pulse">🚨</span>
            <div>
              <div className="text-xs font-bold text-red-600 uppercase tracking-wider mb-0.5">Critical Incident Requires Attention</div>
              <div className="text-sm font-bold text-stone-900">INC-8422 • Heavy Rainfall Warning - Simdega District • Started 2h ago</div>
            </div>
          </div>
          <button onClick={() => handleOpenIncident('INC-8422')} className="shrink-0 bg-red-600 hover:bg-red-700 text-white font-bold px-4 py-2 rounded-lg text-xs transition-colors shadow-sm">
            Open Incident
          </button>
        </div>

        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-serif text-stone-900 mb-0.5 flex items-center gap-2">Safety & Incident Management</h1>
            <p className="text-xs text-stone-500 font-medium">Monitor active incidents, safety alerts, hazards, and emergency reports across Jharkhand.</p>
          </div>
          <div className="flex gap-4 text-xs font-bold">
            <div className="flex flex-col items-center px-4 border-r border-stone-200">
              <span className="text-stone-400 uppercase tracking-wider text-[10px]">Active</span>
              <span className="text-stone-900 text-lg">4</span>
            </div>
            <div className="flex flex-col items-center px-4 border-r border-stone-200">
              <span className="text-red-400 uppercase tracking-wider text-[10px]">Critical</span>
              <span className="text-red-600 text-lg">1</span>
            </div>
            <div className="flex flex-col items-center px-4 border-r border-stone-200">
              <span className="text-amber-500 uppercase tracking-wider text-[10px]">Investigating</span>
              <span className="text-amber-600 text-lg">7</span>
            </div>
            <div className="flex flex-col items-center px-4">
              <span className="text-emerald-500 uppercase tracking-wider text-[10px]">Resolved Today</span>
              <span className="text-emerald-600 text-lg">12</span>
            </div>
          </div>
        </div>

        {/* View Toggle / Tabs */}
        <div className="px-4 sm:px-6 lg:px-8 flex gap-4 border-t border-stone-100">
          <button onClick={() => setActiveTab('map')} className={`py-3 text-sm font-bold border-b-2 transition-colors ${activeTab === 'map' ? 'border-[#1a1c1e] text-stone-900' : 'border-transparent text-stone-500 hover:text-stone-700'}`}>
            Active Incident Map
          </button>
          <button onClick={() => setActiveTab('list')} className={`py-3 text-sm font-bold border-b-2 transition-colors ${activeTab === 'list' ? 'border-[#1a1c1e] text-stone-900' : 'border-transparent text-stone-500 hover:text-stone-700'}`}>
            Incident Queue
          </button>
          {activeIncident && (
            <button onClick={() => setActiveTab('detail')} className={`py-3 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'detail' ? 'border-[#1a1c1e] text-stone-900' : 'border-transparent text-stone-500 hover:text-stone-700'}`}>
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
              Incident {activeIncident}
            </button>
          )}
        </div>
      </div>

      <main className="flex-1 overflow-hidden flex flex-col">
        {/* ================= VIEW: MAP ================= */}
        {activeTab === 'map' && (
          <div className="flex-1 flex flex-col relative max-w-[1800px] mx-auto w-full p-4 md:p-6 gap-4">
            <div className="flex justify-between items-center bg-white p-3 rounded-xl border border-stone-200 shadow-sm">
              <div className="flex gap-2 text-xs font-bold overflow-x-auto hide-scrollbar">
                <button className="admin-button px-3 py-1.5 bg-[#1a1c1e] text-white rounded-lg">All Active</button>
                <button className="px-3 py-1.5 bg-white border border-stone-200 text-stone-600 rounded-lg hover:bg-stone-50">Weather</button>
                <button className="px-3 py-1.5 bg-white border border-stone-200 text-stone-600 rounded-lg hover:bg-stone-50">Road Closures</button>
                <button className="px-3 py-1.5 bg-white border border-stone-200 text-stone-600 rounded-lg hover:bg-stone-50">Emergencies</button>
              </div>
              <button className="shrink-0 bg-stone-900 text-white font-bold px-4 py-2 rounded-lg text-xs">+ Report Incident</button>
            </div>
            
            <div className="flex-1 bg-blue-50/50 rounded-xl border border-stone-200 relative overflow-hidden flex items-center justify-center">
              {/* GIS Map Mockup */}
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M54.627 0l.83.83v58.34l-.83.83H5.373l-.83-.83V.83l.83-.83h49.254zM53.796 2H6.204v56h47.592V2z\' fill=\'%231a3d2b\' fill-rule=\'evenodd\'/%3E%3C/svg%3E")' }}></div>
              <div className="text-4xl opacity-50 z-0">🗺️ Jharkhand GIS Security Layer</div>
              
              {/* Map Pins */}
              <div className="absolute top-1/4 left-1/4 group cursor-pointer" onClick={() => handleOpenIncident('INC-8422')}>
                <div className="w-16 h-16 bg-red-500/20 rounded-full animate-ping absolute -inset-6"></div>
                <div className="w-4 h-4 bg-red-600 rounded-full border-2 border-white shadow-md relative z-10"></div>
                <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white px-2 py-1 rounded shadow border border-red-200 text-[10px] font-bold text-red-700 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-20">INC-8422 (Critical)</div>
              </div>
              
              <div className="absolute top-1/3 right-1/4 group cursor-pointer">
                <div className="w-4 h-4 bg-amber-500 rounded-full border-2 border-white shadow-md relative z-10"></div>
                <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white px-2 py-1 rounded shadow border border-amber-200 text-[10px] font-bold text-amber-700 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-20">Road Closure (High)</div>
              </div>

              {/* Legend */}
              <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur p-3 rounded-xl border border-stone-200 shadow-sm">
                <div className="text-[10px] font-bold uppercase text-stone-500 mb-2 tracking-wider">Legend</div>
                <div className="space-y-1 text-xs font-medium text-stone-700">
                  <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full bg-red-600"></div> Critical Incident</div>
                  <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div> High Severity</div>
                  <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full bg-blue-500"></div> Information</div>
                  <div className="flex items-center gap-2 mt-2 pt-2 border-t border-stone-100"><span>🏥</span> Hospitals</div>
                  <div className="flex items-center gap-2"><span>👮</span> Police Stations</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= VIEW: LIST ================= */}
        {activeTab === 'list' && (
          <div className="flex-1 overflow-y-auto p-4 md:p-8 max-w-[1600px] mx-auto w-full">
            <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm">
              <div className="p-4 border-b border-stone-200 bg-stone-50 flex justify-between items-center">
                <div className="relative max-w-sm w-full">
                  <span className="absolute left-3 top-2 text-stone-400 text-sm">🔍</span>
                  <input type="text" placeholder="Search incidents, locations..." className="w-full pl-9 pr-4 py-2 text-sm border border-stone-300 rounded-lg focus:outline-none focus:border-[#1a1c1e] bg-white" />
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-stone-50 border-b border-stone-200">
                    <tr>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Priority</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Incident</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Area</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Type</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Started</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Status</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Assignee</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    <tr className="hover:bg-red-50/50 transition-colors bg-red-50/30 cursor-pointer" onClick={() => handleOpenIncident('INC-8422')}>
                      <td className="px-6 py-4"><span className="bg-red-100 text-red-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase">Critical</span></td>
                      <td className="px-6 py-4 font-bold text-stone-900">INC-8422</td>
                      <td className="px-6 py-4 text-stone-600">Simdega District</td>
                      <td className="px-6 py-4 text-stone-600">Heavy Rain</td>
                      <td className="px-6 py-4 text-stone-500">2h ago</td>
                      <td className="px-6 py-4"><span className="flex items-center gap-1.5 text-red-700 font-bold text-xs"><div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></div> Active</span></td>
                      <td className="px-6 py-4 text-stone-600 text-xs">SA (Admin)</td>
                    </tr>
                    <tr className="admin-row transition-colors cursor-pointer" onClick={() => handleOpenIncident('INC-8419')}>
                      <td className="px-6 py-4"><span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase">High</span></td>
                      <td className="px-6 py-4 font-bold text-stone-900">INC-8419</td>
                      <td className="px-6 py-4 text-stone-600">NH-33 Ranchi-Patna</td>
                      <td className="px-6 py-4 text-stone-600">Road Closure</td>
                      <td className="px-6 py-4 text-stone-500">4h ago</td>
                      <td className="px-6 py-4"><span className="text-amber-600 font-bold text-xs">Investigating</span></td>
                      <td className="px-6 py-4 text-stone-600 text-xs">MOD-2</td>
                    </tr>
                    <tr className="admin-row transition-colors cursor-pointer opacity-70">
                      <td className="px-6 py-4"><span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase">Info</span></td>
                      <td className="px-6 py-4 font-bold text-stone-900 line-through">INC-8392</td>
                      <td className="px-6 py-4 text-stone-600">Netarhat</td>
                      <td className="px-6 py-4 text-stone-600">Wildlife Sighting</td>
                      <td className="px-6 py-4 text-stone-500">Yesterday</td>
                      <td className="px-6 py-4"><span className="text-stone-500 font-bold text-xs">Resolved</span></td>
                      <td className="px-6 py-4 text-stone-600 text-xs">SA (Admin)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================= VIEW: DETAIL (3-COLUMN LAYOUT) ================= */}
        {activeTab === 'detail' && (
          <div className="flex-1 flex flex-col lg:flex-row overflow-hidden max-w-[1800px] mx-auto w-full">
            
            {/* Left: Incident Details & Timeline */}
            <div className="w-full lg:w-[350px] xl:w-[400px] bg-white border-r border-stone-200 flex flex-col overflow-y-auto shrink-0 custom-scrollbar">
              <div className="p-5 border-b border-stone-200 bg-red-50">
                <div className="flex justify-between items-start mb-3">
                  <span className="bg-red-200 text-red-900 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">Heavy Rain / Flood Risk</span>
                  <span className="bg-red-600 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow-sm">Critical</span>
                </div>
                <h2 className="text-xl font-bold text-red-900 mb-1">{activeIncident}</h2>
                <div className="text-sm font-medium text-red-700 mb-4">Extreme precipitation reported causing localized flooding and access issues.</div>
                
                <div className="space-y-2 text-sm bg-white p-3 rounded-lg border border-red-100 shadow-sm">
                  <div className="flex justify-between border-b border-stone-100 pb-2">
                    <span className="text-stone-500">Location:</span>
                    <span className="font-bold text-stone-900 text-right">Simdega District<br/><span className="text-xs text-stone-500 font-normal">Approx. 450 sq km affected</span></span>
                  </div>
                  <div className="flex justify-between border-b border-stone-100 pb-2">
                    <span className="text-stone-500">Source:</span>
                    <span className="font-bold text-emerald-600">Verified (IMD Data)</span>
                  </div>
                  <div className="flex justify-between pb-1">
                    <span className="text-stone-500">Status:</span>
                    <span className="font-bold text-red-600 flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></div> Active</span>
                  </div>
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-bold text-stone-900 text-sm mb-4 uppercase tracking-wider">Incident Timeline</h3>
                <div className="relative border-l-2 border-stone-200 ml-3 pl-4 space-y-5 text-xs">
                  <div className="relative">
                    <div className="absolute -left-[23px] w-3 h-3 bg-stone-300 rounded-full"></div>
                    <div className="font-bold text-stone-700">10:02 — Report Received</div>
                    <div className="text-stone-500 mt-0.5">Automated weather alert triggered.</div>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-[23px] w-3 h-3 bg-amber-400 rounded-full"></div>
                    <div className="font-bold text-amber-800">10:07 — Triaged & Escalated</div>
                    <div className="text-stone-500 mt-0.5">Admin SA escalated to CRITICAL due to active bookings in area.</div>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-[23px] w-3 h-3 bg-emerald-500 rounded-full"></div>
                    <div className="font-bold text-emerald-700">10:14 — Verified</div>
                    <div className="text-stone-500 mt-0.5">Cross-referenced with local host reports.</div>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-[23px] w-3 h-3 bg-red-500 rounded-full border-2 border-white shadow-sm animate-pulse"></div>
                    <div className="font-bold text-red-700">10:18 — Alert Published (Current)</div>
                    <div className="text-stone-600 mt-1 font-medium bg-red-50 p-2 rounded border border-red-100">Travelers in Simdega notified via In-App & SMS to avoid travel.</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Center: Evidence, Impact & Communication */}
            <div className="flex-1 bg-stone-50 flex flex-col overflow-y-auto custom-scrollbar">
              <div className="p-4 md:p-6 space-y-6">
                
                {/* Impact Assessment */}
                <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden">
                  <div className="border-b border-stone-200 p-4 bg-stone-50">
                    <h3 className="font-bold text-stone-900">Impact Assessment</h3>
                  </div>
                  <div className="p-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div className="bg-stone-50 p-3 rounded-lg border border-stone-200 text-center">
                        <div className="text-2xl font-black text-stone-900">14</div>
                        <div className="text-[10px] font-bold uppercase text-stone-500">Travelers in Area</div>
                      </div>
                      <div className="bg-stone-50 p-3 rounded-lg border border-stone-200 text-center">
                        <div className="text-2xl font-black text-stone-900">3</div>
                        <div className="text-[10px] font-bold uppercase text-stone-500">Active Bookings</div>
                      </div>
                      <div className="bg-stone-50 p-3 rounded-lg border border-stone-200 text-center">
                        <div className="text-2xl font-black text-stone-900">8</div>
                        <div className="text-[10px] font-bold uppercase text-stone-500">Hosts Affected</div>
                      </div>
                      <div className="bg-stone-50 p-3 rounded-lg border border-stone-200 text-center">
                        <div className="text-2xl font-black text-stone-900">2</div>
                        <div className="text-[10px] font-bold uppercase text-stone-500">Routes Blocked</div>
                      </div>
                    </div>
                    <div className="text-sm font-bold text-stone-700 mb-2">Affected Bookings (Action Required)</div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center p-3 bg-white border border-stone-200 rounded-lg">
                        <div>
                          <div className="font-bold text-stone-900 text-sm">BKG-8812 • Simdega Eco Camp</div>
                          <div className="text-xs text-stone-500">Check-in today • 2 Guests</div>
                        </div>
                        <button className="px-3 py-1.5 bg-white border border-stone-300 text-stone-700 text-xs font-bold rounded shadow-sm hover:bg-stone-50">Notify to Reschedule</button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* AI Safety Assistant */}
                <div className="bg-blue-50 rounded-xl border border-blue-200 shadow-sm p-4">
                  <h3 className="font-bold text-blue-900 flex items-center gap-2 mb-2"><span className="text-xl">🤖</span> Safety Operations Assistant</h3>
                  <div className="text-sm text-stone-700 space-y-2">
                    <p>Based on the IMD weather data and 2 host reports, the flooding primarily affects the southern block. <strong className="text-stone-900">Recommendation:</strong> Maintain critical alert until 18:00 IST. Do not automatically cancel bookings; instead, use the "Notify to Reschedule" workflow to contact the 14 affected travelers.</p>
                  </div>
                </div>

                {/* Evidence */}
                <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden">
                  <div className="border-b border-stone-200 p-4 bg-stone-50">
                    <h3 className="font-bold text-stone-900">Linked Evidence & Reports</h3>
                  </div>
                  <div className="p-4 flex gap-4 overflow-x-auto hide-scrollbar">
                    <div className="w-48 shrink-0 bg-stone-100 rounded-lg border border-stone-200 p-3 cursor-pointer hover:border-stone-400 transition-colors">
                      <div className="text-xs font-bold text-stone-500 mb-2">IMD Weather API</div>
                      <div className="h-24 bg-stone-200 rounded mb-2 flex items-center justify-center text-2xl">🌧️</div>
                      <div className="text-xs font-bold text-emerald-600">Verified Source</div>
                    </div>
                    <div className="w-48 shrink-0 bg-stone-100 rounded-lg border border-stone-200 p-3 cursor-pointer hover:border-stone-400 transition-colors">
                      <div className="text-xs font-bold text-stone-500 mb-2">Host Report (HST-91)</div>
                      <div className="text-xs text-stone-700 italic bg-white p-2 rounded border border-stone-200">"Main approach road from highway is waterlogged. Cars cannot pass."</div>
                      <div className="text-[10px] text-stone-400 mt-2">Received 10:12</div>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Right: Coordination & Actions */}
            <div className="w-full lg:w-[320px] xl:w-[350px] bg-white border-l border-stone-200 flex flex-col shrink-0">
              <div className="p-5 border-b border-stone-200">
                <h2 className="text-lg font-bold text-stone-900">Coordination & Actions</h2>
              </div>
              
              <div className="flex-1 overflow-y-auto p-5 custom-scrollbar space-y-6">
                
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">Communication</h3>
                  <button onClick={() => setPublishAlertModal(true)} className="w-full mb-3 bg-white border border-stone-300 text-stone-800 hover:bg-stone-50 font-bold py-2.5 rounded-lg text-sm shadow-sm transition-colors flex justify-center items-center gap-2">
                    📢 Update Public Alert
                  </button>
                  <button className="w-full bg-white border border-stone-300 text-stone-800 hover:bg-stone-50 font-bold py-2.5 rounded-lg text-sm shadow-sm transition-colors">
                    ✉️ Message Affected Hosts (8)
                  </button>
                </div>

                <div className="border-t border-stone-100 pt-5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">Internal Notes (Private)</h3>
                  <textarea 
                    rows={4} 
                    className="w-full border border-stone-300 rounded-lg p-3 text-sm focus:outline-none focus:border-stone-900 bg-stone-50 focus:bg-white"
                    placeholder="Add operational notes..."
                    defaultValue="Coordinating with local authorities. No emergency services required at this time. Monitoring road clearance."
                  />
                  <button className="mt-2 text-xs font-bold text-stone-600 bg-stone-100 hover:bg-stone-200 px-3 py-1.5 rounded transition-colors">Save Note</button>
                </div>
              </div>

              <div className="p-5 border-t border-stone-200 bg-stone-50 flex flex-col gap-3">
                <button className="w-full bg-white hover:bg-red-50 text-red-700 border border-red-200 font-bold py-2.5 rounded-lg transition-colors">
                  Escalate Incident
                </button>
                <button className="admin-button w-full bg-[#1a1c1e] hover:bg-stone-800 text-white font-bold py-3 rounded-lg shadow-sm transition-colors">
                  Resolve & Close Incident
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Publish Alert Modal */}
      {publishAlertModal && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full overflow-hidden">
            <div className="p-6 border-b bg-red-50 border-red-100 text-red-900">
              <h3 className="text-xl font-bold mb-1">Publish Safety Alert</h3>
              <p className="text-sm opacity-80">Update the public-facing alert for affected travelers and hosts.</p>
            </div>
            
            <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
              <div>
                <label className="block text-sm font-bold text-stone-700 mb-1">Audience</label>
                <select className="w-full border border-stone-300 rounded-lg p-2.5 text-sm focus:outline-none focus:border-stone-900 bg-stone-50">
                  <option>Travelers in Area & Upcoming Bookings</option>
                  <option>All Travelers (Global)</option>
                  <option>Hosts Only</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-stone-700 mb-1">Alert Title</label>
                <input type="text" className="w-full border border-stone-300 rounded-lg p-2.5 text-sm focus:outline-none focus:border-stone-900" defaultValue="Heavy Rainfall & Flooding in Simdega" />
              </div>
              <div>
                <label className="block text-sm font-bold text-stone-700 mb-1 flex justify-between">
                  Message 
                  <span className="text-blue-600 bg-blue-50 px-1.5 rounded text-[10px] uppercase flex items-center gap-1">🤖 AI Draft</span>
                </label>
                <textarea 
                  className="w-full border border-stone-300 rounded-lg p-3 text-sm focus:outline-none focus:border-stone-900 bg-blue-50/30" 
                  rows={4}
                  defaultValue="Severe weather is currently causing flooding and road closures in the Simdega District. Please avoid travel to this area until further notice. Contact your host for rescheduling options."
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-stone-700 mb-2">Channels</label>
                <div className="flex gap-4 text-sm text-stone-700">
                  <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" className="rounded text-stone-900" defaultChecked disabled /> In-App Banner</label>
                  <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" className="rounded text-stone-900" defaultChecked /> Push Notification</label>
                  <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" className="rounded text-stone-900" defaultChecked /> SMS (Critical Only)</label>
                </div>
              </div>
            </div>
            
            <div className="p-4 border-t border-stone-100 bg-stone-50 flex justify-end gap-3">
              <button 
                onClick={() => setPublishAlertModal(false)}
                className="px-5 py-2.5 text-sm font-bold text-stone-600 hover:text-stone-900 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => setPublishAlertModal(false)}
                className="px-6 py-2.5 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-sm transition-colors"
              >
                Publish Authorized Alert
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}
