import { useState } from 'react'

export interface AdminFinancialReportsWorkspaceProps {
  onNavigate: (href: string) => void
}

type FinanceTab = 'overview' | 'payouts' | 'refunds' | 'reconciliation'

export function AdminFinancialReportsWorkspace({ onNavigate }: AdminFinancialReportsWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<FinanceTab>('overview')
  const [showDefinitions, setShowDefinitions] = useState(false)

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
        <div className="w-8 h-8 bg-emerald-700 text-white rounded-full flex items-center justify-center font-bold text-xs">FA</div>
      </div>
    </header>
  )

  return (
    <div className="min-h-screen bg-stone-100 font-sans text-stone-900 pb-24 lg:pb-0 flex flex-col overflow-hidden">
      <TopNav />

      {/* Sub Header for Finance Workspace */}
      <div className="bg-white border-b border-stone-200 shrink-0 shadow-sm z-40">
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-serif text-stone-900 mb-0.5 flex items-center gap-2">Revenue & Financial Reports</h1>
            <p className="text-xs text-stone-500 font-medium">Monitor platform revenue, payouts, refunds, fees, and reconciliation.</p>
          </div>
          
          <div className="flex flex-col items-end gap-2">
            <div className="flex gap-4 text-xs font-bold overflow-x-auto hide-scrollbar w-full lg:w-auto">
              <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
                <span className="text-stone-400 uppercase tracking-wider text-[10px]">Gross Booking Value (INR)</span>
                <span className="text-stone-900 text-lg font-mono">₹4.2M</span>
              </div>
              <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
                <span className="text-stone-400 uppercase tracking-wider text-[10px]">Marketplace GMV</span>
                <span className="text-stone-900 text-lg font-mono">₹1.8M</span>
              </div>
              <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
                <span className="text-emerald-500 uppercase tracking-wider text-[10px]">Net Platform Revenue</span>
                <span className="text-emerald-600 text-lg font-mono">₹824K</span>
              </div>
              <div className="flex flex-col items-center px-4 shrink-0">
                <span className="text-amber-500 uppercase tracking-wider text-[10px]">Pending Payouts</span>
                <span className="text-amber-600 text-lg font-mono">₹1.1M</span>
              </div>
            </div>
          </div>
        </div>

        {/* View Toggle / Tabs */}
        <div className="px-4 sm:px-6 lg:px-8 flex justify-between border-t border-stone-100 overflow-x-auto hide-scrollbar">
          <div className="flex gap-4">
            {[
              { id: 'overview', label: 'Revenue Overview' },
              { id: 'payouts', label: 'Host & Artisan Payouts' },
              { id: 'refunds', label: 'Refunds & Adjustments' },
              { id: 'reconciliation', label: 'Reconciliation' }
            ].map(tab => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id as FinanceTab)} 
                className={`py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${activeTab === tab.id ? 'border-[#1a1c1e] text-stone-900' : 'border-transparent text-stone-500 hover:text-stone-700'}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3 py-2">
            <button onClick={() => setShowDefinitions(!showDefinitions)} className="text-stone-500 hover:text-[#1a1c1e] text-xs font-bold transition-colors">
              ℹ️ Accounting Definitions
            </button>
            <span className="bg-stone-200 text-stone-600 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">Period: Last 30 Days</span>
            <button className="bg-stone-200 text-stone-700 px-4 py-1.5 rounded text-xs font-bold shadow-sm hover:bg-stone-300 transition-colors">
              Export Report
            </button>
          </div>
        </div>
      </div>

      <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 max-w-[1800px] mx-auto w-full custom-scrollbar space-y-6">

        {/* DEFINITIONS OVERLAY */}
        {showDefinitions && (
          <div className="bg-white border border-[#1a1c1e] rounded-xl p-6 shadow-sm animate-fade-in-up">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-serif text-lg text-stone-900">Accounting Definitions</h3>
              <button onClick={() => setShowDefinitions(false)} className="text-stone-400 hover:text-stone-900">✖</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
              <div>
                <h4 className="font-bold text-stone-900 mb-1">GMV (Gross Merchandise Value)</h4>
                <p className="text-stone-600 text-xs">Total value of marketplace merchandise sold over a given period, prior to deduction of any fees or expenses.</p>
              </div>
              <div>
                <h4 className="font-bold text-stone-900 mb-1">Gross Booking Value</h4>
                <p className="text-stone-600 text-xs">Total amount charged to travelers for bookings and experiences, inclusive of taxes and platform fees.</p>
              </div>
              <div>
                <h4 className="font-bold text-stone-900 mb-1">Net Platform Revenue</h4>
                <p className="text-stone-600 text-xs">Platform Commissions + Service Fees - Payment Provider Fees - Refunds. This is the actual recognized revenue for YATREN.</p>
              </div>
              <div>
                <h4 className="font-bold text-stone-900 mb-1">Payout</h4>
                <p className="text-stone-600 text-xs">Funds successfully transferred to a Host or Artisan after deducting applicable platform commissions and taxes.</p>
              </div>
              <div>
                <h4 className="font-bold text-stone-900 mb-1">Refund</h4>
                <p className="text-stone-600 text-xs">Funds returned to a traveler/buyer due to cancellation, dispute, or service failure. Reduces Net Revenue.</p>
              </div>
              <div>
                <h4 className="font-bold text-stone-900 mb-1">Reconciliation Exception</h4>
                <p className="text-stone-600 text-xs">A mismatch between the platform's internal ledger and the payment provider's settlement records.</p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-stone-200 text-[10px] text-stone-500 uppercase tracking-wider font-bold flex gap-4">
              <span>Currency: INR (₹)</span>
              <span>Timezone: Asia/Kolkata (IST)</span>
              <span className="text-amber-600">Note: Reporting view only. Not a certified tax document.</span>
            </div>
          </div>
        )}

        {/* ================= VIEW: OVERVIEW ================= */}
        {activeTab === 'overview' && (
          <div className="space-y-6 animate-fade-in-up">
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Chart Placeholder */}
              <div className="admin-card animate-admin-fade-in lg:col-span-2 bg-white border border-stone-200 rounded-xl p-6 shadow-sm flex flex-col">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-stone-900">Platform Revenue Trend</h3>
                  <select className="bg-stone-50 border border-stone-300 rounded text-xs font-bold py-1 px-2 outline-none">
                    <option>Daily</option>
                    <option>Weekly</option>
                  </select>
                </div>
                <div className="flex-1 min-h-[240px] flex items-end gap-2 pt-10">
                  {/* Mock Chart Bars */}
                  {[40, 60, 45, 80, 65, 90, 85, 110, 95, 120, 100, 140].map((h, i) => (
                    <div key={i} className="flex-1 bg-emerald-100 hover:bg-emerald-200 transition-colors rounded-t-sm relative group cursor-crosshair" style={{ height: `${h}%` }}>
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-stone-900 text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity font-mono z-10 whitespace-nowrap">₹{(h * 1.2).toFixed(1)}K</div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between mt-4 text-[10px] font-mono text-stone-400 border-t border-stone-100 pt-2">
                  <span>Aug 1</span>
                  <span>Aug 15</span>
                  <span>Aug 27</span>
                </div>
              </div>

              {/* Revenue Breakdown */}
              <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl shadow-sm flex flex-col overflow-hidden">
                <div className="p-5 border-b border-stone-200 bg-stone-50">
                  <h3 className="font-bold text-stone-900">Revenue by Category</h3>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-center space-y-6">
                  
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <span className="text-stone-700">Eco Stays & Bookings</span>
                      <span className="font-mono text-stone-900">₹510K</span>
                    </div>
                    <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden"><div className="bg-emerald-500 w-[60%] h-full"></div></div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <span className="text-stone-700">Marketplace Commission</span>
                      <span className="font-mono text-stone-900">₹214K</span>
                    </div>
                    <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden"><div className="bg-amber-500 w-[25%] h-full"></div></div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <span className="text-stone-700">Experiences & Tours</span>
                      <span className="font-mono text-stone-900">₹100K</span>
                    </div>
                    <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden"><div className="bg-blue-500 w-[15%] h-full"></div></div>
                  </div>

                </div>
                <div className="p-4 border-t border-stone-100 bg-stone-50 text-[10px] text-stone-500 flex justify-between font-bold">
                  <span>Total Net Revenue</span>
                  <span className="font-mono text-stone-900">₹824K</span>
                </div>
              </div>
            </div>

            {/* Commission Rate Config */}
            <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl p-6 shadow-sm">
              <h3 className="font-bold text-stone-900 mb-4 text-sm">Active Commission Rates</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="border border-stone-200 rounded-lg p-4">
                  <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1">Eco Stays</div>
                  <div className="text-xl font-mono text-stone-900 mb-2">12.0%</div>
                  <div className="text-[10px] text-stone-400">Base rate per booking</div>
                </div>
                <div className="border border-stone-200 rounded-lg p-4">
                  <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1">Experiences</div>
                  <div className="text-xl font-mono text-stone-900 mb-2">15.0%</div>
                  <div className="text-[10px] text-stone-400">Base rate per participant</div>
                </div>
                <div className="border border-stone-200 rounded-lg p-4">
                  <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1">Marketplace (Artisan)</div>
                  <div className="text-xl font-mono text-stone-900 mb-2">5.0%</div>
                  <div className="text-[10px] text-stone-400">Subsidized local rate</div>
                </div>
                <div className="border border-dashed border-stone-300 rounded-lg p-4 flex items-center justify-center cursor-pointer hover:bg-stone-50 transition-colors">
                  <span className="text-xs font-bold text-stone-600">View Rate History →</span>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* ================= VIEW: PAYOUTS ================= */}
        {activeTab === 'payouts' && (
          <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm animate-fade-in-up">
            <div className="p-4 border-b border-stone-200 flex flex-col md:flex-row justify-between items-center gap-4 bg-stone-50">
              <div className="flex gap-2">
                <select className="bg-white border border-stone-300 rounded-lg text-xs font-bold py-2 px-3 outline-none">
                  <option>All Payees (Hosts & Artisans)</option>
                  <option>Hosts Only</option>
                  <option>Artisans Only</option>
                </select>
                <select className="bg-white border border-stone-300 rounded-lg text-xs font-bold py-2 px-3 outline-none">
                  <option>Status: Pending Approval</option>
                  <option>Status: Paid</option>
                  <option>Status: Failed</option>
                </select>
              </div>
              <button className="admin-button bg-[#1a1c1e] text-white px-4 py-2 rounded-lg text-xs font-bold shadow-sm hover:bg-stone-800 transition-colors flex items-center gap-2">
                <span>✓</span> Approve Batch Payouts
              </button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-stone-50 border-b border-stone-200">
                  <tr>
                    <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Recipient</th>
                    <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Type / Related Record</th>
                    <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px] text-right">Gross (INR)</th>
                    <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px] text-right">Commission (INR)</th>
                    <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px] text-right">Net Payout (INR)</th>
                    <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  
                  {/* Pending Payout */}
                  <tr className="admin-row transition-colors">
                    <td className="px-5 py-4">
                      <div className="font-bold text-stone-900">A. Kerketta</div>
                      <div className="text-[10px] text-stone-500 font-mono">Bank: ****4892</div>
                    </td>
                    <td className="px-5 py-4 text-xs">
                      <div className="font-bold text-stone-700">Booking: Netarhat Eco Lodge</div>
                      <div className="text-[10px] text-stone-400 font-mono">BK-9428 • Checkout completed</div>
                    </td>
                    <td className="px-5 py-4 font-mono text-right text-stone-600">12,500.00</td>
                    <td className="px-5 py-4 font-mono text-right text-red-600">-1,500.00</td>
                    <td className="px-5 py-4 font-mono text-right font-bold text-stone-900">11,000.00</td>
                    <td className="px-5 py-4"><span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-amber-200">Pending</span></td>
                  </tr>

                  {/* Pending Artisan Payout */}
                  <tr className="admin-row transition-colors">
                    <td className="px-5 py-4">
                      <div className="font-bold text-stone-900">R. Munda</div>
                      <div className="text-[10px] text-stone-500 font-mono">Bank: ****1102</div>
                    </td>
                    <td className="px-5 py-4 text-xs">
                      <div className="font-bold text-stone-700">Order: Sohrai Painting</div>
                      <div className="text-[10px] text-stone-400 font-mono">ORD-102 • Delivered</div>
                    </td>
                    <td className="px-5 py-4 font-mono text-right text-stone-600">4,000.00</td>
                    <td className="px-5 py-4 font-mono text-right text-red-600">-200.00</td>
                    <td className="px-5 py-4 font-mono text-right font-bold text-stone-900">3,800.00</td>
                    <td className="px-5 py-4"><span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-amber-200">Pending</span></td>
                  </tr>
                  
                  {/* Failed Payout */}
                  <tr className="hover:bg-red-50/30 transition-colors bg-red-50/10">
                    <td className="px-5 py-4">
                      <div className="font-bold text-stone-900">S. Devi</div>
                      <div className="text-[10px] text-red-600 font-mono font-bold">Bank: Routing Error</div>
                    </td>
                    <td className="px-5 py-4 text-xs">
                      <div className="font-bold text-stone-700">Booking: Betla Safari Stay</div>
                      <div className="text-[10px] text-stone-400 font-mono">BK-9411 • Checkout completed</div>
                    </td>
                    <td className="px-5 py-4 font-mono text-right text-stone-600">8,000.00</td>
                    <td className="px-5 py-4 font-mono text-right text-red-600">-960.00</td>
                    <td className="px-5 py-4 font-mono text-right font-bold text-stone-900">7,040.00</td>
                    <td className="px-5 py-4"><span className="bg-red-100 text-red-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-red-200">Failed</span></td>
                  </tr>

                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ================= VIEW: RECONCILIATION ================= */}
        {activeTab === 'reconciliation' && (
          <div className="space-y-6 animate-fade-in-up">
            
            <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="font-bold text-stone-900">Automated Ledger Reconciliation</h3>
                  <p className="text-xs text-stone-500">Comparing YATREN internal ledger vs. Payment Gateway settlements.</p>
                </div>
                <div className="flex gap-2">
                  <button className="bg-stone-100 border border-stone-200 text-stone-700 px-4 py-2 rounded text-xs font-bold hover:bg-stone-200 transition-colors">Import Settlement CSV</button>
                  <button className="admin-button bg-[#1a1c1e] text-white px-4 py-2 rounded text-xs font-bold shadow-sm hover:bg-stone-800 transition-colors">Run Reconciliation</button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                  <div className="text-xl font-bold text-emerald-800 mb-1">2,410</div>
                  <div className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">🟢 Transactions Matched</div>
                </div>
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 relative overflow-hidden">
                  <div className="absolute right-2 top-2 w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  <div className="text-xl font-bold text-red-800 mb-1">2</div>
                  <div className="text-[10px] font-bold text-red-700 uppercase tracking-wider">🔴 Unreconciled Exceptions</div>
                </div>
                <div className="bg-stone-50 border border-stone-200 rounded-lg p-4">
                  <div className="text-xl font-bold text-stone-800 mb-1 font-mono">₹4,200.00</div>
                  <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider">Unreconciled Value</div>
                </div>
              </div>

              {/* Exception Table */}
              <h4 className="font-bold text-stone-900 text-sm mb-3">Reconciliation Exceptions</h4>
              <div className="border border-red-200 rounded-lg overflow-hidden">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-red-50 border-b border-red-200">
                    <tr>
                      <th className="px-4 py-3 font-bold text-red-800 uppercase tracking-wider text-[10px]">Transaction ID</th>
                      <th className="px-4 py-3 font-bold text-red-800 uppercase tracking-wider text-[10px]">Exception Type</th>
                      <th className="px-4 py-3 font-bold text-red-800 uppercase tracking-wider text-[10px] text-right">Platform Amount</th>
                      <th className="px-4 py-3 font-bold text-red-800 uppercase tracking-wider text-[10px] text-right">Provider Amount</th>
                      <th className="px-4 py-3 font-bold text-red-800 uppercase tracking-wider text-[10px] text-right">Difference</th>
                      <th className="px-4 py-3 font-bold text-red-800 uppercase tracking-wider text-[10px] text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-red-100 bg-white">
                    <tr>
                      <td className="px-4 py-4 font-mono text-xs text-stone-600">TRX-94821</td>
                      <td className="px-4 py-4 text-xs font-bold text-stone-700">Amount Mismatch</td>
                      <td className="px-4 py-4 text-right font-mono text-xs">₹12,400.00</td>
                      <td className="px-4 py-4 text-right font-mono text-xs text-amber-600">₹12,000.00</td>
                      <td className="px-4 py-4 text-right font-mono text-xs font-bold text-red-600">₹400.00</td>
                      <td className="px-4 py-4 text-center">
                        <button className="text-[10px] bg-red-100 text-red-800 font-bold px-2 py-1 rounded hover:bg-red-200 transition-colors">Investigate</button>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-4 font-mono text-xs text-stone-600">TRX-94802</td>
                      <td className="px-4 py-4 text-xs font-bold text-stone-700">Missing in Provider</td>
                      <td className="px-4 py-4 text-right font-mono text-xs">₹3,800.00</td>
                      <td className="px-4 py-4 text-right font-mono text-xs text-stone-400">—</td>
                      <td className="px-4 py-4 text-right font-mono text-xs font-bold text-red-600">₹3,800.00</td>
                      <td className="px-4 py-4 text-center">
                        <button className="text-[10px] bg-red-100 text-red-800 font-bold px-2 py-1 rounded hover:bg-red-200 transition-colors">Investigate</button>
                      </td>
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
