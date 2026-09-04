import { useState } from 'react'

export interface AdminAuditWorkspaceProps {
  onNavigate: (href: string) => void
}

type AuditTab = 'events' | 'compliance' | 'api' | 'data-access'

export function AdminAuditWorkspace({ onNavigate }: AdminAuditWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<AuditTab>('events')
  const [activeEvent, setActiveEvent] = useState<string | null>(null)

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

  const handleOpenEvent = (id: string | null) => {
    setActiveEvent(id)
  }

  return (
    <div className="min-h-screen bg-stone-100 font-sans text-stone-900 pb-24 lg:pb-0 flex flex-col overflow-hidden">
      <TopNav />

      {/* Sub Header for Audit Workspace */}
      <div className="bg-white border-b border-stone-200 shrink-0 shadow-sm z-40">
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-serif text-stone-900 mb-0.5 flex items-center gap-2">Audit Logs & Compliance</h1>
            <p className="text-xs text-stone-500 font-medium">Track important platform activity, administrative actions, security events, and configuration changes.</p>
          </div>
          
          <div className="flex flex-col items-end gap-2">
            <div className="flex gap-4 text-xs font-bold overflow-x-auto hide-scrollbar w-full lg:w-auto">
              <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
                <span className="text-stone-400 uppercase tracking-wider text-[10px]">Events Today</span>
                <span className="text-stone-900 text-lg">12,492</span>
              </div>
              <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
                <span className="text-amber-500 uppercase tracking-wider text-[10px]">High-Risk Actions</span>
                <span className="text-amber-600 text-lg">14</span>
              </div>
              <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
                <span className="text-red-500 uppercase tracking-wider text-[10px]">Security Events</span>
                <span className="text-red-600 text-lg">2</span>
              </div>
              <div className="flex flex-col items-center px-4 shrink-0 cursor-pointer hover:bg-stone-50 rounded transition-colors" onClick={() => setActiveTab('compliance')}>
                <span className="text-emerald-500 uppercase tracking-wider text-[10px]">Compliance Alerts</span>
                <span className="text-emerald-600 text-lg">0</span>
              </div>
            </div>
          </div>
        </div>

        {/* View Toggle / Tabs */}
        {!activeEvent && (
          <div className="px-4 sm:px-6 lg:px-8 flex justify-between border-t border-stone-100 overflow-x-auto hide-scrollbar">
            <div className="flex gap-4">
              {[
                { id: 'events', label: 'Audit Logs' },
                { id: 'compliance', label: 'Compliance Overview' },
                { id: 'api', label: 'API Activity' },
                { id: 'data-access', label: 'Data Access Events' }
              ].map(tab => (
                <button 
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as AuditTab)} 
                  className={`py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${activeTab === tab.id ? 'border-[#1a1c1e] text-stone-900' : 'border-transparent text-stone-500 hover:text-stone-700'}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 py-2">
              <span className="bg-stone-200 text-stone-600 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">🟢 Integrity: Healthy</span>
            </div>
          </div>
        )}
      </div>

      <main className="flex-1 overflow-hidden flex flex-col relative">

        {/* Floating AI Assistant Callout */}
        <div className="absolute bottom-6 right-6 z-50 max-w-sm hidden md:block">
          <div className="bg-white border border-stone-200 shadow-xl rounded-2xl p-4">
            <h3 className="font-bold text-stone-900 flex items-center gap-2 mb-2"><span className="text-xl">🤖</span> Audit Assistant</h3>
            <p className="text-xs text-stone-600 mb-3">Ask for help identifying anomalies or summarizing compliance coverage.</p>
            <div className="space-y-2">
              <button className="text-[10px] text-left font-bold text-stone-700 bg-stone-50 border border-stone-200 p-2 rounded-lg hover:bg-stone-100 w-full transition-colors">"Find all permission changes made by Operations Admins today."</button>
            </div>
          </div>
        </div>

        {/* ================= VIEW: AUDIT LOGS ================= */}
        {activeTab === 'events' && !activeEvent && (
          <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 max-w-[1800px] mx-auto w-full custom-scrollbar space-y-6">
            
            <div className="flex justify-between items-center bg-white p-3 rounded-xl border border-stone-200 shadow-sm flex-col lg:flex-row gap-4">
              <div className="relative w-full lg:w-96">
                <span className="absolute left-3 top-2 text-stone-400 text-sm">🔍</span>
                <input type="text" placeholder="Search event ID, actor, target..." className="w-full pl-9 pr-4 py-2 text-sm border border-stone-300 rounded-lg focus:outline-none focus:border-[#1a1c1e] bg-white" />
              </div>
              <div className="flex gap-2 w-full lg:w-auto overflow-x-auto hide-scrollbar">
                <select className="bg-white border border-stone-300 rounded-lg text-xs font-bold py-2 px-3 outline-none shrink-0">
                  <option>Last 7 Days</option>
                  <option>Today</option>
                  <option>Last 30 Days</option>
                </select>
                <select className="bg-white border border-stone-300 rounded-lg text-xs font-bold py-2 px-3 outline-none shrink-0">
                  <option>All Modules</option>
                  <option>Authentication</option>
                  <option>Configuration</option>
                  <option>Data</option>
                  <option>Authorization</option>
                  <option>Bookings</option>
                </select>
                <select className="bg-white border border-stone-300 rounded-lg text-xs font-bold py-2 px-3 outline-none shrink-0">
                  <option>All Severities</option>
                  <option>Critical</option>
                  <option>High</option>
                  <option>Warning</option>
                </select>
                <button className="bg-stone-200 text-stone-700 hover:bg-stone-300 font-bold px-3 py-2 rounded-lg text-xs transition-colors shrink-0 flex items-center gap-2">
                  <span>⬇️</span> Export
                </button>
              </div>
            </div>

            <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-stone-50 border-b border-stone-200">
                    <tr>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Timestamp</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Severity</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Actor</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Action</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Module</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Target</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {/* Critical Event */}
                    <tr className="hover:bg-red-50/30 transition-colors cursor-pointer bg-red-50/10 border-l-2 border-l-red-500" onClick={() => handleOpenEvent('EVT-78902')}>
                      <td className="px-5 py-4 text-xs font-mono text-stone-500">2026-08-27 10:14:22</td>
                      <td className="px-5 py-4"><span className="bg-red-100 text-red-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-red-200">Critical</span></td>
                      <td className="px-5 py-4">
                        <div className="font-bold text-stone-900">Unknown IP</div>
                        <div className="text-[10px] text-stone-500 font-mono">192.168.1.104</div>
                      </td>
                      <td className="px-5 py-4 font-bold text-stone-700 text-xs">Repeated Failed Login</td>
                      <td className="px-5 py-4 text-stone-600 text-xs">Authentication</td>
                      <td className="px-5 py-4 text-stone-600 text-xs font-mono">super@yatren.com</td>
                      <td className="px-5 py-4"><span className="bg-stone-200 text-stone-700 px-2 py-0.5 rounded font-bold text-[10px] uppercase">Blocked</span></td>
                    </tr>

                    {/* High Ticket - Configuration */}
                    <tr className="hover:bg-amber-50/30 transition-colors cursor-pointer bg-amber-50/10 border-l-2 border-l-amber-500" onClick={() => handleOpenEvent('EVT-78901')}>
                      <td className="px-5 py-4 text-xs font-mono text-stone-500">2026-08-27 09:45:10</td>
                      <td className="px-5 py-4"><span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-amber-200">High</span></td>
                      <td className="px-5 py-4">
                        <div className="font-bold text-stone-900">Me (SA)</div>
                        <div className="text-[10px] text-stone-500">Super Admin</div>
                      </td>
                      <td className="px-5 py-4 font-bold text-stone-700 text-xs">Permission Changed</td>
                      <td className="px-5 py-4 text-stone-600 text-xs">Authorization</td>
                      <td className="px-5 py-4 text-stone-600 text-xs font-mono">Role: Finance Admin</td>
                      <td className="px-5 py-4"><span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase">Successful</span></td>
                    </tr>
                    
                    {/* Informational - Booking */}
                    <tr className="admin-row transition-colors cursor-pointer border-l-2 border-l-transparent">
                      <td className="px-5 py-4 text-xs font-mono text-stone-500">2026-08-27 09:12:44</td>
                      <td className="px-5 py-4"><span className="bg-stone-200 text-stone-600 px-2 py-0.5 rounded font-bold text-[10px] uppercase">Info</span></td>
                      <td className="px-5 py-4">
                        <div className="font-bold text-stone-900">System</div>
                        <div className="text-[10px] text-stone-500">Cron Service</div>
                      </td>
                      <td className="px-5 py-4 font-bold text-stone-700 text-xs">Booking Confirmed</td>
                      <td className="px-5 py-4 text-stone-600 text-xs">Bookings</td>
                      <td className="px-5 py-4 text-stone-600 text-xs font-mono">Booking: BK-483</td>
                      <td className="px-5 py-4"><span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase">Successful</span></td>
                    </tr>
                    
                    {/* Warning - Data Export */}
                    <tr className="admin-row transition-colors cursor-pointer border-l-2 border-l-transparent" onClick={() => handleOpenEvent('EVT-78899')}>
                      <td className="px-5 py-4 text-xs font-mono text-stone-500">2026-08-26 16:30:00</td>
                      <td className="px-5 py-4"><span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-amber-200">Warning</span></td>
                      <td className="px-5 py-4">
                        <div className="font-bold text-stone-900">R. Singh</div>
                        <div className="text-[10px] text-stone-500">Finance Admin</div>
                      </td>
                      <td className="px-5 py-4 font-bold text-stone-700 text-xs">Data Export Generated</td>
                      <td className="px-5 py-4 text-stone-600 text-xs">Data</td>
                      <td className="px-5 py-4 text-stone-600 text-xs font-mono">Dataset: Payouts_Q3</td>
                      <td className="px-5 py-4"><span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase">Successful</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* ================= VIEW: EVENT DETAIL ================= */}
        {activeEvent === 'EVT-78901' && (
          <div className="flex-1 flex flex-col lg:flex-row overflow-hidden max-w-[1800px] mx-auto w-full">
            
            {/* LEFT: Context */}
            <div className="w-full lg:w-[380px] bg-stone-50 border-r border-stone-200 flex flex-col shrink-0 custom-scrollbar overflow-y-auto">
              <div className="p-4 border-b border-stone-200 flex items-center justify-between sticky top-0 bg-stone-50 z-10">
                <button onClick={() => setActiveEvent(null)} className="text-stone-600 hover:text-stone-900 font-bold text-xs flex items-center gap-1">← Back to Logs</button>
                <div className="text-[10px] font-mono font-bold text-stone-500 bg-stone-200 px-2 py-0.5 rounded">{activeEvent}</div>
              </div>

              <div className="p-5 border-b border-stone-200 bg-white">
                <div className="mb-4">
                  <h2 className="text-lg font-serif text-stone-900 mb-1">Permission Changed</h2>
                  <div className="flex gap-2 items-center mt-2">
                    <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-amber-200">High Risk Action</span>
                    <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-emerald-200">Successful</span>
                  </div>
                </div>
                
                <div className="text-sm font-mono text-stone-500 mt-4 mb-1">2026-08-27 09:45:10 UTC</div>
                <div className="text-xs text-stone-400">Recorded by AuthZ Service</div>
              </div>

              <div className="p-5 border-b border-stone-200">
                <h3 className="font-bold text-stone-900 text-sm mb-3 text-[10px] uppercase tracking-wider text-stone-500">Actor</h3>
                <div className="bg-white border border-stone-200 rounded-lg p-3 shadow-sm">
                  <div className="font-bold text-stone-900 text-sm">Me (SA)</div>
                  <div className="text-[10px] text-stone-500">super@yatren.com</div>
                  <div className="mt-2 text-xs font-bold text-stone-700 bg-stone-100 inline-block px-2 py-0.5 rounded">Role at time: Super Admin</div>
                  <div className="mt-3 text-[10px] font-mono text-stone-500 border-t border-stone-100 pt-2">IP: 192.168.1.50 (Internal Network)</div>
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-bold text-stone-900 text-sm mb-3 text-[10px] uppercase tracking-wider text-stone-500">Target</h3>
                <div className="bg-white border border-stone-200 rounded-lg p-3 shadow-sm cursor-pointer hover:border-stone-300 transition-colors">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500">System Role</span>
                    <span className="text-[10px] font-mono text-stone-400">ROLE-FINANCE</span>
                  </div>
                  <div className="font-bold text-stone-900 text-xs">Finance Admin</div>
                </div>
              </div>
            </div>

            {/* RIGHT: Detail & Delta */}
            <div className="flex-1 bg-white flex flex-col min-w-0 overflow-y-auto custom-scrollbar p-6 lg:p-10 space-y-8">
              
              <div>
                <h2 className="text-xl font-serif text-stone-900 border-b border-stone-200 pb-2 mb-6">Configuration Changes</h2>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-stone-50 border border-stone-200 rounded-xl overflow-hidden">
                    <div className="bg-stone-200 p-3 font-bold text-xs text-stone-600 uppercase tracking-wider">Previous State</div>
                    <div className="p-4">
                      <ul className="text-sm font-mono text-stone-600 space-y-2">
                        <li>"module.payments.view": true</li>
                        <li>"module.payments.edit": true</li>
                        <li>"module.refunds.approve": false</li>
                      </ul>
                    </div>
                  </div>
                  
                  <div className="bg-emerald-50/30 border border-emerald-200 rounded-xl overflow-hidden">
                    <div className="bg-emerald-100 p-3 font-bold text-xs text-emerald-800 uppercase tracking-wider">New State</div>
                    <div className="p-4">
                      <ul className="text-sm font-mono text-stone-600 space-y-2">
                        <li>"module.payments.view": true</li>
                        <li>"module.payments.edit": true</li>
                        <li className="bg-emerald-100 text-emerald-900 px-1 py-0.5 font-bold rounded">"module.refunds.approve": true</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 shadow-sm">
                 <h3 className="font-bold text-amber-900 mb-2 flex items-center gap-2"><span>🛡️</span> Justification & Context</h3>
                 <p className="text-sm text-amber-800 italic">"Granted refund approval rights to Finance Admin role to streamline payment operations, confirmed via JIRA-402."</p>
                 <div className="mt-4 pt-4 border-t border-amber-200/50 flex justify-between items-center text-xs text-amber-700/70 font-mono">
                   <span>Confirmed via MFA</span>
                   <span>Trace ID: TRC-990-12A</span>
                 </div>
              </div>

            </div>
          </div>
        )}

      </main>
    </div>
  )
}
