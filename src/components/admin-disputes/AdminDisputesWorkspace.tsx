import { useState, useEffect } from 'react'

export interface AdminDisputesWorkspaceProps {
  onNavigate: (href: string) => void
}

type DisputeTab = 'active' | 'appeals' | 'resolved' | 'analytics'

export function AdminDisputesWorkspace({ onNavigate }: AdminDisputesWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<DisputeTab>('active')
  const [activeDispute, setActiveDispute] = useState<string | null>(null)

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
        <div className="w-8 h-8 bg-emerald-700 text-white rounded-full flex items-center justify-center font-bold text-xs">DO</div>
      </div>
    </header>
  )

  const handleOpenDispute = (id: string | null) => {
    setActiveDispute(id)
  }

  return (
    <div className="min-h-screen bg-stone-100 font-sans text-stone-900 pb-24 lg:pb-0 flex flex-col overflow-hidden">
      <TopNav />

      {/* Sub Header for Disputes Workspace */}
      <div className="bg-white border-b border-stone-200 shrink-0 shadow-sm z-40">
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-serif text-stone-900 mb-0.5 flex items-center gap-2">Dispute Resolution</h1>
            <p className="text-xs text-stone-500 font-medium">Review disputes, evaluate evidence, communicate with parties, and record fair resolutions.</p>
          </div>
          
          <div className="flex flex-col items-end gap-2">
            <div className="flex gap-4 text-xs font-bold overflow-x-auto hide-scrollbar w-full lg:w-auto">
              <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
                <span className="text-stone-400 uppercase tracking-wider text-[10px]">Open Disputes</span>
                <span className="text-stone-900 text-lg">34</span>
              </div>
              <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
                <span className="text-amber-500 uppercase tracking-wider text-[10px]">Awaiting Response</span>
                <span className="text-amber-600 text-lg">12</span>
              </div>
              <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
                <span className="text-red-500 uppercase tracking-wider text-[10px]">High Priority</span>
                <span className="text-red-600 text-lg">3</span>
              </div>
              <div className="flex flex-col items-center px-4 shrink-0">
                <span className="text-emerald-500 uppercase tracking-wider text-[10px]">Resolved (7d)</span>
                <span className="text-emerald-600 text-lg">89</span>
              </div>
            </div>
          </div>
        </div>

        {/* View Toggle / Tabs */}
        {!activeDispute && (
          <div className="px-4 sm:px-6 lg:px-8 flex justify-between border-t border-stone-100 overflow-x-auto hide-scrollbar">
            <div className="flex gap-4">
              {[
                { id: 'active', label: 'Active Disputes' },
                { id: 'appeals', label: 'Appeals (4)' },
                { id: 'resolved', label: 'Resolved' },
                { id: 'analytics', label: 'Dispute Intelligence' }
              ].map(tab => (
                <button 
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as DisputeTab)} 
                  className={`py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${activeTab === tab.id ? 'border-[#1a1c1e] text-stone-900' : 'border-transparent text-stone-500 hover:text-stone-700'}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <main className="flex-1 overflow-hidden flex flex-col relative">

        {/* Floating AI Assistant Callout */}
        <div className="absolute bottom-6 right-6 z-50 max-w-sm hidden md:block">
          <div className="bg-white border border-stone-200 shadow-xl rounded-2xl p-4">
            <h3 className="font-bold text-stone-900 flex items-center gap-2 mb-2"><span className="text-xl">🤖</span> Dispute Assistant</h3>
            <p className="text-xs text-stone-600 mb-3">Ask for help summarizing evidence or comparing statements.</p>
            <div className="space-y-2">
              <button className="text-[10px] text-left font-bold text-stone-700 bg-stone-50 border border-stone-200 p-2 rounded-lg hover:bg-stone-100 w-full transition-colors">"Summarize contradictions between claimant and respondent."</button>
              <button className="text-[10px] text-left font-bold text-stone-700 bg-stone-50 border border-stone-200 p-2 rounded-lg hover:bg-stone-100 w-full transition-colors">"Draft an evidence request for the missing photos."</button>
            </div>
          </div>
        </div>

        {/* ================= VIEW: ACTIVE DISPUTES ================= */}
        {activeTab === 'active' && !activeDispute && (
          <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto w-full custom-scrollbar space-y-6">
            
            <div className="flex justify-between items-center bg-white p-3 rounded-xl border border-stone-200 shadow-sm flex-col md:flex-row gap-4">
              <div className="relative w-full md:w-96">
                <span className="absolute left-3 top-2 text-stone-400 text-sm">🔍</span>
                <input type="text" placeholder="Search dispute ID, booking, user..." className="w-full pl-9 pr-4 py-2 text-sm border border-stone-300 rounded-lg focus:outline-none focus:border-[#1a1c1e] bg-white" />
              </div>
              <div className="flex gap-2 w-full md:w-auto">
                <select className="bg-white border border-stone-300 rounded-lg text-xs font-bold py-2 px-3 outline-none flex-1 md:flex-none">
                  <option>All Status</option>
                  <option>Under Review</option>
                  <option>Awaiting Evidence</option>
                  <option>Decision Pending</option>
                </select>
                <select className="bg-white border border-stone-300 rounded-lg text-xs font-bold py-2 px-3 outline-none flex-1 md:flex-none">
                  <option>All Categories</option>
                  <option>Cancellation</option>
                  <option>Experience Quality</option>
                  <option>Marketplace</option>
                </select>
              </div>
            </div>

            <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-stone-50 border-b border-stone-200">
                    <tr>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Priority</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Dispute</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Parties</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Category</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px] text-right">Amount</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px] text-center">Status</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Assignee</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {/* High Ticket */}
                    <tr className="hover:bg-amber-50/30 transition-colors cursor-pointer bg-amber-50/10" onClick={() => handleOpenDispute('DSP-9275')}>
                      <td className="px-6 py-4"><span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-amber-200">High</span></td>
                      <td className="px-6 py-4">
                        <div className="font-bold text-stone-900">Extenuating Cancellation Refund</div>
                        <div className="text-[10px] font-mono text-stone-500">DSP-9275</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-bold text-stone-900">Traveler vs Host</div>
                        <div className="text-[10px] text-stone-500">Booking: BK-482</div>
                      </td>
                      <td className="px-6 py-4 text-stone-600 text-xs">Cancellation</td>
                      <td className="px-6 py-4 text-right text-stone-900 font-bold font-mono">₹4,500</td>
                      <td className="px-6 py-4 text-center"><span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-amber-200">Awaiting Evidence</span></td>
                      <td className="px-6 py-4 text-stone-600 text-xs">Me (DO)</td>
                    </tr>

                    {/* Medium Ticket */}
                    <tr className="admin-row transition-colors cursor-pointer" onClick={() => handleOpenDispute('DSP-9240')}>
                      <td className="px-6 py-4"><span className="bg-stone-200 text-stone-700 px-2 py-0.5 rounded font-bold text-[10px] uppercase">Medium</span></td>
                      <td className="px-6 py-4">
                        <div className="font-bold text-stone-900">Item not as described (Dhokra Art)</div>
                        <div className="text-[10px] font-mono text-stone-500">DSP-9240</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-bold text-stone-900">Buyer vs Seller</div>
                        <div className="text-[10px] text-stone-500">Order: ORD-811</div>
                      </td>
                      <td className="px-6 py-4 text-stone-600 text-xs">Marketplace</td>
                      <td className="px-6 py-4 text-right text-stone-900 font-bold font-mono">₹1,200</td>
                      <td className="px-6 py-4 text-center"><span className="bg-stone-100 text-stone-600 border border-stone-200 px-2 py-0.5 rounded font-bold text-[10px] uppercase">Under Review</span></td>
                      <td className="px-6 py-4 text-stone-600 text-xs">M. Sharma</td>
                    </tr>
                    
                    {/* Decision Pending */}
                    <tr className="hover:bg-blue-50/30 transition-colors cursor-pointer bg-blue-50/10" onClick={() => handleOpenDispute('DSP-9190')}>
                      <td className="px-6 py-4"><span className="bg-stone-200 text-stone-700 px-2 py-0.5 rounded font-bold text-[10px] uppercase">Medium</span></td>
                      <td className="px-6 py-4">
                        <div className="font-bold text-stone-900">Host No-Show Claim</div>
                        <div className="text-[10px] font-mono text-stone-500">DSP-9190</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-bold text-stone-900">Traveler vs Host</div>
                        <div className="text-[10px] text-stone-500">Booking: BK-190</div>
                      </td>
                      <td className="px-6 py-4 text-stone-600 text-xs">No-Show</td>
                      <td className="px-6 py-4 text-right text-stone-900 font-bold font-mono">₹2,800</td>
                      <td className="px-6 py-4 text-center"><span className="bg-blue-100 text-blue-800 border border-blue-200 px-2 py-0.5 rounded font-bold text-[10px] uppercase">Decision Pending</span></td>
                      <td className="px-6 py-4 text-stone-600 text-xs">Me (DO)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* ================= VIEW: DISPUTE DETAIL ================= */}
        {activeDispute && (
          <div className="flex-1 flex flex-col lg:flex-row overflow-hidden max-w-[1800px] mx-auto w-full">
            
            {/* LEFT: Case Summary & Parties */}
            <div className="w-full lg:w-[320px] bg-stone-50 border-r border-stone-200 flex flex-col shrink-0 custom-scrollbar overflow-y-auto">
              <div className="p-4 border-b border-stone-200 flex items-center justify-between sticky top-0 bg-stone-50 z-10">
                <button onClick={() => setActiveDispute(null)} className="text-stone-600 hover:text-stone-900 font-bold text-xs flex items-center gap-1">← Back to Queue</button>
                <div className="text-[10px] font-mono font-bold text-stone-500 bg-stone-200 px-2 py-0.5 rounded">{activeDispute}</div>
              </div>

              <div className="p-5 border-b border-stone-200 bg-white">
                <div className="mb-4">
                  <h2 className="text-lg font-serif text-stone-900 mb-1">Extenuating Cancellation Refund</h2>
                  <div className="flex gap-2 items-center">
                    <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-amber-200">High</span>
                    <span className="text-xs text-stone-500">Cancellation Dispute</span>
                  </div>
                </div>

                <div className="flex justify-between items-center bg-stone-50 p-3 rounded-lg border border-stone-200">
                  <span className="text-xs font-bold text-stone-600">Amount at Stake</span>
                  <span className="font-mono font-bold text-lg text-stone-900">₹4,500</span>
                </div>
              </div>

              <div className="p-5 border-b border-stone-200">
                <h3 className="font-bold text-stone-900 text-sm mb-3">Claimant</h3>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-emerald-700 text-white rounded-full flex items-center justify-center font-bold text-xs">RJ</div>
                  <div>
                    <div className="font-bold text-stone-900 text-sm">R. Jain</div>
                    <div className="text-[10px] text-stone-500">Verified Traveler</div>
                  </div>
                </div>
                <button className="w-full bg-white border border-stone-300 text-stone-800 hover:bg-stone-50 font-bold py-1.5 rounded text-xs shadow-sm transition-colors">Message Claimant</button>
              </div>

              <div className="p-5 border-b border-stone-200">
                <h3 className="font-bold text-stone-900 text-sm mb-3">Respondent</h3>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-amber-700 text-white rounded-full flex items-center justify-center font-bold text-xs">HM</div>
                  <div>
                    <div className="font-bold text-stone-900 text-sm">H. Munda</div>
                    <div className="text-[10px] text-stone-500">Verified Host</div>
                  </div>
                </div>
                <button className="w-full bg-white border border-stone-300 text-stone-800 hover:bg-stone-50 font-bold py-1.5 rounded text-xs shadow-sm transition-colors">Message Respondent</button>
              </div>

              <div className="p-5">
                <h3 className="font-bold text-stone-900 text-sm mb-3">Booking Context</h3>
                <div className="bg-white border border-stone-200 rounded-lg p-3 shadow-sm cursor-pointer hover:border-stone-300 transition-colors">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500">Booking</span>
                    <span className="text-[10px] font-mono text-stone-400">BK-482</span>
                  </div>
                  <div className="font-bold text-stone-900 text-xs">Betla Forest Eco Lodge</div>
                  <div className="text-[10px] text-stone-500 mt-1">Check-in: Aug 28 (Cancelled)</div>
                  <div className="text-[10px] text-stone-500 mt-1 font-bold">Policy: Strict (50% Refund)</div>
                </div>
              </div>
            </div>

            {/* CENTER: Evidence & Timeline */}
            <div className="flex-1 bg-white border-r border-stone-200 flex flex-col min-w-0">
              
              <div className="p-4 border-b border-stone-200 bg-white sticky top-0 z-10 flex gap-4 overflow-x-auto hide-scrollbar">
                <button className="text-sm font-bold text-stone-900 border-b-2 border-[#1a1c1e] pb-1 whitespace-nowrap">Evidence & Timeline</button>
                <button className="text-sm font-bold text-stone-500 hover:text-stone-700 border-b-2 border-transparent pb-1 whitespace-nowrap">Statements</button>
                <button className="text-sm font-bold text-stone-500 hover:text-stone-700 border-b-2 border-transparent pb-1 whitespace-nowrap">Platform Messages</button>
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-6 custom-scrollbar bg-stone-50">
                
                {/* AI Assistant Context */}
                <div className="flex justify-center mb-6">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-xs max-w-2xl shadow-sm flex items-start gap-3 w-full">
                    <span className="text-lg">🤖</span>
                    <div>
                      <div className="font-bold text-blue-900 mb-1">Evidence Summary</div>
                      <p className="text-stone-700 mb-2">Claimant cancelled 48 hours prior to check-in due to a medical emergency and requested a full refund (₹4,500) under the Extenuating Circumstances Policy. Host declined the full refund, offering the standard 50% strict policy refund (₹2,250).</p>
                      <p className="font-bold text-blue-900">Missing Evidence: Valid medical certificate verifying the emergency on the date of check-in.</p>
                    </div>
                  </div>
                </div>

                <div className="max-w-3xl mx-auto space-y-4">
                  {/* Timeline Event */}
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-2 h-2 bg-stone-300 rounded-full mt-2"></div>
                      <div className="w-0.5 h-full bg-stone-200 my-1"></div>
                    </div>
                    <div className="pb-4">
                      <div className="text-[10px] font-mono text-stone-500 font-bold">Aug 26, 10:00 AM</div>
                      <div className="text-sm text-stone-800">Booking Cancelled by Traveler. Standard Strict Policy applied (50% Refund).</div>
                    </div>
                  </div>

                  {/* Claimant Statement */}
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2"></div>
                      <div className="w-0.5 h-full bg-stone-200 my-1"></div>
                    </div>
                    <div className="pb-4 w-full">
                      <div className="text-[10px] font-mono text-stone-500 font-bold mb-1">Aug 26, 10:15 AM</div>
                      <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 p-4 rounded-xl shadow-sm">
                        <div className="font-bold text-stone-900 text-xs uppercase tracking-wider mb-2">Claimant Statement</div>
                        <p className="text-sm text-stone-700">"I had a sudden medical emergency and was admitted to the hospital. I cannot travel tomorrow. I am requesting a full refund under the extenuating circumstances policy."</p>
                      </div>
                    </div>
                  </div>

                  {/* Respondent Statement */}
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-2 h-2 bg-amber-500 rounded-full mt-2"></div>
                      <div className="w-0.5 h-full bg-stone-200 my-1"></div>
                    </div>
                    <div className="pb-4 w-full">
                      <div className="text-[10px] font-mono text-stone-500 font-bold mb-1">Aug 26, 02:30 PM</div>
                      <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 p-4 rounded-xl shadow-sm">
                        <div className="font-bold text-stone-900 text-xs uppercase tracking-wider mb-2">Respondent Statement</div>
                        <p className="text-sm text-stone-700">"I'm sorry to hear about the emergency, but this was a last-minute cancellation. I have a strict policy and cannot fill the room on 24 hours notice. I am willing to offer the standard 50% refund."</p>
                      </div>
                    </div>
                  </div>

                  {/* Evidence Submitted */}
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                    </div>
                    <div className="pb-4 w-full">
                      <div className="text-[10px] font-mono text-stone-500 font-bold mb-1">Aug 27, 09:00 AM</div>
                      <div className="bg-white border border-blue-200 p-4 rounded-xl shadow-sm">
                        <div className="flex justify-between items-start mb-2">
                          <div className="font-bold text-stone-900 text-xs uppercase tracking-wider">Evidence Submitted (Claimant)</div>
                          <span className="bg-blue-100 text-blue-800 text-[10px] px-2 py-0.5 rounded font-bold">Unverified</span>
                        </div>
                        <div className="flex items-center gap-3 border border-stone-200 rounded p-2 bg-stone-50 w-64 cursor-pointer hover:bg-stone-100 transition-colors">
                          <span className="text-xl">📄</span>
                          <div>
                            <div className="text-xs font-bold text-stone-900">hospital_receipt.pdf</div>
                            <div className="text-[10px] text-stone-500">1.2 MB</div>
                          </div>
                        </div>
                        <div className="mt-3">
                          <button className="text-xs font-bold text-stone-600 bg-stone-200 hover:bg-stone-300 px-3 py-1.5 rounded transition-colors mr-2">Review Document</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Action Bar */}
              <div className="p-4 bg-white border-t border-stone-200 flex justify-center gap-3">
                <button className="bg-white border border-stone-300 text-stone-800 hover:bg-stone-50 font-bold px-4 py-2 rounded-lg text-xs shadow-sm transition-colors">
                  Request More Evidence
                </button>
                <button className="bg-white border border-amber-300 text-amber-900 hover:bg-amber-50 font-bold px-4 py-2 rounded-lg text-xs shadow-sm transition-colors flex items-center gap-1">
                  Escalate ↗
                </button>
              </div>
            </div>

            {/* RIGHT: Decision Panel */}
            <div className="w-full lg:w-[360px] bg-white flex flex-col shrink-0 custom-scrollbar overflow-y-auto">
              
              <div className="p-5 border-b border-stone-200 bg-stone-50">
                <h2 className="font-serif text-lg text-stone-900 mb-2">Resolution Decision</h2>
                <p className="text-xs text-stone-600 mb-4">Record a neutral, evidence-based decision. Finalizing will trigger financial actions and notify parties.</p>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-stone-500 mb-1 uppercase tracking-wider">Outcome</label>
                    <select className="w-full border border-stone-300 rounded p-2 text-sm bg-white font-bold text-stone-700 outline-none focus:border-[#1a1c1e]">
                      <option>Select Outcome...</option>
                      <option>Traveler Favored (Full Refund)</option>
                      <option>Host Favored (Enforce Strict Policy)</option>
                      <option>Platform Funded Resolution</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-[10px] font-bold text-stone-500 mb-1 uppercase tracking-wider">Reason & Policy Basis</label>
                    <textarea 
                      className="w-full border border-stone-300 rounded p-2 text-sm bg-white outline-none focus:border-[#1a1c1e] min-h-[100px] resize-none"
                      placeholder="Explain the decision based on provided evidence and policy..."
                    ></textarea>
                  </div>
                </div>
              </div>

              <div className="p-5 border-b border-stone-200">
                <h3 className="font-bold text-stone-900 text-sm mb-3 flex items-center gap-2">
                  <span className="text-lg">💳</span> Financial Impact
                </h3>
                <div className="bg-stone-50 border border-stone-200 p-3 rounded-lg space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-stone-600">Traveler Refund</span>
                    <span className="text-xs font-mono font-bold">₹0</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-stone-600">Host Payout</span>
                    <span className="text-xs font-mono font-bold">₹0</span>
                  </div>
                  <div className="flex justify-between items-center border-t border-stone-200 pt-2 mt-2">
                    <span className="text-xs text-stone-600">Platform Liability</span>
                    <span className="text-xs font-mono font-bold">₹0</span>
                  </div>
                </div>
                <div className="text-[10px] text-stone-500 italic mt-2">Values will update based on selected outcome.</div>
              </div>

              <div className="p-5 mt-auto">
                <div className="flex flex-col gap-2">
                  <label className="flex items-start gap-2 mb-2 cursor-pointer">
                    <input type="checkbox" className="mt-1" />
                    <span className="text-xs text-stone-600">I have reviewed all submitted evidence and confirm this decision complies with the Extenuating Circumstances Policy.</span>
                  </label>
                  <button className="admin-button w-full bg-[#1a1c1e] text-white hover:bg-stone-800 font-bold py-3 rounded-lg text-sm shadow-sm transition-colors opacity-50 cursor-not-allowed">
                    Finalize Resolution
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

      </main>
    </div>
  )
}
