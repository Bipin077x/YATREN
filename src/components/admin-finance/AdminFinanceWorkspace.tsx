import { useState } from 'react'

export interface AdminFinanceWorkspaceProps {
  onNavigate: (href: string) => void
}

type FinanceTab = 'overview' | 'transactions' | 'refunds' | 'payouts' | 'reconciliation'

export function AdminFinanceWorkspace({ onNavigate }: AdminFinanceWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<FinanceTab>('overview')
  const [activeTransaction, setActiveTransaction] = useState<string | null>(null)
  const [refundModal, setRefundModal] = useState<string | null>(null)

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

  const handleOpenTransaction = (id: string) => {
    setActiveTransaction(id)
    setActiveTab('transactions')
  }

  return (
    <div className="min-h-screen bg-stone-100 font-sans text-stone-900 pb-24 lg:pb-0 flex flex-col overflow-hidden">
      <TopNav />

      {/* Sub Header for Finance Workspace */}
      <div className="bg-white border-b border-stone-200 shrink-0 shadow-sm z-40">
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-serif text-stone-900 mb-0.5 flex items-center gap-2">Payments & Financial Operations</h1>
            <p className="text-xs text-stone-500 font-medium">Monitor transactions, settlements, refunds, payouts, and financial exceptions.</p>
          </div>
          <div className="flex gap-4 text-xs font-bold overflow-x-auto hide-scrollbar w-full lg:w-auto">
            <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
              <span className="text-stone-400 uppercase tracking-wider text-[10px]">Gross Vol (30d)</span>
              <span className="text-stone-900 text-lg font-mono">₹12,80,000</span>
            </div>
            <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
              <span className="text-emerald-500 uppercase tracking-wider text-[10px]">Successful</span>
              <span className="text-emerald-600 text-lg font-mono">1,248</span>
            </div>
            <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
              <span className="text-amber-500 uppercase tracking-wider text-[10px]">Pending</span>
              <span className="text-amber-600 text-lg font-mono">24</span>
            </div>
            <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
              <span className="text-red-400 uppercase tracking-wider text-[10px]">Failed</span>
              <span className="text-red-600 text-lg font-mono">18</span>
            </div>
            <div className="flex flex-col items-center px-4 shrink-0">
              <span className="text-blue-500 uppercase tracking-wider text-[10px]">Pending Payouts</span>
              <span className="text-blue-600 text-lg font-mono">₹1,84,000</span>
            </div>
          </div>
        </div>

        {/* View Toggle / Tabs */}
        <div className="px-4 sm:px-6 lg:px-8 flex gap-4 border-t border-stone-100 overflow-x-auto hide-scrollbar">
          {[
            { id: 'overview', label: 'Revenue Overview' },
            { id: 'transactions', label: 'Transactions' },
            { id: 'refunds', label: 'Refunds' },
            { id: 'payouts', label: 'Payouts & Commissions' },
            { id: 'reconciliation', label: 'Reconciliation & Exceptions' }
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as FinanceTab)
                if (tab.id !== 'transactions') setActiveTransaction(null)
              }} 
              className={`py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${activeTab === tab.id ? 'border-[#1a1c1e] text-stone-900' : 'border-transparent text-stone-500 hover:text-stone-700'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <main className="flex-1 overflow-hidden flex flex-col">
        {/* ================= VIEW: REVENUE OVERVIEW ================= */}
        {activeTab === 'overview' && (
          <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto w-full custom-scrollbar space-y-6">
            
            <div className="flex justify-between items-center bg-white p-3 rounded-xl border border-stone-200 shadow-sm">
              <div className="flex gap-2 text-xs font-bold">
                <button className="admin-button px-3 py-1.5 bg-[#1a1c1e] text-white rounded-lg">30 Days</button>
                <button className="px-3 py-1.5 bg-white border border-stone-200 text-stone-600 rounded-lg hover:bg-stone-50">7 Days</button>
                <button className="px-3 py-1.5 bg-white border border-stone-200 text-stone-600 rounded-lg hover:bg-stone-50">12 Months</button>
              </div>
              <button className="shrink-0 bg-white border border-stone-300 text-stone-800 hover:bg-stone-50 font-bold px-4 py-1.5 rounded-lg text-xs shadow-sm">Export Report</button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-sm">
                <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">Gross Sales</div>
                <div className="text-2xl font-black font-mono text-stone-900">₹12,80,000</div>
              </div>
              <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-sm border-b-4 border-b-emerald-500">
                <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">Platform Fees</div>
                <div className="text-2xl font-black font-mono text-emerald-700">₹1,92,000</div>
              </div>
              <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-sm border-b-4 border-b-stone-400">
                <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">Taxes (GST)</div>
                <div className="text-2xl font-black font-mono text-stone-700">₹34,560</div>
              </div>
              <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-sm border-b-4 border-b-red-400">
                <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">Refunds</div>
                <div className="text-2xl font-black font-mono text-red-600">₹42,500</div>
              </div>
              <div className="admin-button bg-[#1a1c1e] p-5 rounded-xl shadow-sm text-white">
                <div className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">Net Revenue</div>
                <div className="text-2xl font-black font-mono text-emerald-400">₹1,14,940</div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white rounded-xl border border-stone-200 shadow-sm p-6">
                <h3 className="font-bold text-stone-900 mb-6">Revenue Over Time</h3>
                {/* Mock Chart */}
                <div className="h-64 border-l border-b border-stone-200 flex items-end justify-between px-2 pb-1 relative">
                  <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-50 py-1">
                    <div className="border-t border-stone-200 w-full"></div>
                    <div className="border-t border-stone-200 w-full"></div>
                    <div className="border-t border-stone-200 w-full"></div>
                    <div className="border-t border-stone-200 w-full"></div>
                  </div>
                  {[20, 35, 45, 30, 60, 80, 50, 90, 75, 40, 55, 70].map((h, i) => (
                    <div key={i} className="w-full flex gap-0.5 justify-center group relative z-10 mx-1">
                      <div className="w-full bg-[#1a1c1e] rounded-t-sm group-hover:opacity-80 transition-opacity" style={{ height: `${h}%` }}></div>
                      <div className="w-full bg-emerald-500 rounded-t-sm group-hover:opacity-80 transition-opacity" style={{ height: `${h * 0.15}%` }}></div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-center gap-6 mt-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-stone-500"><div className="w-3 h-3 rounded-sm bg-[#1a1c1e]"></div> Gross Sales</div>
                  <div className="flex items-center gap-2 text-xs font-bold text-stone-500"><div className="w-3 h-3 rounded-sm bg-emerald-500"></div> Platform Fees</div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-6">
                <h3 className="font-bold text-stone-900 mb-6">Revenue Sources</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs font-bold text-stone-700 mb-1">
                      <span>Experiences</span>
                      <span>45%</span>
                    </div>
                    <div className="h-2 w-full bg-stone-100 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-600 rounded-full w-[45%]"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-bold text-stone-700 mb-1">
                      <span>Eco Stays</span>
                      <span>35%</span>
                    </div>
                    <div className="h-2 w-full bg-stone-100 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-600 rounded-full w-[35%]"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-bold text-stone-700 mb-1">
                      <span>Marketplace</span>
                      <span>20%</span>
                    </div>
                    <div className="h-2 w-full bg-stone-100 rounded-full overflow-hidden">
                      <div className="h-full bg-amber-500 rounded-full w-[20%]"></div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8 pt-6 border-t border-stone-100">
                  <h3 className="font-bold text-stone-900 text-sm flex items-center gap-2 mb-3">
                    <span className="text-lg">🤖</span> Finance Assistant
                  </h3>
                  <div className="text-sm text-stone-600 p-3 bg-blue-50 border border-blue-100 rounded-lg">
                    Marketplace revenue is up 12% week-over-week. Refund rates across all categories remain below the 2% safety threshold.
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= VIEW: TRANSACTIONS & DETAIL ================= */}
        {activeTab === 'transactions' && !activeTransaction && (
          <div className="flex-1 overflow-y-auto p-4 md:p-8 max-w-[1600px] mx-auto w-full custom-scrollbar space-y-4">
            <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm flex flex-col h-full">
              <div className="p-4 border-b border-stone-200 bg-stone-50 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="relative w-full max-w-md">
                  <span className="absolute left-3 top-2 text-stone-400 text-sm">🔍</span>
                  <input type="text" placeholder="Search by TXN, Booking ID, Order ID..." className="w-full pl-9 pr-4 py-2 text-sm border border-stone-300 rounded-lg focus:outline-none focus:border-[#1a1c1e] bg-white font-mono" />
                </div>
                <div className="flex gap-2 overflow-x-auto hide-scrollbar w-full md:w-auto">
                  <select className="bg-white border border-stone-300 rounded-lg text-xs font-bold py-2 px-3 outline-none shrink-0">
                    <option>All Types</option>
                    <option>Booking</option>
                    <option>Marketplace</option>
                  </select>
                  <select className="bg-white border border-stone-300 rounded-lg text-xs font-bold py-2 px-3 outline-none shrink-0">
                    <option>All Status</option>
                    <option>Successful</option>
                    <option>Failed</option>
                    <option>Refunded</option>
                  </select>
                  <select className="bg-white border border-stone-300 rounded-lg text-xs font-bold py-2 px-3 outline-none shrink-0">
                    <option>Provider: All</option>
                    <option>Razorpay</option>
                    <option>Stripe</option>
                  </select>
                </div>
              </div>
              <div className="overflow-x-auto flex-1">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-white border-b border-stone-200 sticky top-0 z-10">
                    <tr>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Transaction ID</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Type</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">User</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px] text-right">Amount</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px] text-center">Status</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Date & Time</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Provider</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 font-mono text-xs">
                    <tr className="admin-row transition-colors cursor-pointer" onClick={() => handleOpenTransaction('TXN-889210')}>
                      <td className="px-6 py-4 font-bold text-[#1a1c1e]">TXN-889210</td>
                      <td className="px-6 py-4 text-stone-600 font-sans font-medium">Booking BKG-112</td>
                      <td className="px-6 py-4 text-stone-600">USR-4421</td>
                      <td className="px-6 py-4 text-right font-bold text-stone-900">₹4,500.00</td>
                      <td className="px-6 py-4 text-center"><span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-sans font-bold text-[10px] uppercase">Successful</span></td>
                      <td className="px-6 py-4 text-stone-500">27 Aug, 14:32 IST</td>
                      <td className="px-6 py-4 text-stone-500 font-sans">Razorpay</td>
                    </tr>
                    <tr className="hover:bg-red-50/50 transition-colors cursor-pointer" onClick={() => handleOpenTransaction('TXN-889209')}>
                      <td className="px-6 py-4 font-bold text-[#1a1c1e]">TXN-889209</td>
                      <td className="px-6 py-4 text-stone-600 font-sans font-medium">Marketplace ORD-92</td>
                      <td className="px-6 py-4 text-stone-600">USR-8112</td>
                      <td className="px-6 py-4 text-right font-bold text-stone-900">₹1,250.00</td>
                      <td className="px-6 py-4 text-center"><span className="bg-red-100 text-red-800 px-2 py-0.5 rounded font-sans font-bold text-[10px] uppercase">Failed</span></td>
                      <td className="px-6 py-4 text-stone-500">27 Aug, 14:15 IST</td>
                      <td className="px-6 py-4 text-stone-500 font-sans">Razorpay</td>
                    </tr>
                    <tr className="admin-row transition-colors cursor-pointer opacity-70">
                      <td className="px-6 py-4 font-bold text-[#1a1c1e] line-through">TXN-889100</td>
                      <td className="px-6 py-4 text-stone-600 font-sans font-medium">Booking BKG-098</td>
                      <td className="px-6 py-4 text-stone-600">USR-3312</td>
                      <td className="px-6 py-4 text-right font-bold text-stone-900">₹2,000.00</td>
                      <td className="px-6 py-4 text-center"><span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-sans font-bold text-[10px] uppercase">Refunded</span></td>
                      <td className="px-6 py-4 text-stone-500">26 Aug, 09:12 IST</td>
                      <td className="px-6 py-4 text-stone-500 font-sans">Stripe</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Transaction Detail View */}
        {activeTab === 'transactions' && activeTransaction && (
          <div className="flex-1 flex flex-col lg:flex-row overflow-hidden max-w-[1800px] mx-auto w-full relative">
            <button onClick={() => setActiveTransaction(null)} className="absolute top-4 left-4 z-10 bg-white border border-stone-200 text-stone-600 hover:text-stone-900 hover:bg-stone-50 font-bold px-3 py-1.5 rounded-lg text-xs shadow-sm flex items-center gap-1 transition-colors">
              ← Back to List
            </button>
            
            <div className="w-full lg:w-2/3 bg-stone-50 overflow-y-auto p-4 md:p-8 pt-16 custom-scrollbar">
              <div className="max-w-2xl mx-auto space-y-6">
                <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-6">
                  <div className="flex justify-between items-start mb-6 pb-6 border-b border-stone-100">
                    <div>
                      <h2 className="text-2xl font-black font-mono text-stone-900 mb-1">{activeTransaction}</h2>
                      <div className="text-sm text-stone-500 font-medium">Payment for Booking <span className="font-mono text-stone-900">BKG-112</span></div>
                    </div>
                    {activeTransaction === 'TXN-889210' ? (
                      <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded text-xs font-bold uppercase tracking-wider">Successful</span>
                    ) : (
                      <span className="bg-red-100 text-red-800 px-3 py-1 rounded text-xs font-bold uppercase tracking-wider">Failed</span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-y-6 gap-x-4 text-sm mb-8">
                    <div>
                      <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1">Customer</div>
                      <div className="font-bold text-stone-900">USR-4421</div>
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1">Seller / Host</div>
                      <div className="font-bold text-stone-900">HST-88 (Simdega Eco Camp)</div>
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1">Timestamp</div>
                      <div className="font-bold text-stone-900">27 Aug 2026, 14:32:05 IST</div>
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1">Provider Reference</div>
                      <div className="font-mono text-stone-900">pay_L8x92Hk19B</div>
                    </div>
                  </div>

                  <div className="bg-stone-50 rounded-lg border border-stone-200 p-4 font-mono text-sm">
                    <div className="flex justify-between py-2 border-b border-stone-200 border-dashed">
                      <span className="text-stone-600 font-sans">Gross Amount</span>
                      <span className="text-stone-900 font-bold">₹4,500.00</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-stone-200 border-dashed">
                      <span className="text-stone-600 font-sans">Platform Fee (15%)</span>
                      <span className="text-emerald-700 font-bold">-₹675.00</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-stone-200 border-dashed">
                      <span className="text-stone-600 font-sans">Taxes (GST on Fee)</span>
                      <span className="text-stone-500">-₹121.50</span>
                    </div>
                    <div className="flex justify-between py-3 mt-2 bg-stone-200/50 px-3 rounded text-base">
                      <span className="text-stone-900 font-sans font-bold">Net Payout to Host</span>
                      <span className="text-[#1a1c1e] font-black">₹3,703.50</span>
                    </div>
                  </div>
                </div>

                {activeTransaction === 'TXN-889209' && (
                  <div className="bg-red-50 rounded-xl border border-red-200 shadow-sm p-6">
                    <h3 className="font-bold text-red-900 mb-2 flex items-center gap-2"><span>⚠️</span> Failure Details</h3>
                    <div className="text-sm text-red-800 space-y-2 font-mono">
                      <p><strong>Provider Status:</strong> failed</p>
                      <p><strong>Response Code:</strong> BAD_REQUEST_ERROR</p>
                      <p><strong>Reason:</strong> Customer bank declined the transaction due to insufficient funds.</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="w-full lg:w-1/3 bg-white border-l border-stone-200 flex flex-col shrink-0">
              <div className="p-5 border-b border-stone-200">
                <h2 className="text-lg font-bold text-stone-900">Transaction Timeline & Actions</h2>
              </div>
              <div className="flex-1 overflow-y-auto p-5 custom-scrollbar">
                <div className="relative border-l-2 border-stone-200 ml-3 pl-4 space-y-6 text-sm font-mono mb-8">
                  <div className="relative">
                    <div className="absolute -left-[23px] w-3 h-3 bg-stone-300 rounded-full"></div>
                    <div className="font-bold text-stone-700">14:32:01 — Initiated</div>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-[23px] w-3 h-3 bg-blue-500 rounded-full"></div>
                    <div className="font-bold text-blue-700">14:32:03 — Authorized</div>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-[23px] w-3 h-3 bg-emerald-500 rounded-full border-2 border-white shadow-sm"></div>
                    <div className="font-bold text-emerald-700">14:32:05 — Captured</div>
                    <div className="text-stone-500 mt-1 font-sans text-xs">Payment confirmed by Razorpay.</div>
                  </div>
                </div>

                <div className="border-t border-stone-200 pt-6 space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">Financial Actions</h3>
                  {activeTransaction === 'TXN-889210' ? (
                    <button onClick={() => setRefundModal(activeTransaction)} className="w-full bg-white border border-stone-300 text-stone-800 hover:bg-stone-50 font-bold py-2.5 rounded-lg text-sm shadow-sm transition-colors">
                      Process Refund
                    </button>
                  ) : (
                    <button className="w-full bg-stone-100 text-stone-400 font-bold py-2.5 rounded-lg text-sm cursor-not-allowed">
                      Refund Unavailable
                    </button>
                  )}
                  <button className="w-full bg-white border border-stone-300 text-stone-800 hover:bg-stone-50 font-bold py-2.5 rounded-lg text-sm shadow-sm transition-colors">
                    View Associated Booking
                  </button>
                  <button className="w-full bg-white border border-stone-300 text-stone-800 hover:bg-stone-50 font-bold py-2.5 rounded-lg text-sm shadow-sm transition-colors text-red-600">
                    Create Manual Adjustment
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= VIEW: REFUNDS ================= */}
        {activeTab === 'refunds' && (
          <div className="flex-1 overflow-y-auto p-4 md:p-8 max-w-[1600px] mx-auto w-full custom-scrollbar space-y-6">
            
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-serif text-stone-900 mb-1">Refund Queue</h2>
                <p className="text-sm text-stone-500">Review and authorize pending refund requests.</p>
              </div>
            </div>

            <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-stone-50 border-b border-stone-200">
                    <tr>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Refund ID</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Original TXN</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Customer</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px] text-right">Amount</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Reason</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px] text-center">Status</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px] text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 font-mono text-xs">
                    <tr className="hover:bg-amber-50/30 transition-colors bg-amber-50/10">
                      <td className="px-6 py-4 font-bold text-amber-900">REF-00124</td>
                      <td className="px-6 py-4 text-stone-600">TXN-881290</td>
                      <td className="px-6 py-4 text-stone-600">USR-7712</td>
                      <td className="px-6 py-4 text-right font-bold text-stone-900">₹1,500.00</td>
                      <td className="px-6 py-4 text-stone-600 font-sans text-xs max-w-[200px] truncate" title="Host cancelled due to weather">Host cancelled due to weather</td>
                      <td className="px-6 py-4 text-center"><span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-sans font-bold text-[10px] uppercase">Requested</span></td>
                      <td className="px-6 py-4 text-right font-sans">
                        <button className="admin-button text-xs font-bold bg-[#1a1c1e] text-white px-3 py-1.5 rounded hover:bg-stone-800 transition-colors">Review</button>
                      </td>
                    </tr>
                    <tr className="admin-row transition-colors opacity-70">
                      <td className="px-6 py-4 font-bold text-[#1a1c1e]">REF-00123</td>
                      <td className="px-6 py-4 text-stone-600">TXN-881102</td>
                      <td className="px-6 py-4 text-stone-600">USR-4421</td>
                      <td className="px-6 py-4 text-right font-bold text-stone-900">₹850.00</td>
                      <td className="px-6 py-4 text-stone-600 font-sans text-xs max-w-[200px] truncate">Product out of stock</td>
                      <td className="px-6 py-4 text-center"><span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-sans font-bold text-[10px] uppercase">Completed</span></td>
                      <td className="px-6 py-4 text-right font-sans">
                        <button className="text-xs font-bold text-stone-600 border border-stone-300 bg-white px-3 py-1.5 rounded hover:bg-stone-50 transition-colors">View</button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================= VIEW: PAYOUTS ================= */}
        {activeTab === 'payouts' && (
          <div className="flex-1 overflow-y-auto p-4 md:p-8 max-w-[1600px] mx-auto w-full custom-scrollbar space-y-6">
            
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-serif text-stone-900 mb-1">Scheduled Payouts</h2>
                <p className="text-sm text-stone-500">Manage earnings distribution to hosts, artisans, and community providers.</p>
              </div>
              <button className="bg-white border border-stone-300 text-stone-800 hover:bg-stone-50 font-bold px-4 py-2 rounded-lg text-sm shadow-sm transition-colors">
                Run Payout Batch (24)
              </button>
            </div>

            <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-stone-50 border-b border-stone-200">
                    <tr>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Payout ID</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Recipient</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px] text-right">Eligible Earnings</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px] text-right">Net Payout</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px] text-center">Status</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Scheduled</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px] text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 font-mono text-xs">
                    <tr className="hover:bg-blue-50/30 transition-colors bg-blue-50/10">
                      <td className="px-6 py-4 font-bold text-blue-900">POUT-9921</td>
                      <td className="px-6 py-4 text-stone-900 font-sans font-bold">Simdega Eco Camp <span className="font-normal text-stone-500 ml-1">(HST-88)</span></td>
                      <td className="px-6 py-4 text-right text-stone-600">₹24,500.00</td>
                      <td className="px-6 py-4 text-right font-black text-stone-900">₹20,825.00</td>
                      <td className="px-6 py-4 text-center"><span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-sans font-bold text-[10px] uppercase">Scheduled</span></td>
                      <td className="px-6 py-4 text-stone-500">28 Aug 2026</td>
                      <td className="px-6 py-4 text-right font-sans">
                        <button className="text-xs font-bold text-red-600 bg-white border border-red-200 px-3 py-1.5 rounded hover:bg-red-50 transition-colors">Hold</button>
                      </td>
                    </tr>
                    <tr className="hover:bg-red-50/30 transition-colors bg-red-50/10">
                      <td className="px-6 py-4 font-bold text-red-900">POUT-9920</td>
                      <td className="px-6 py-4 text-stone-900 font-sans font-bold">Local Artisan Co-op <span className="font-normal text-stone-500 ml-1">(ART-12)</span></td>
                      <td className="px-6 py-4 text-right text-stone-600">₹8,400.00</td>
                      <td className="px-6 py-4 text-right font-black text-stone-900">₹7,140.00</td>
                      <td className="px-6 py-4 text-center"><span className="bg-red-100 text-red-800 px-2 py-0.5 rounded font-sans font-bold text-[10px] uppercase">Failed</span></td>
                      <td className="px-6 py-4 text-stone-500">27 Aug 2026</td>
                      <td className="px-6 py-4 text-right font-sans">
                        <button className="admin-button text-xs font-bold bg-[#1a1c1e] text-white px-3 py-1.5 rounded hover:bg-stone-800 transition-colors">Investigate</button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================= VIEW: RECONCILIATION ================= */}
        {activeTab === 'reconciliation' && (
          <div className="flex-1 overflow-y-auto p-4 md:p-8 max-w-[1600px] mx-auto w-full custom-scrollbar space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-serif text-stone-900 mb-1">Reconciliation & Exceptions</h2>
                <p className="text-sm text-stone-500">Compare platform records against provider settlements and investigate anomalies.</p>
              </div>
              <button className="admin-button bg-[#1a1c1e] text-white hover:bg-stone-800 font-bold px-4 py-2 rounded-lg text-sm shadow-sm transition-colors">
                Run Daily Reconciliation
              </button>
            </div>

            <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl shadow-sm p-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="text-4xl text-emerald-500">🟢</div>
                <div>
                  <h3 className="font-bold text-stone-900">Settlement Batch AUG-26</h3>
                  <p className="text-sm text-stone-500 font-mono mt-1">Platform: ₹42,500.00 | Provider: ₹42,500.00</p>
                </div>
              </div>
              <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded text-xs font-bold uppercase tracking-wider">Matched Successfully</span>
            </div>

            <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl shadow-sm p-6 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="text-4xl text-red-500">🔴</div>
                <div>
                  <h3 className="font-bold text-stone-900">Settlement Batch AUG-25</h3>
                  <p className="text-sm text-stone-500 font-mono mt-1">Platform: ₹18,400.00 | Provider: ₹19,200.00</p>
                  <p className="text-xs text-red-600 font-bold mt-1">Mismatch: ₹800.00 Difference</p>
                </div>
              </div>
              <button className="w-full md:w-auto bg-white border border-stone-300 text-stone-800 hover:bg-stone-50 font-bold px-4 py-2 rounded-lg text-sm shadow-sm transition-colors">
                Investigate Mismatch
              </button>
            </div>
            
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 shadow-sm mt-8">
              <h3 className="font-bold text-blue-900 mb-3 flex items-center gap-2"><span>🤖</span> Financial Risk & Anomaly Detection</h3>
              <div className="bg-white p-4 rounded-lg border border-blue-100 text-sm text-stone-700">
                <p className="mb-2"><strong>Signal:</strong> Unusual Refund Activity.</p>
                <p>Host HST-102 has initiated 4 refunds in the last 24 hours (velocity anomaly). The total amount is ₹12,000.</p>
                <button className="admin-button mt-3 text-xs font-bold bg-[#1a1c1e] text-white px-3 py-1.5 rounded hover:bg-stone-800 transition-colors">Review Host Activity</button>
              </div>
            </div>

          </div>
        )}

      </main>

      {/* Refund Modal */}
      {refundModal && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden">
            <div className="p-6 border-b bg-amber-50 border-amber-100">
              <h3 className="text-xl font-bold text-amber-900 mb-1">Confirm Refund</h3>
              <p className="text-sm text-amber-800 opacity-80 font-mono">Transaction: {refundModal}</p>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="bg-stone-50 p-4 rounded-lg border border-stone-200 font-mono text-sm space-y-2">
                <div className="flex justify-between">
                  <span className="text-stone-500 font-sans">Original Amount</span>
                  <span className="text-stone-900">₹4,500.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500 font-sans">Eligible for Refund</span>
                  <span className="text-stone-900 font-bold">₹4,500.00</span>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-bold text-stone-700 mb-1">Refund Amount</label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 font-mono text-stone-500">₹</span>
                  <input type="text" className="w-full pl-7 pr-4 py-2.5 text-sm font-mono border border-stone-300 rounded-lg focus:outline-none focus:border-stone-900 bg-white" defaultValue="4500.00" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-bold text-stone-700 mb-1">Reason</label>
                <select className="w-full border border-stone-300 rounded-lg p-2.5 text-sm focus:outline-none focus:border-stone-900 bg-white">
                  <option>Customer Cancellation (Policy)</option>
                  <option>Host Cancellation</option>
                  <option>Service Not Delivered</option>
                  <option>Duplicate Charge</option>
                </select>
              </div>

              <div className="bg-red-50 p-3 rounded-lg border border-red-100 flex items-start gap-2">
                <span className="text-red-500 font-bold">⚠️</span>
                <p className="text-xs text-red-800">This action cannot be undone. An audit record will be created under your Admin ID.</p>
              </div>
            </div>
            
            <div className="p-4 border-t border-stone-100 bg-stone-50 flex justify-end gap-3">
              <button 
                onClick={() => setRefundModal(null)}
                className="px-5 py-2.5 text-sm font-bold text-stone-600 hover:text-stone-900 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => setRefundModal(null)}
                className="px-6 py-2.5 text-sm font-bold text-white bg-amber-600 hover:bg-amber-700 rounded-xl shadow-sm transition-colors"
              >
                Confirm Refund
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}
