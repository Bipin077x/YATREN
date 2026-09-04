import { useState } from 'react'

export interface AdminPrivacyWorkspaceProps {
  onNavigate: (href: string) => void
}

type PrivacyTab = 'overview' | 'requests' | 'policies' | 'consent' | 'retention'

export function AdminPrivacyWorkspace({ onNavigate }: AdminPrivacyWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<PrivacyTab>('overview')
  const [activeRequest, setActiveRequest] = useState<string | null>(null)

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

  const handleOpenRequest = (id: string | null) => {
    setActiveRequest(id)
  }

  return (
    <div className="min-h-screen bg-stone-100 font-sans text-stone-900 pb-24 lg:pb-0 flex flex-col overflow-hidden">
      <TopNav />

      {/* Sub Header for Privacy */}
      <div className="bg-white border-b border-stone-200 shrink-0 shadow-sm z-40">
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-serif text-stone-900 mb-0.5 flex items-center gap-2">Legal, Privacy & Consent</h1>
            <p className="text-xs text-stone-500 font-medium">Manage policies, privacy controls, data rights, and legal governance.</p>
          </div>
          
          <div className="flex flex-col items-end gap-2">
            <div className="flex gap-4 text-xs font-bold overflow-x-auto hide-scrollbar w-full lg:w-auto">
              <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
                <span className="text-stone-400 uppercase tracking-wider text-[10px]">Open Data Requests</span>
                <span className="text-stone-900 text-lg font-mono">24</span>
              </div>
              <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
                <span className="text-amber-500 uppercase tracking-wider text-[10px]">Pending Policy Reviews</span>
                <span className="text-amber-600 text-lg font-mono">2</span>
              </div>
              <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
                <span className="text-stone-400 uppercase tracking-wider text-[10px]">Active Legal Holds</span>
                <span className="text-stone-900 text-lg font-mono">1</span>
              </div>
              <div className="flex flex-col items-center px-4 shrink-0">
                <span className="text-emerald-500 uppercase tracking-wider text-[10px]">Open Incidents</span>
                <span className="text-emerald-600 text-lg font-mono">0</span>
              </div>
            </div>
          </div>
        </div>

        {/* View Toggle / Tabs */}
        {!activeRequest && (
          <div className="px-4 sm:px-6 lg:px-8 flex justify-between border-t border-stone-100 overflow-x-auto hide-scrollbar">
            <div className="flex gap-4">
              {[
                { id: 'overview', label: 'Privacy Overview' },
                { id: 'requests', label: 'Data Rights Requests' },
                { id: 'policies', label: 'Policies & Legal Documents' },
                { id: 'consent', label: 'Consent Records' },
                { id: 'retention', label: 'Retention & Holds' }
              ].map(tab => (
                <button 
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as PrivacyTab)} 
                  className={`py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${activeTab === tab.id ? 'border-[#1a1c1e] text-stone-900' : 'border-transparent text-stone-500 hover:text-stone-700'}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 py-2">
              <button className="admin-button bg-[#1a1c1e] text-white px-4 py-1.5 rounded text-xs font-bold shadow-sm hover:bg-stone-800 transition-colors">
                Export Privacy Report
              </button>
            </div>
          </div>
        )}
      </div>

      <main className="flex-1 overflow-hidden flex flex-col relative">

        {/* ================= VIEW: OVERVIEW ================= */}
        {activeTab === 'overview' && !activeRequest && (
          <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 max-w-[1800px] mx-auto w-full custom-scrollbar space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl p-5 shadow-sm">
                <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-2">Data Requests (30d)</div>
                <div className="text-2xl font-bold text-stone-900 font-mono">142</div>
                <div className="text-[10px] text-stone-500 mt-1">112 Access, 30 Deletion</div>
              </div>
              <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl p-5 shadow-sm">
                <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-2">Avg Request Completion Time</div>
                <div className="text-2xl font-bold text-stone-900 font-mono">4.2 Days</div>
                <div className="text-[10px] text-emerald-600 font-bold mt-1">Within Policy Target (14d)</div>
              </div>
              <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl p-5 shadow-sm">
                <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-2">Consent Withdrawal Rate</div>
                <div className="text-2xl font-bold text-stone-900 font-mono">2.1%</div>
                <div className="text-[10px] text-stone-500 mt-1">Primarily Marketing Opt-Outs</div>
              </div>
              <div className="bg-white border border-emerald-200 rounded-xl p-5 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 h-full w-2 bg-emerald-500"></div>
                <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-2">Open Privacy Incidents</div>
                <div className="text-2xl font-bold text-emerald-800 font-mono">0</div>
                <div className="text-[10px] text-emerald-700 font-bold mt-1">Queue Clear</div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm flex flex-col">
                <div className="p-4 border-b border-stone-200 bg-stone-50">
                  <h3 className="font-bold text-stone-900">Data Minimization Review</h3>
                </div>
                <div className="p-5 flex-1 space-y-4">
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-amber-700 text-lg">⚠️</span>
                      <span className="font-bold text-stone-900 text-sm">Potential Excessive Data Access</span>
                    </div>
                    <p className="text-xs text-stone-600 mb-2">The Marketing Analytics integration is currently receiving full location coordinates instead of District/State aggregates.</p>
                    <button className="text-[10px] bg-white border border-stone-300 text-stone-700 font-bold px-3 py-1.5 rounded hover:bg-stone-50">Initiate Data Scope Review</button>
                  </div>
                  <div className="bg-stone-50 border border-stone-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-stone-500 text-lg">📊</span>
                      <span className="font-bold text-stone-900 text-sm">AI Conversation Retention</span>
                    </div>
                    <p className="text-xs text-stone-600">Traveler Trip Planner AI conversations are being correctly purged after 90 days according to the retention policy.</p>
                  </div>
                </div>
              </div>

              <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm">
                <div className="p-4 border-b border-stone-200 bg-stone-50 flex justify-between items-center">
                  <h3 className="font-bold text-stone-900">Pending Legal Reviews</h3>
                  <button className="text-[10px] text-stone-500 font-bold uppercase tracking-wider hover:text-stone-900">View Queue</button>
                </div>
                <div className="divide-y divide-stone-100">
                  <div className="p-4 hover:bg-stone-50 transition-colors cursor-pointer">
                    <div className="flex justify-between items-start mb-1">
                      <div className="flex items-center gap-2">
                        <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-amber-200">Legal Review</span>
                        <span className="text-xs font-bold text-stone-900">Host Terms of Service (v4.1)</span>
                      </div>
                    </div>
                    <p className="text-xs text-stone-600 mt-1">Minor updates to dispute arbitration clauses regarding damaged goods from artisans.</p>
                    <div className="text-[10px] text-stone-400 font-mono mt-2 flex gap-4">
                      <span>Owner: Legal Team</span>
                      <span>Affected: Hosts & Artisans</span>
                    </div>
                  </div>
                  <div className="p-4 hover:bg-stone-50 transition-colors cursor-pointer">
                    <div className="flex justify-between items-start mb-1">
                      <div className="flex items-center gap-2">
                        <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-amber-200">Legal Review</span>
                        <span className="text-xs font-bold text-stone-900">Data Sharing Agreement: Razorpay</span>
                      </div>
                    </div>
                    <p className="text-xs text-stone-600 mt-1">Annual review of payment processor data sharing agreement and processor status.</p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* ================= VIEW: DATA RIGHTS REQUESTS ================= */}
        {activeTab === 'requests' && !activeRequest && (
          <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 max-w-[1800px] mx-auto w-full custom-scrollbar space-y-6">
            
            <div className="flex justify-between items-center bg-white p-3 rounded-xl border border-stone-200 shadow-sm flex-col lg:flex-row gap-4">
              <div className="relative w-full lg:w-96">
                <span className="absolute left-3 top-2 text-stone-400 text-sm">🔍</span>
                <input type="text" placeholder="Search by User ID, Request ID, or type..." className="w-full pl-9 pr-4 py-2 text-sm border border-stone-300 rounded-lg focus:outline-none focus:border-[#1a1c1e] bg-white" />
              </div>
              <div className="flex gap-2 w-full lg:w-auto overflow-x-auto hide-scrollbar">
                <select className="bg-white border border-stone-300 rounded-lg text-xs font-bold py-2 px-3 outline-none shrink-0">
                  <option>Type: All Requests</option>
                  <option>Type: Deletion (Right to be Forgotten)</option>
                  <option>Type: Access (Export)</option>
                  <option>Type: Correction</option>
                </select>
                <select className="bg-white border border-stone-300 rounded-lg text-xs font-bold py-2 px-3 outline-none shrink-0">
                  <option>Status: Open</option>
                  <option>Status: Identity Verification</option>
                  <option>Status: Completed</option>
                </select>
              </div>
            </div>

            <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-stone-50 border-b border-stone-200">
                    <tr>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Request ID</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">User</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Request Type</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Status</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Due Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    
                    {/* Deletion Request - Open */}
                    <tr className="hover:bg-amber-50/30 transition-colors cursor-pointer border-l-2 border-l-amber-500 bg-amber-50/10" onClick={() => handleOpenRequest('REQ-DEL-10492')}>
                      <td className="px-5 py-4 text-xs font-mono font-bold text-stone-600">REQ-DEL-10492</td>
                      <td className="px-5 py-4">
                        <div className="font-bold text-stone-900">USR-5910</div>
                        <div className="text-[10px] text-stone-500">Traveler</div>
                      </td>
                      <td className="px-5 py-4 font-bold text-stone-700 text-xs">Account & Data Deletion</td>
                      <td className="px-5 py-4"><span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-amber-200">Review Pending</span></td>
                      <td className="px-5 py-4 text-stone-900 text-xs font-bold">In 3 Days</td>
                    </tr>
                    
                    {/* Export Request - Verification */}
                    <tr className="admin-row transition-colors cursor-pointer border-l-2 border-l-transparent">
                      <td className="px-5 py-4 text-xs font-mono font-bold text-stone-600">REQ-EXP-10493</td>
                      <td className="px-5 py-4">
                        <div className="font-bold text-stone-900">USR-2281</div>
                        <div className="text-[10px] text-stone-500">Host</div>
                      </td>
                      <td className="px-5 py-4 font-bold text-stone-700 text-xs">Data Access (Export)</td>
                      <td className="px-5 py-4"><span className="bg-stone-100 text-stone-600 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-stone-300">Identity Verification</span></td>
                      <td className="px-5 py-4 text-stone-600 text-xs font-mono">Sep 10, 2026</td>
                    </tr>

                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* ================= VIEW: REQUEST WORKFLOW ================= */}
        {activeRequest === 'REQ-DEL-10492' && (
          <div className="flex-1 flex flex-col lg:flex-row overflow-hidden max-w-[1800px] mx-auto w-full">
            
            {/* LEFT: Editor */}
            <div className="flex-1 bg-white flex flex-col min-w-0 overflow-y-auto custom-scrollbar p-6 lg:p-10 border-r border-stone-200">
              
              <div className="mb-6 pb-4 border-b border-stone-200">
                <button onClick={() => setActiveRequest(null)} className="text-stone-500 hover:text-stone-900 font-bold text-xs mb-4 flex items-center gap-1">← Back to Requests</button>
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-2xl font-serif text-stone-900 mb-1 flex items-center gap-2">Data Deletion Request</h2>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono bg-stone-100 text-stone-600 px-2 py-0.5 rounded border border-stone-200">REQ-DEL-10492</span>
                      <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-emerald-200">Identity Verified</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="admin-button bg-[#1a1c1e] text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-stone-800 transition-colors">Authorize Deletion</button>
                  </div>
                </div>
              </div>

              <div className="space-y-8 max-w-3xl">
                
                {/* Deletion Eligibility Checks */}
                <div>
                  <h3 className="font-bold text-stone-900 text-sm border-b border-stone-100 pb-2 mb-3">Eligibility & Dependencies</h3>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between bg-stone-50 border border-stone-200 rounded p-3">
                      <div className="flex items-center gap-2">
                        <span className="text-emerald-600">✅</span>
                        <span className="text-sm font-bold text-stone-900">Legal Holds</span>
                      </div>
                      <span className="text-xs text-stone-500 font-mono">No active holds found.</span>
                    </div>
                    
                    <div className="flex items-center justify-between bg-stone-50 border border-stone-200 rounded p-3">
                      <div className="flex items-center gap-2">
                        <span className="text-emerald-600">✅</span>
                        <span className="text-sm font-bold text-stone-900">Open Transactions</span>
                      </div>
                      <span className="text-xs text-stone-500 font-mono">No future bookings or pending payouts.</span>
                    </div>

                    <div className="flex items-center justify-between bg-stone-50 border border-stone-200 rounded p-3">
                      <div className="flex items-center gap-2">
                        <span className="text-stone-500">ℹ️</span>
                        <span className="text-sm font-bold text-stone-900">Financial Retention (Exceptions)</span>
                      </div>
                      <span className="text-xs text-stone-500 font-mono">Tax documents retained for 7 years.</span>
                    </div>
                  </div>
                </div>

                {/* Deletion Scope Warning */}
                <div className="bg-red-50 border border-red-200 rounded-lg p-5">
                  <h3 className="font-bold text-red-900 text-sm mb-3 flex items-center gap-2">
                    <span>⚠️</span> Data Deletion Scope
                  </h3>
                  <div className="text-sm text-red-800 space-y-3">
                    <p>Authorizing this request will permanently delete:</p>
                    <ul className="list-disc pl-5 font-bold">
                      <li>User Profile (USR-5910)</li>
                      <li>Saved Trip Plans (3)</li>
                      <li>AI Conversation History</li>
                      <li>Marketing & Support Records</li>
                    </ul>
                    <p className="text-xs mt-4 opacity-80">This action cannot be undone. Historical financial transactions will be fully anonymized and retained only for regulatory compliance.</p>
                  </div>
                </div>

              </div>
            </div>

            {/* RIGHT: Timeline & Audit */}
            <div className="w-full lg:w-[380px] bg-stone-50 flex flex-col shrink-0 custom-scrollbar overflow-y-auto border-l border-stone-200 p-6">
              
              <h3 className="font-bold text-stone-900 text-sm mb-4 uppercase tracking-wider text-[10px] text-stone-500">Request Timeline</h3>
              <div className="border-l-2 border-stone-200 ml-2 pl-4 space-y-6 relative">
                
                <div className="relative">
                  <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 bg-white rounded-full border-2 border-stone-300"></div>
                  <div className="text-xs font-bold text-stone-500">Processed (Pending)</div>
                </div>

                <div className="relative">
                  <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-stone-50"></div>
                  <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider">Aug 27, 2026</div>
                  <div className="text-xs font-bold text-stone-900 mt-0.5">Identity Verification Completed</div>
                  <div className="text-[10px] text-stone-500">Verified via Email OTP & Support Check</div>
                </div>

                <div className="relative">
                  <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 bg-stone-500 rounded-full border-2 border-stone-50"></div>
                  <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider">Aug 26, 2026</div>
                  <div className="text-xs font-bold text-stone-900 mt-0.5">Request Received</div>
                  <div className="text-[10px] text-stone-500">Submitted via Privacy Portal</div>
                </div>

              </div>

              <div className="mt-12 bg-white border border-stone-200 rounded p-4 text-center">
                <h4 className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-2">Request Deadline</h4>
                <div className="text-lg font-mono font-bold text-stone-900">Sep 25, 2026</div>
                <div className="text-xs text-stone-500 mt-1">(30 Day Standard Limit)</div>
              </div>
            </div>
            
          </div>
        )}

      </main>
    </div>
  )
}
