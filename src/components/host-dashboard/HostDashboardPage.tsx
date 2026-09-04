import { useState } from 'react'

export interface HostDashboardPageProps {
  onNavigate: (href: string) => void
}

type TabType = 'overview' | 'listings' | 'calendar' | 'bookings' | 'reviews' | 'earnings' | 'analytics' | 'sustainability' | 'verification'

export function HostDashboardPage({ onNavigate }: HostDashboardPageProps) {
  const [activeTab, setActiveTab] = useState<TabType>('overview')

  const tabs: { id: TabType; label: string; icon: string }[] = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'listings', label: 'Listings', icon: '📝' },
    { id: 'calendar', label: 'Calendar', icon: '📅' },
    { id: 'bookings', label: 'Bookings', icon: '🎟️' },
    { id: 'reviews', label: 'Reviews', icon: '⭐' },
    { id: 'earnings', label: 'Earnings', icon: '₹' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
    { id: 'sustainability', label: 'Sustainability', icon: '🌿' },
    { id: 'verification', label: 'Verification', icon: '🛡️' }
  ]

  // Top Nav (Host Mode)
  const TopNav = () => (
    <header className="bg-stone-950 text-white sticky top-0 z-50 px-4 md:px-8 py-4 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-lg md:text-xl font-serif cursor-pointer" onClick={() => onNavigate('/home')}>
          <span className="text-xl md:text-2xl text-green-500">🌿</span>
          <span className="hidden md:inline">YATREN <span className="text-stone-400 text-xs font-sans tracking-widest uppercase ml-2">Host</span></span>
        </div>
      </div>
      <div className="flex items-center gap-4 md:gap-6">
        <button className="text-stone-300 hover:text-white font-medium text-sm transition-colors" onClick={() => onNavigate('/home')}>Switch to Traveler</button>
        <button className="relative p-2 text-stone-300 hover:bg-stone-800 rounded-full flex items-center justify-center transition-colors">
          🔔
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <div className="w-8 h-8 md:w-10 md:h-10 bg-green-700 text-white rounded-full flex items-center justify-center font-bold shadow-sm ring-2 ring-stone-800 cursor-pointer">B</div>
      </div>
    </header>
  )

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900 pb-24 lg:pb-0 flex flex-col">
      <TopNav />

      {/* Host Profile Header */}
      <div className="bg-white border-b border-stone-200 shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center md:items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center text-2xl border border-green-200 shrink-0">
              🧑‍🎨
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-stone-900">Bipin Nayak</h1>
              <div className="flex flex-wrap items-center gap-2 mt-1">
                <span className="text-sm font-medium text-stone-600">Khunti Artisan Cooperative</span>
                <span className="text-stone-300">•</span>
                <span className="text-xs font-bold text-green-700 bg-green-50 px-2 py-0.5 rounded border border-green-200 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-600"></span> Verified
                </span>
              </div>
            </div>
          </div>
          <button className="text-xs font-bold text-stone-600 bg-stone-100 px-4 py-2 rounded-lg hover:bg-stone-200 transition-colors border border-stone-200">
            View Public Profile
          </button>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1 flex flex-col md:flex-row gap-8">
        
        {/* Desktop Sidebar */}
        <aside className="w-full md:w-56 lg:w-64 shrink-0 hidden md:block">
          <nav className="space-y-1 sticky top-[100px]">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm font-bold rounded-xl transition-colors ${activeTab === tab.id ? 'bg-stone-900 text-white shadow-sm' : 'text-stone-600 hover:bg-stone-200 hover:text-stone-900'}`}
              >
                <span className="text-lg w-6 text-center">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Mobile Horizontal Tabs */}
        <div className="md:hidden overflow-x-auto hide-scrollbar flex gap-2 pb-2 shrink-0 border-b border-stone-200 -mx-4 px-4">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-full transition-colors whitespace-nowrap border ${activeTab === tab.id ? 'bg-stone-900 text-white border-stone-900' : 'bg-white text-stone-600 border-stone-200 shadow-sm'}`}
            >
              <span>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 animate-in fade-in duration-300 min-h-[500px]">
          
          {/* ================= OVERVIEW ================= */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-serif text-green-950 mb-1">Good Morning, Bipin</h2>
                <p className="text-sm text-stone-500">Here's what's happening with your tourism business today.</p>
              </div>

              {/* Action Required */}
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3 shadow-sm">
                <span className="text-amber-700 text-xl shrink-0">⚠️</span>
                <div className="flex-1">
                  <h4 className="font-bold text-amber-900 text-sm">Action Required</h4>
                  <p className="text-xs text-amber-800 mb-2">You have 1 booking request awaiting confirmation and a missing sustainability document.</p>
                  <div className="flex gap-2">
                    <button className="text-xs font-bold bg-amber-200 text-amber-900 px-3 py-1.5 rounded hover:bg-amber-300 transition-colors">Review Booking</button>
                    <button className="text-xs font-bold text-amber-900 bg-amber-100 px-3 py-1.5 rounded hover:bg-amber-200 transition-colors">Fix Document</button>
                  </div>
                </div>
              </div>

              {/* KPIs */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm">
                  <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">Active Listings</div>
                  <div className="text-3xl font-bold text-stone-900">8</div>
                </div>
                <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm">
                  <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">Upcoming</div>
                  <div className="text-3xl font-bold text-stone-900">24</div>
                </div>
                <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm">
                  <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">This Month</div>
                  <div className="text-3xl font-bold text-stone-900 font-mono">₹84.5k</div>
                </div>
                <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
                  <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">Avg Rating</div>
                  <div className="text-3xl font-bold text-stone-900 flex items-center gap-1">4.8 <span className="text-lg text-amber-500">⭐</span></div>
                </div>
              </div>

              {/* Today's Schedule */}
              <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm">
                <div className="p-5 border-b border-stone-100 flex justify-between items-center">
                  <h3 className="font-bold text-stone-900">Today's Activities</h3>
                  <button className="text-xs font-bold text-stone-500 hover:text-stone-900">View Calendar</button>
                </div>
                <div className="p-0 divide-y divide-stone-100">
                  <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-stone-50 transition-colors">
                    <div className="flex gap-4 items-start">
                      <div className="w-16 text-center shrink-0">
                        <div className="text-lg font-bold text-stone-900">10:00</div>
                        <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider">AM</div>
                      </div>
                      <div className="w-1 h-12 bg-green-500 rounded-full shrink-0"></div>
                      <div>
                        <h4 className="font-bold text-stone-900 mb-0.5">Dokra Craft Casting Workshop</h4>
                        <div className="flex flex-wrap gap-3 text-xs text-stone-600">
                          <span className="flex items-center gap-1">👥 4 Guests (Priya S. +3)</span>
                          <span className="font-bold text-green-700 bg-green-50 px-1.5 py-0.5 rounded border border-green-200">Confirmed</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <button className="text-xs font-bold text-stone-700 bg-white border border-stone-200 px-3 py-1.5 rounded hover:bg-stone-50 shadow-sm">Message</button>
                      <button className="text-xs font-bold text-white bg-stone-900 px-3 py-1.5 rounded hover:bg-stone-800 shadow-sm">View Booking</button>
                    </div>
                  </div>

                  <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-stone-50 transition-colors opacity-60">
                    <div className="flex gap-4 items-start">
                      <div className="w-16 text-center shrink-0">
                        <div className="text-lg font-bold text-stone-900">02:00</div>
                        <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider">PM</div>
                      </div>
                      <div className="w-1 h-12 bg-stone-300 rounded-full shrink-0"></div>
                      <div>
                        <h4 className="font-bold text-stone-900 mb-0.5">Village Walk & Local Lunch</h4>
                        <div className="flex flex-wrap gap-3 text-xs text-stone-600">
                          <span className="flex items-center gap-1">👥 2 Guests</span>
                          <span className="font-bold text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-200">Completed</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 shadow-sm">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-bold text-blue-900 flex items-center gap-2"><span>🤖</span> Business Insights</h4>
                </div>
                <p className="text-sm text-blue-800 mb-3">Your Saturday slots for the Dokra Workshop have higher demand than weekdays. Consider adding an additional afternoon slot this weekend.</p>
                <button className="text-xs font-bold text-blue-900 bg-white border border-blue-300 px-3 py-1.5 rounded shadow-sm hover:bg-blue-50">Manage Availability</button>
              </div>

            </div>
          )}

          {/* ================= LISTINGS ================= */}
          {activeTab === 'listings' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-serif text-green-950 mb-1">My Listings</h2>
                  <p className="text-sm text-stone-500">Manage your experiences, stays, and craft products.</p>
                </div>
                <button className="bg-green-700 text-white font-bold px-4 py-2 rounded-lg text-sm hover:bg-green-800 shadow-sm transition-colors">+ Create Listing</button>
              </div>

              <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-stone-50 border-b border-stone-200">
                      <tr>
                        <th className="px-6 py-4 font-bold text-stone-500 uppercase tracking-wider text-xs">Listing</th>
                        <th className="px-6 py-4 font-bold text-stone-500 uppercase tracking-wider text-xs">Type</th>
                        <th className="px-6 py-4 font-bold text-stone-500 uppercase tracking-wider text-xs">Status</th>
                        <th className="px-6 py-4 font-bold text-stone-500 uppercase tracking-wider text-xs text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      <tr className="hover:bg-stone-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-stone-200 rounded flex items-center justify-center text-xl shrink-0">🎨</div>
                            <div>
                              <div className="font-bold text-stone-900">Dokra Craft Casting Workshop</div>
                              <div className="text-xs text-stone-500">Khunti • ₹850</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-stone-600 font-medium">Experience</td>
                        <td className="px-6 py-4">
                          <span className="text-[10px] font-bold text-green-700 bg-green-50 px-2 py-1 rounded border border-green-200 uppercase tracking-wider">Published</span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="text-stone-500 hover:text-stone-900 font-bold px-2">Edit</button>
                          <button className="text-stone-500 hover:text-stone-900 font-bold px-2">Pause</button>
                        </td>
                      </tr>
                      <tr className="hover:bg-stone-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-stone-200 rounded flex items-center justify-center text-xl shrink-0">🎋</div>
                            <div>
                              <div className="font-bold text-stone-900">Handwoven Bamboo Storage Basket</div>
                              <div className="text-xs text-stone-500">Product • ₹1,200</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-stone-600 font-medium">Craft</td>
                        <td className="px-6 py-4">
                          <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-1 rounded border border-amber-200 uppercase tracking-wider">Under Review</span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="text-stone-500 hover:text-stone-900 font-bold px-2">Edit</button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ================= BOOKINGS ================= */}
          {activeTab === 'bookings' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-serif text-green-950 mb-1">Bookings</h2>
                <p className="text-sm text-stone-500">Manage your upcoming and past reservations.</p>
              </div>

              <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
                <button className="bg-stone-900 text-white font-bold px-4 py-2 rounded-lg text-sm whitespace-nowrap">Upcoming (24)</button>
                <button className="bg-white border border-stone-200 text-stone-600 hover:bg-stone-50 font-bold px-4 py-2 rounded-lg text-sm whitespace-nowrap">Pending Requests (1)</button>
                <button className="bg-white border border-stone-200 text-stone-600 hover:bg-stone-50 font-bold px-4 py-2 rounded-lg text-sm whitespace-nowrap">Completed</button>
                <button className="bg-white border border-stone-200 text-stone-600 hover:bg-stone-50 font-bold px-4 py-2 rounded-lg text-sm whitespace-nowrap">Cancelled</button>
              </div>

              <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm">
                <div className="p-4 border-b border-stone-100 flex gap-4">
                  <input type="text" placeholder="Search by guest name or booking ID..." className="flex-1 bg-stone-50 border border-stone-200 rounded-lg p-2 text-sm focus:outline-none focus:border-green-500" />
                  <button className="text-stone-600 bg-stone-100 px-4 py-2 rounded-lg text-sm font-bold border border-stone-200">Filter</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-stone-50 border-b border-stone-200">
                      <tr>
                        <th className="px-6 py-4 font-bold text-stone-500 uppercase tracking-wider text-xs">Guest</th>
                        <th className="px-6 py-4 font-bold text-stone-500 uppercase tracking-wider text-xs">Listing & Date</th>
                        <th className="px-6 py-4 font-bold text-stone-500 uppercase tracking-wider text-xs">Status</th>
                        <th className="px-6 py-4 font-bold text-stone-500 uppercase tracking-wider text-xs text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      <tr className="hover:bg-stone-50 transition-colors cursor-pointer">
                        <td className="px-6 py-4">
                          <div className="font-bold text-stone-900">Priya Sharma</div>
                          <div className="text-xs text-stone-500">4 Guests</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="font-bold text-stone-900">Dokra Craft Workshop</div>
                          <div className="text-xs text-stone-500">Today, 10:00 AM</div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-[10px] font-bold text-green-700 bg-green-50 px-2 py-1 rounded border border-green-200 uppercase tracking-wider">Confirmed</span>
                        </td>
                        <td className="px-6 py-4 text-right font-mono font-bold text-stone-900">
                          ₹3,400
                        </td>
                      </tr>
                      <tr className="hover:bg-stone-50 transition-colors cursor-pointer">
                        <td className="px-6 py-4">
                          <div className="font-bold text-stone-900">Amit Patel</div>
                          <div className="text-xs text-stone-500">2 Guests • <span className="text-amber-600 font-bold">Special Request</span></div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="font-bold text-stone-900">Dokra Craft Workshop</div>
                          <div className="text-xs text-stone-500">Tomorrow, 10:00 AM</div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-1 rounded border border-amber-200 uppercase tracking-wider">Pending</span>
                        </td>
                        <td className="px-6 py-4 text-right font-mono font-bold text-stone-900">
                          ₹1,700
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ================= EARNINGS ================= */}
          {activeTab === 'earnings' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-serif text-green-950 mb-1">Earnings & Payouts</h2>
                  <p className="text-sm text-stone-500">Track your revenue and manage payouts.</p>
                </div>
                <button className="bg-white border border-stone-200 text-stone-600 font-bold px-4 py-2 rounded-lg text-sm hover:bg-stone-50 shadow-sm flex items-center gap-2">
                  <span>⬇️</span> Export CSV
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm">
                  <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">Gross Bookings</div>
                  <div className="text-2xl font-bold text-stone-900 font-mono">₹92,000</div>
                </div>
                <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm">
                  <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">Platform Fees</div>
                  <div className="text-2xl font-bold text-red-600 font-mono">-₹7,500</div>
                </div>
                <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm">
                  <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">Net Earnings</div>
                  <div className="text-2xl font-bold text-green-700 font-mono">₹84,500</div>
                </div>
                <div className="bg-stone-900 rounded-2xl p-5 shadow-sm text-white">
                  <div className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">Next Payout</div>
                  <div className="text-2xl font-bold font-mono">₹12,400</div>
                  <div className="text-[10px] text-stone-400 mt-1">Expected Aug 30</div>
                </div>
              </div>

              <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm">
                <div className="p-5 border-b border-stone-100 flex justify-between items-center">
                  <h3 className="font-bold text-stone-900">Transaction History</h3>
                  <div className="text-sm font-bold text-stone-500">August 2026</div>
                </div>
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-stone-50 border-b border-stone-200">
                    <tr>
                      <th className="px-6 py-4 font-bold text-stone-500 uppercase tracking-wider text-xs">Date</th>
                      <th className="px-6 py-4 font-bold text-stone-500 uppercase tracking-wider text-xs">Details</th>
                      <th className="px-6 py-4 font-bold text-stone-500 uppercase tracking-wider text-xs text-right">Net Amount</th>
                      <th className="px-6 py-4 font-bold text-stone-500 uppercase tracking-wider text-xs">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    <tr className="hover:bg-stone-50 transition-colors">
                      <td className="px-6 py-4 text-stone-600">Aug 27, 2026</td>
                      <td className="px-6 py-4">
                        <div className="font-bold text-stone-900">Payout to Bank Acc ending in *4421</div>
                      </td>
                      <td className="px-6 py-4 text-right font-mono font-bold text-stone-900">₹45,200</td>
                      <td className="px-6 py-4">
                        <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-1 rounded border border-amber-200 uppercase tracking-wider">Processing</span>
                      </td>
                    </tr>
                    <tr className="hover:bg-stone-50 transition-colors">
                      <td className="px-6 py-4 text-stone-600">Aug 25, 2026</td>
                      <td className="px-6 py-4">
                        <div className="font-bold text-stone-900">Booking: Dokra Workshop</div>
                        <div className="text-xs text-stone-500">ID: BKG-9921 (Gross: ₹3,400)</div>
                      </td>
                      <td className="px-6 py-4 text-right font-mono font-bold text-green-700">+₹3,150</td>
                      <td className="px-6 py-4">
                        <span className="text-[10px] font-bold text-stone-600 bg-stone-100 px-2 py-1 rounded border border-stone-200 uppercase tracking-wider">Settled</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ================= VERIFICATION & SUSTAINABILITY ================= */}
          {activeTab === 'verification' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div>
                <h2 className="text-2xl font-serif text-green-950 mb-1">Verification & Trust</h2>
                <p className="text-sm text-stone-500">Manage your business credentials and sustainability evidence.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm">
                  <h3 className="font-bold text-stone-900 mb-4 border-b border-stone-100 pb-2">Business Identity</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-bold text-stone-900 text-sm">Host Identity</div>
                        <div className="text-xs text-stone-500">Government ID</div>
                      </div>
                      <span className="text-[10px] font-bold text-green-700 bg-green-50 px-2 py-1 rounded border border-green-200 uppercase tracking-wider">Verified</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-bold text-stone-900 text-sm">Business Registration</div>
                        <div className="text-xs text-stone-500">Cooperative License</div>
                      </div>
                      <span className="text-[10px] font-bold text-green-700 bg-green-50 px-2 py-1 rounded border border-green-200 uppercase tracking-wider">Verified</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-bold text-stone-900 text-sm">Bank Account</div>
                        <div className="text-xs text-stone-500">Ends in *4421</div>
                      </div>
                      <span className="text-[10px] font-bold text-green-700 bg-green-50 px-2 py-1 rounded border border-green-200 uppercase tracking-wider">Verified</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm">
                  <h3 className="font-bold text-stone-900 mb-4 border-b border-stone-100 pb-2 flex items-center justify-between">
                    <span>Sustainability Claims</span>
                    <span className="text-xl">🌿</span>
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-bold text-stone-900 text-sm">Local Employment</div>
                        <div className="text-xs text-stone-500 max-w-xs">100% local artisan cooperative employment.</div>
                      </div>
                      <span className="text-[10px] font-bold text-green-700 bg-green-50 px-2 py-1 rounded border border-green-200 uppercase tracking-wider shrink-0">Verified</span>
                    </div>
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-bold text-stone-900 text-sm">Fair Trade Certification</div>
                        <div className="text-xs text-stone-500">Annual renewal required.</div>
                      </div>
                      <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-1 rounded border border-amber-200 uppercase tracking-wider shrink-0">Under Review</span>
                    </div>
                    <button className="w-full text-xs font-bold text-stone-600 bg-stone-50 border border-stone-200 py-2 rounded-lg hover:bg-stone-100 transition-colors mt-2">
                      Upload New Evidence
                    </button>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* Fallbacks */}
          {['calendar', 'reviews', 'analytics', 'sustainability'].includes(activeTab) && (
            <div className="py-20 flex flex-col items-center justify-center text-center bg-white border border-stone-200 rounded-2xl shadow-sm">
              <span className="text-5xl mb-4 text-stone-300">
                {activeTab === 'calendar' ? '📅' : activeTab === 'reviews' ? '⭐' : activeTab === 'analytics' ? '📈' : '🌿'}
              </span>
              <h3 className="text-xl font-bold text-stone-900 capitalize mb-2">{activeTab} Module</h3>
              <p className="text-sm text-stone-500 max-w-sm">This module architecture is established and ready for real data integration.</p>
            </div>
          )}

        </div>
      </main>
      
      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 p-3 pb-safe z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] flex items-center justify-between gap-3">
        {tabs.slice(0, 5).map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex flex-col items-center gap-1 w-16 ${activeTab === tab.id ? 'text-stone-900' : 'text-stone-400'}`}>
            <span className="text-xl">{tab.icon}</span>
            <span className="text-[10px] font-bold truncate w-full text-center">{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
