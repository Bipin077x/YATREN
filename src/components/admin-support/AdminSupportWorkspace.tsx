import { useState, useEffect } from 'react'

export interface AdminSupportWorkspaceProps {
  onNavigate: (href: string) => void
}

type SupportTab = 'queue' | 'my-tickets' | 'knowledge' | 'csat' | 'analytics'

export function AdminSupportWorkspace({ onNavigate }: AdminSupportWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<SupportTab>('queue')
  const [activeTicket, setActiveTicket] = useState<string | null>(null)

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

  const handleOpenTicket = (id: string | null) => {
    setActiveTicket(id)
  }

  return (
    <div className="min-h-screen bg-stone-100 font-sans text-stone-900 pb-24 lg:pb-0 flex flex-col overflow-hidden">
      <TopNav />

      {/* Sub Header for Support Workspace */}
      <div className="bg-white border-b border-stone-200 shrink-0 shadow-sm z-40">
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-serif text-stone-900 mb-0.5 flex items-center gap-2">Support & Helpdesk</h1>
            <p className="text-xs text-stone-500 font-medium">Manage customer conversations, issues, escalations, and support operations.</p>
          </div>
          
          <div className="flex flex-col items-end gap-2">
            <div className="flex gap-4 text-xs font-bold overflow-x-auto hide-scrollbar w-full lg:w-auto">
              <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
                <span className="text-stone-400 uppercase tracking-wider text-[10px]">Open Tickets</span>
                <span className="text-stone-900 text-lg">142</span>
              </div>
              <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
                <span className="text-amber-500 uppercase tracking-wider text-[10px]">Unassigned</span>
                <span className="text-amber-600 text-lg">28</span>
              </div>
              <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
                <span className="text-red-500 uppercase tracking-wider text-[10px]">High Priority</span>
                <span className="text-red-600 text-lg">4</span>
              </div>
              <div className="flex flex-col items-center px-4 shrink-0">
                <span className="text-emerald-500 uppercase tracking-wider text-[10px]">Resolved Today</span>
                <span className="text-emerald-600 text-lg">65</span>
              </div>
            </div>
          </div>
        </div>

        {/* View Toggle / Tabs */}
        {!activeTicket && (
          <div className="px-4 sm:px-6 lg:px-8 flex justify-between border-t border-stone-100 overflow-x-auto hide-scrollbar">
            <div className="flex gap-4">
              {[
                { id: 'queue', label: 'Support Inbox' },
                { id: 'my-tickets', label: 'My Tickets (12)' },
                { id: 'knowledge', label: 'Knowledge Base' },
                { id: 'csat', label: 'Customer Satisfaction' },
                { id: 'analytics', label: 'Support Analytics' }
              ].map(tab => (
                <button 
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as SupportTab)} 
                  className={`py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${activeTab === tab.id ? 'border-[#1a1c1e] text-stone-900' : 'border-transparent text-stone-500 hover:text-stone-700'}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 py-2">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-[10px] font-bold text-stone-500 tracking-wider uppercase">Support Operations Normal</span>
            </div>
          </div>
        )}
      </div>

      <main className="flex-1 overflow-hidden flex flex-col relative">

        {/* Floating AI Assistant Callout */}
        <div className="absolute bottom-6 right-6 z-50 max-w-sm hidden md:block">
          <div className="bg-white border border-stone-200 shadow-xl rounded-2xl p-4">
            <h3 className="font-bold text-stone-900 flex items-center gap-2 mb-2"><span className="text-xl">🤖</span> Support Assistant</h3>
            <p className="text-xs text-stone-600 mb-3">Ask for help managing the queue or drafting responses.</p>
            <div className="space-y-2">
              <button className="text-[10px] text-left font-bold text-stone-700 bg-stone-50 border border-stone-200 p-2 rounded-lg hover:bg-stone-100 w-full transition-colors">"Summarize the high priority refund requests."</button>
              <button className="text-[10px] text-left font-bold text-stone-700 bg-stone-50 border border-stone-200 p-2 rounded-lg hover:bg-stone-100 w-full transition-colors">"Find knowledge base articles for missing marketplace orders."</button>
            </div>
          </div>
        </div>

        {/* ================= VIEW: SUPPORT QUEUE ================= */}
        {activeTab === 'queue' && !activeTicket && (
          <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto w-full custom-scrollbar space-y-6">
            
            <div className="flex justify-between items-center bg-white p-3 rounded-xl border border-stone-200 shadow-sm flex-col md:flex-row gap-4">
              <div className="relative w-full md:w-96">
                <span className="absolute left-3 top-2 text-stone-400 text-sm">🔍</span>
                <input type="text" placeholder="Search ticket, booking ID, user..." className="w-full pl-9 pr-4 py-2 text-sm border border-stone-300 rounded-lg focus:outline-none focus:border-[#1a1c1e] bg-white" />
              </div>
              <div className="flex gap-2 w-full md:w-auto">
                <select className="bg-white border border-stone-300 rounded-lg text-xs font-bold py-2 px-3 outline-none flex-1 md:flex-none">
                  <option>All Status</option>
                  <option>New</option>
                  <option>Open</option>
                  <option>Waiting for Customer</option>
                  <option>Escalated</option>
                </select>
                <select className="bg-white border border-stone-300 rounded-lg text-xs font-bold py-2 px-3 outline-none flex-1 md:flex-none">
                  <option>All Priorities</option>
                  <option>Critical</option>
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
                <select className="bg-white border border-stone-300 rounded-lg text-xs font-bold py-2 px-3 outline-none flex-1 md:flex-none">
                  <option>All Assignees</option>
                  <option>Unassigned</option>
                  <option>Me (SA)</option>
                  <option>Finance Team</option>
                </select>
              </div>
            </div>

            <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-stone-50 border-b border-stone-200">
                    <tr>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Priority</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Ticket</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Customer</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Category</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px] text-center">Status</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Assignee</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Created</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {/* Critical Ticket */}
                    <tr className="hover:bg-red-50/30 transition-colors cursor-pointer bg-red-50/10" onClick={() => handleOpenTicket('TK-9281')}>
                      <td className="px-6 py-4"><span className="bg-red-100 text-red-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-red-200">Critical</span></td>
                      <td className="px-6 py-4">
                        <div className="font-bold text-stone-900">Medical emergency at waterfall</div>
                        <div className="text-[10px] font-mono text-stone-500">TK-9281</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-bold text-stone-900">M. Soren</div>
                        <div className="text-[10px] text-stone-500">Traveler</div>
                      </td>
                      <td className="px-6 py-4 text-stone-600 text-xs">Safety</td>
                      <td className="px-6 py-4 text-center"><span className="bg-red-100 text-red-700 px-2 py-0.5 rounded font-bold text-[10px] uppercase">Escalated</span></td>
                      <td className="px-6 py-4 text-stone-600 text-xs">Safety Team</td>
                      <td className="px-6 py-4 text-stone-500 text-xs font-mono">12m ago</td>
                    </tr>
                    
                    {/* High Ticket */}
                    <tr className="hover:bg-amber-50/30 transition-colors cursor-pointer bg-amber-50/10" onClick={() => handleOpenTicket('TK-9275')}>
                      <td className="px-6 py-4"><span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-amber-200">High</span></td>
                      <td className="px-6 py-4">
                        <div className="font-bold text-stone-900">Payment deducted but booking failed</div>
                        <div className="text-[10px] font-mono text-stone-500">TK-9275</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-bold text-stone-900">P. Kumar</div>
                        <div className="text-[10px] text-stone-500">Traveler</div>
                      </td>
                      <td className="px-6 py-4 text-stone-600 text-xs">Payment</td>
                      <td className="px-6 py-4 text-center"><span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase">New</span></td>
                      <td className="px-6 py-4 text-stone-400 text-xs italic">Unassigned</td>
                      <td className="px-6 py-4 text-amber-600 text-xs font-mono font-bold flex items-center gap-1">⚠️ 1h 45m ago</td>
                    </tr>

                    {/* Medium Ticket */}
                    <tr className="admin-row transition-colors cursor-pointer" onClick={() => handleOpenTicket('TK-9240')}>
                      <td className="px-6 py-4"><span className="bg-stone-200 text-stone-700 px-2 py-0.5 rounded font-bold text-[10px] uppercase">Medium</span></td>
                      <td className="px-6 py-4">
                        <div className="font-bold text-stone-900">Reschedule request for village tour</div>
                        <div className="text-[10px] font-mono text-stone-500">TK-9240</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-bold text-stone-900">A. Devi</div>
                        <div className="text-[10px] text-stone-500">Host</div>
                      </td>
                      <td className="px-6 py-4 text-stone-600 text-xs">Booking</td>
                      <td className="px-6 py-4 text-center"><span className="bg-stone-100 text-stone-600 border border-stone-200 px-2 py-0.5 rounded font-bold text-[10px] uppercase">Open</span></td>
                      <td className="px-6 py-4 text-stone-600 text-xs">Me (SA)</td>
                      <td className="px-6 py-4 text-stone-500 text-xs font-mono">4h ago</td>
                    </tr>

                    {/* Low Ticket */}
                    <tr className="admin-row transition-colors cursor-pointer" onClick={() => handleOpenTicket('TK-9211')}>
                      <td className="px-6 py-4"><span className="bg-stone-100 text-stone-500 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-stone-200">Low</span></td>
                      <td className="px-6 py-4">
                        <div className="font-bold text-stone-900 opacity-80">Question about marketplace shipping</div>
                        <div className="text-[10px] font-mono text-stone-500">TK-9211</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-bold text-stone-900 opacity-80">R. Singh</div>
                        <div className="text-[10px] text-stone-500">Traveler</div>
                      </td>
                      <td className="px-6 py-4 text-stone-600 text-xs opacity-80">Marketplace</td>
                      <td className="px-6 py-4 text-center"><span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded font-bold text-[10px] uppercase">Waiting on Cust.</span></td>
                      <td className="px-6 py-4 text-stone-600 text-xs opacity-80">Me (SA)</td>
                      <td className="px-6 py-4 text-stone-500 text-xs font-mono">1d ago</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* ================= VIEW: TICKET DETAIL ================= */}
        {activeTicket && (
          <div className="flex-1 flex flex-col lg:flex-row overflow-hidden max-w-[1800px] mx-auto w-full">
            
            {/* LEFT: Context Panel */}
            <div className="w-full lg:w-[320px] bg-stone-50 border-r border-stone-200 flex flex-col shrink-0 custom-scrollbar overflow-y-auto">
              <div className="p-4 border-b border-stone-200 flex items-center justify-between sticky top-0 bg-stone-50 z-10">
                <button onClick={() => setActiveTicket(null)} className="text-stone-600 hover:text-stone-900 font-bold text-xs flex items-center gap-1">← Back to Queue</button>
                <div className="text-[10px] font-mono font-bold text-stone-500 bg-stone-200 px-2 py-0.5 rounded">{activeTicket}</div>
              </div>

              <div className="p-5 border-b border-stone-200">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-bold text-stone-900 text-sm">Customer</h3>
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase">Verified</span>
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-emerald-700 text-white rounded-full flex items-center justify-center font-bold">PK</div>
                  <div>
                    <div className="font-bold text-stone-900">P. Kumar</div>
                    <div className="text-xs text-stone-500">Traveler</div>
                  </div>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between"><span className="text-stone-500 font-bold">Contact</span><span className="font-mono text-stone-900">+91 ***** **394</span></div>
                  <div className="flex justify-between"><span className="text-stone-500 font-bold">Language</span><span className="text-stone-900">English</span></div>
                  <div className="flex justify-between"><span className="text-stone-500 font-bold">Timezone</span><span className="text-stone-900">IST</span></div>
                </div>
              </div>

              <div className="p-5 border-b border-stone-200">
                <h3 className="font-bold text-stone-900 text-sm mb-3">Related Context</h3>
                
                <div className="bg-white border border-stone-200 rounded-lg p-3 shadow-sm mb-3 cursor-pointer hover:border-stone-300 transition-colors">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500">Booking Attempt</span>
                    <span className="text-[10px] font-mono text-stone-400">BK-774</span>
                  </div>
                  <div className="font-bold text-stone-900 text-xs">Dalma Wildlife Safari</div>
                  <div className="text-[10px] text-stone-500 mt-1">Host: A. Munda</div>
                  <div className="flex justify-between items-center mt-2 pt-2 border-t border-stone-100">
                    <span className="text-xs font-mono font-bold">₹1,800</span>
                    <span className="bg-red-50 text-red-700 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase border border-red-200">Failed</span>
                  </div>
                </div>

                <div className="bg-white border border-stone-200 rounded-lg p-3 shadow-sm cursor-pointer hover:border-stone-300 transition-colors">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500">Payment Transaction</span>
                    <span className="text-[10px] font-mono text-stone-400">TX-882</span>
                  </div>
                  <div className="flex justify-between items-center mt-1">
                    <span className="text-xs font-bold text-stone-900">Deducted (Pending Auth)</span>
                    <span className="text-xs font-mono font-bold">₹1,800</span>
                  </div>
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-bold text-stone-900 text-sm mb-3">Support History</h3>
                <div className="text-xs text-stone-500 italic">No previous support tickets found for this user.</div>
              </div>
            </div>

            {/* CENTER: Conversation Panel */}
            <div className="flex-1 bg-white border-r border-stone-200 flex flex-col min-w-0">
              
              <div className="p-5 border-b border-stone-200 bg-white sticky top-0 z-10 shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <h2 className="text-xl font-serif text-stone-900">Payment deducted but booking failed</h2>
                  <div className="flex items-center gap-2">
                    <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-amber-200">High Priority</span>
                    <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-blue-200">Payment</span>
                  </div>
                </div>
                <div className="text-xs text-stone-500 font-mono">Channel: In-App • SLA: 2h 15m remaining</div>
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-6 custom-scrollbar bg-stone-50">
                
                {/* System Event */}
                <div className="flex justify-center">
                  <span className="bg-stone-200 text-stone-600 text-[10px] font-mono font-bold px-3 py-1 rounded-full uppercase">Ticket Created • 1h 45m ago</span>
                </div>

                {/* Customer Message */}
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-emerald-700 text-white rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-1">PK</div>
                  <div className="flex-1 bg-white border border-stone-200 rounded-2xl rounded-tl-none p-4 shadow-sm max-w-2xl">
                    <div className="text-[10px] font-bold text-stone-500 mb-1">P. Kumar (Customer) • 1h 45m ago</div>
                    <div className="text-sm text-stone-800 leading-relaxed">
                      Hi, I was trying to book the Dalma Wildlife Safari for this weekend. My UPI payment went through and ₹1,800 was deducted from my account, but the app said the booking failed. I haven't received any confirmation email. Can you please check?
                    </div>
                  </div>
                </div>

                {/* AI Assistant Context */}
                <div className="flex justify-center">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-xs max-w-lg shadow-sm flex items-start gap-3">
                    <span className="text-lg">🤖</span>
                    <div>
                      <div className="font-bold text-blue-900 mb-1">AI Context Summary</div>
                      <p className="text-stone-700">Transaction TX-882 is marked as <span className="font-mono bg-blue-100 px-1 rounded">Pending Auth</span> by the payment gateway. The booking BK-774 failed because availability changed during the checkout flow. The amount will be auto-refunded if not captured within 2 hours, or you can manually trigger a refund review.</p>
                    </div>
                  </div>
                </div>

                {/* Internal Note */}
                <div className="flex justify-end gap-4">
                  <div className="flex-1 bg-amber-50 border border-amber-200 rounded-2xl rounded-tr-none p-4 shadow-sm max-w-xl">
                    <div className="text-[10px] font-bold text-amber-900 mb-1 flex items-center gap-1">🔒 Internal Note • Me (SA) • Just now</div>
                    <div className="text-sm text-amber-950 leading-relaxed">
                      I've checked the payment gateway logs. We can't capture this since the inventory is gone. I will escalate to finance to release the pending authorization immediately so the customer gets their money back faster.
                    </div>
                  </div>
                  <div className="w-8 h-8 bg-stone-900 text-white rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-1">SA</div>
                </div>

              </div>

              {/* Message Composer */}
              <div className="p-4 bg-white border-t border-stone-200">
                <div className="flex gap-2 mb-2">
                  <button className="text-xs font-bold text-stone-600 hover:text-stone-900 bg-stone-100 hover:bg-stone-200 px-3 py-1.5 rounded transition-colors flex items-center gap-1"><span>💬</span> Reply to Customer</button>
                  <button className="text-xs font-bold text-amber-700 hover:text-amber-900 bg-amber-50 hover:bg-amber-100 px-3 py-1.5 rounded border border-amber-200 transition-colors flex items-center gap-1"><span>🔒</span> Add Internal Note</button>
                  <button className="text-xs font-bold text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded border border-blue-200 transition-colors flex items-center gap-1 ml-auto"><span>🤖</span> AI Draft</button>
                  <button className="text-xs font-bold text-stone-600 hover:text-stone-900 bg-stone-100 hover:bg-stone-200 px-3 py-1.5 rounded transition-colors">Saved Replies</button>
                </div>
                <div className="border border-stone-300 rounded-lg overflow-hidden focus-within:border-[#1a1c1e] transition-colors">
                  <textarea 
                    className="w-full min-h-[100px] p-3 text-sm focus:outline-none resize-none"
                    placeholder="Type a message to P. Kumar..."
                  ></textarea>
                  <div className="bg-stone-50 border-t border-stone-200 p-2 flex justify-between items-center">
                    <div className="flex gap-2">
                      <button className="text-stone-500 hover:text-stone-900 transition-colors px-2" title="Attach File">📎</button>
                    </div>
                    <button className="admin-button bg-[#1a1c1e] text-white px-5 py-1.5 rounded-lg text-sm font-bold shadow-sm hover:bg-stone-800 transition-colors">
                      Send Message
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: Actions Panel */}
            <div className="w-full lg:w-[280px] bg-stone-50 flex flex-col shrink-0 custom-scrollbar overflow-y-auto">
              
              <div className="p-5 border-b border-stone-200">
                <h3 className="font-bold text-stone-900 text-sm mb-3">Ticket Actions</h3>
                <div className="space-y-2">
                  <button className="w-full bg-white border border-stone-300 text-stone-800 hover:bg-stone-50 font-bold py-2 rounded-lg text-xs shadow-sm transition-colors text-left px-3">
                    Change Status
                  </button>
                  <button className="w-full bg-white border border-stone-300 text-stone-800 hover:bg-stone-50 font-bold py-2 rounded-lg text-xs shadow-sm transition-colors text-left px-3">
                    Assign Ticket
                  </button>
                  <button className="w-full bg-white border border-amber-300 text-amber-900 hover:bg-amber-50 font-bold py-2 rounded-lg text-xs shadow-sm transition-colors text-left px-3 flex justify-between">
                    <span>Escalate Issue</span>
                    <span>↗</span>
                  </button>
                  <button className="admin-button w-full bg-[#1a1c1e] text-white hover:bg-stone-800 font-bold py-2 rounded-lg text-xs shadow-sm transition-colors mt-4">
                    Resolve Ticket
                  </button>
                </div>
              </div>

              <div className="p-5 border-b border-stone-200">
                <h3 className="font-bold text-stone-900 text-sm mb-3">Ticket Metadata</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-[10px] font-bold text-stone-500 mb-1 uppercase tracking-wider">Status</label>
                    <select className="w-full border border-stone-300 rounded p-1.5 text-xs bg-white font-bold text-stone-700">
                      <option>Open</option>
                      <option>Waiting for Customer</option>
                      <option>Waiting for Finance</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-stone-500 mb-1 uppercase tracking-wider">Priority</label>
                    <select className="w-full border border-amber-300 rounded p-1.5 text-xs bg-amber-50 font-bold text-amber-900">
                      <option>High</option>
                      <option>Critical</option>
                      <option>Medium</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-stone-500 mb-1 uppercase tracking-wider">Category</label>
                    <select className="w-full border border-stone-300 rounded p-1.5 text-xs bg-white font-bold text-stone-700">
                      <option>Payment</option>
                      <option>Booking</option>
                      <option>Refund</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-bold text-stone-900 text-sm mb-3 flex items-center justify-between">
                  Suggested Help
                  <span className="text-xs">🤖</span>
                </h3>
                <div className="space-y-2">
                  <div className="bg-white border border-stone-200 p-2 rounded-lg hover:border-stone-400 cursor-pointer transition-colors shadow-sm text-xs font-bold text-stone-700 truncate">
                    Handling pending auth failures
                  </div>
                  <div className="bg-white border border-stone-200 p-2 rounded-lg hover:border-stone-400 cursor-pointer transition-colors shadow-sm text-xs font-bold text-stone-700 truncate">
                    Triggering manual refund reviews
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

      </main>
    </div>
  )
}
