import { useState, useEffect } from 'react'
import { CinematicLayout } from '../layout/CinematicLayout'
export interface HostDashboardPageProps {
  onNavigate: (href: string) => void
}

type TabType = 'overview' | 'listings' | 'calendar' | 'bookings' | 'reviews' | 'earnings' | 'analytics' | 'sustainability' | 'verification'

export function HostDashboardPage({ onNavigate }: HostDashboardPageProps) {
  const [activeTab, setActiveTab] = useState<TabType>('overview')
  const [metrics, setMetrics] = useState({
    activeListings: 0,
    upcomingBookings: 0,
    thisMonthEarnings: 0,
    avgRating: 0
  })
  const [loading, setLoading] = useState(true)

  const [bookings, setBookings] = useState<any[]>([])
  const [loadingBookings, setLoadingBookings] = useState(false)

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const { supabase } = await import('../../lib/supabase');
        const { data: { session } } = await supabase.auth.getSession();
        const token = session?.access_token || '';
        
        const res = await fetch('/api/v1/host/metrics', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data?.metrics) {
            setMetrics(json.data.metrics);
          }
        }
      } catch (err) {
        console.error('Failed to fetch host metrics', err);
      } finally {
        setLoading(false);
      }
    };
    if (activeTab === 'overview') {
      fetchMetrics();
    }
  }, [activeTab])

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoadingBookings(true)
        const { supabase } = await import('../../lib/supabase');
        const { data: { session } } = await supabase.auth.getSession();
        const token = session?.access_token || '';
        
        const res = await fetch('/api/v1/host/bookings', {
          headers: { 'Authorization': `Bearer ${token}` }
        })
        const json = await res.json()
        if (json.success) {
          setBookings(json.data)
        }
      } catch (err) {
        console.error('Failed to fetch host bookings', err)
      } finally {
        setLoadingBookings(false)
      }
    }
    if (activeTab === 'bookings') {
      fetchBookings()
    }
  }, [activeTab])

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
    <header className="bg-stone-950/50 backdrop-blur-md text-white sticky top-0 z-50 px-4 md:px-8 py-4 flex items-center justify-between shrink-0 border-b border-white/10">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-lg md:text-xl font-serif cursor-pointer" onClick={() => onNavigate('/home')}>
          <span className="text-xl md:text-2xl text-green-500">🌿</span>
          <span className="hidden md:inline font-bold tracking-tight">YATREN <span className="text-stone-400 text-xs font-sans tracking-widest uppercase ml-2 border border-white/10 px-1.5 py-0.5 rounded bg-white/5">Host</span></span>
        </div>
      </div>
      <div className="flex items-center gap-4 md:gap-6">
        <button className="text-stone-300 hover:text-white font-medium text-sm transition-colors" onClick={() => onNavigate('/home')}>Switch to Traveler</button>
        <button className="relative p-2 text-stone-300 hover:bg-white/10 rounded-full flex items-center justify-center transition-colors">
          🔔
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <div className="w-8 h-8 md:w-10 md:h-10 bg-green-900/50 text-green-400 border border-green-500/30 rounded-full flex items-center justify-center font-bold shadow-sm cursor-pointer hover:bg-green-800/50 transition-colors">B</div>
      </div>
    </header>
  )

  return (
    <CinematicLayout hideHeader={true} onNavigate={onNavigate}>
      <div className="w-full flex flex-col font-sans text-white pb-24 lg:pb-0 min-h-screen">
      <TopNav />

      {/* Host Profile Header */}
      <div className="bg-black/20 backdrop-blur-md border-b border-white/10 shrink-0 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center md:items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/5 rounded-xl flex items-center justify-center text-2xl border border-white/10 shrink-0 shadow-inner">
              🧑‍🎨
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-white">Bipin Nayak</h1>
              <div className="flex flex-wrap items-center gap-2 mt-1">
                <span className="text-sm font-medium text-stone-300">Khunti Artisan Cooperative</span>
                <span className="text-stone-500">•</span>
                <span className="text-xs font-bold text-green-400 bg-green-500/10 px-2 py-0.5 rounded border border-green-500/20 flex items-center gap-1 shadow-[0_0_10px_rgba(16,185,129,0.1)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 shadow-[0_0_5px_rgba(16,185,129,0.8)] animate-pulse"></span> Verified
                </span>
              </div>
            </div>
          </div>
          <button className="text-xs font-bold text-stone-300 bg-white/5 px-4 py-2 rounded-lg hover:bg-white/10 transition-colors border border-white/10 shadow-sm backdrop-blur-md hover:text-white">
            View Public Profile
          </button>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1 flex flex-col md:flex-row gap-8 relative z-10">
        
        {/* Desktop Sidebar */}
        <aside className="w-full md:w-56 lg:w-64 shrink-0 hidden md:block">
          <nav className="space-y-1 sticky top-[100px]">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm font-bold rounded-xl transition-colors ${activeTab === tab.id ? 'bg-white/10 text-white shadow-sm border border-white/10' : 'text-stone-400 hover:bg-white/5 hover:text-stone-200'}`}
              >
                <span className="text-lg w-6 text-center">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Mobile Horizontal Tabs */}
        <div className="md:hidden overflow-x-auto hide-scrollbar flex gap-2 pb-2 shrink-0 border-b border-white/10 -mx-4 px-4">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-full transition-colors whitespace-nowrap border ${activeTab === tab.id ? 'bg-white/10 text-white border-white/20' : 'bg-transparent text-stone-400 border-white/10 shadow-sm hover:bg-white/5'}`}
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
                <h2 className="text-2xl font-serif text-white mb-1">Good Morning, Bipin</h2>
                <p className="text-sm text-stone-300">Here's what's happening with your tourism business today.</p>
              </div>

              {/* Action Required */}
              <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4 flex items-start gap-3 shadow-sm backdrop-blur-md">
                <span className="text-amber-400 text-xl shrink-0">⚠️</span>
                <div className="flex-1">
                  <h4 className="font-bold text-amber-300 text-sm">Action Required</h4>
                  <p className="text-xs text-amber-100/70 mb-2">You have 1 booking request awaiting confirmation and a missing sustainability document.</p>
                  <div className="flex gap-2">
                    <button className="text-xs font-bold bg-amber-500 text-stone-900 px-3 py-1.5 rounded hover:bg-amber-400 transition-colors shadow-[0_0_10px_rgba(245,158,11,0.3)]">Review Booking</button>
                    <button className="text-xs font-bold text-amber-300 bg-white/5 border border-amber-500/30 px-3 py-1.5 rounded hover:bg-amber-500/20 transition-colors">Fix Document</button>
                  </div>
                </div>
              </div>

              {/* KPIs */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 shadow-sm hover:bg-white/10 transition-colors cursor-pointer" onClick={() => setActiveTab('listings')}>
                  <div className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">Active Listings</div>
                  <div className="text-3xl font-bold text-white">{loading ? '...' : metrics.activeListings}</div>
                </div>
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 shadow-sm hover:bg-white/10 transition-colors cursor-pointer" onClick={() => setActiveTab('bookings')}>
                  <div className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">Upcoming</div>
                  <div className="text-3xl font-bold text-white">{loading ? '...' : metrics.upcomingBookings}</div>
                </div>
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 shadow-sm hover:bg-white/10 transition-colors cursor-pointer" onClick={() => setActiveTab('earnings')}>
                  <div className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">This Month</div>
                  <div className="text-3xl font-bold text-green-400 font-mono">₹{loading ? '...' : metrics.thisMonthEarnings}</div>
                </div>
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between hover:bg-white/10 transition-colors cursor-pointer" onClick={() => setActiveTab('reviews')}>
                  <div className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">Avg Rating</div>
                  <div className="text-3xl font-bold text-white flex items-center gap-1">{loading ? '...' : metrics.avgRating.toFixed(1)} <span className="text-lg text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]">⭐</span></div>
                </div>
              </div>

              {/* Today's Schedule */}
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden shadow-sm">
                <div className="p-5 border-b border-white/10 flex justify-between items-center bg-black/20">
                  <h3 className="font-bold text-white">Today's Activities</h3>
                  <button className="text-xs font-bold text-stone-400 hover:text-white transition-colors" onClick={() => setActiveTab('calendar')}>View Calendar</button>
                </div>
                <div className="p-0 divide-y divide-white/10">
                  <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white/5 transition-colors">
                    <div className="flex gap-4 items-start">
                      <div className="w-16 text-center shrink-0">
                        <div className="text-lg font-bold text-white">10:00</div>
                        <div className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">AM</div>
                      </div>
                      <div className="w-1 h-12 bg-green-500 rounded-full shrink-0 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></div>
                      <div>
                        <h4 className="font-bold text-white mb-0.5">Dokra Craft Casting Workshop</h4>
                        <div className="flex flex-wrap gap-3 text-xs text-stone-400">
                          <span className="flex items-center gap-1">👥 4 Guests (Priya S. +3)</span>
                          <span className="font-bold text-green-300 bg-green-500/20 px-1.5 py-0.5 rounded border border-green-500/30">Confirmed</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <button className="text-xs font-bold text-stone-300 bg-transparent border border-white/10 px-3 py-1.5 rounded hover:bg-white/5 shadow-sm transition-colors">Message</button>
                      <button className="text-xs font-bold text-stone-900 bg-white px-3 py-1.5 rounded hover:bg-stone-200 shadow-sm transition-colors">View Booking</button>
                    </div>
                  </div>

                  <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white/5 transition-colors opacity-70">
                    <div className="flex gap-4 items-start">
                      <div className="w-16 text-center shrink-0">
                        <div className="text-lg font-bold text-white">02:00</div>
                        <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider">PM</div>
                      </div>
                      <div className="w-1 h-12 bg-stone-600 rounded-full shrink-0"></div>
                      <div>
                        <h4 className="font-bold text-stone-300 mb-0.5">Village Walk & Local Lunch</h4>
                        <div className="flex flex-wrap gap-3 text-xs text-stone-500">
                          <span className="flex items-center gap-1">👥 2 Guests</span>
                          <span className="font-bold text-blue-300 bg-blue-500/20 px-1.5 py-0.5 rounded border border-blue-500/30">Completed</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-5 shadow-sm backdrop-blur-md">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-bold text-blue-300 flex items-center gap-2"><span>🤖</span> Business Insights</h4>
                </div>
                <p className="text-sm text-blue-100/80 mb-3">Your Saturday slots for the Dokra Workshop have higher demand than weekdays. Consider adding an additional afternoon slot this weekend.</p>
                <button className="text-xs font-bold text-blue-300 bg-transparent border border-blue-500/30 px-3 py-1.5 rounded shadow-sm hover:bg-blue-500/20 transition-colors">Manage Availability</button>
              </div>

            </div>
          )}

          {/* ================= LISTINGS ================= */}
          {activeTab === 'listings' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-serif text-white mb-1">My Listings</h2>
                  <p className="text-sm text-stone-300">Manage your experiences, stays, and craft products.</p>
                </div>
                <button className="bg-green-500 text-stone-900 font-bold px-4 py-2 rounded-lg text-sm hover:bg-green-400 shadow-[0_0_15px_rgba(16,185,129,0.4)] transition-colors">+ Create Listing</button>
              </div>

              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap text-stone-300">
                    <thead className="bg-black/20 border-b border-white/10">
                      <tr>
                        <th className="px-6 py-4 font-bold text-stone-400 uppercase tracking-wider text-xs">Listing</th>
                        <th className="px-6 py-4 font-bold text-stone-400 uppercase tracking-wider text-xs">Type</th>
                        <th className="px-6 py-4 font-bold text-stone-400 uppercase tracking-wider text-xs">Status</th>
                        <th className="px-6 py-4 font-bold text-stone-400 uppercase tracking-wider text-xs text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      <tr className="hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-white/10 rounded flex items-center justify-center text-xl shrink-0 shadow-inner">🎨</div>
                            <div>
                              <div className="font-bold text-white">Dokra Craft Casting Workshop</div>
                              <div className="text-xs text-stone-400">Khunti • ₹850</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-stone-300 font-medium">Experience</td>
                        <td className="px-6 py-4">
                          <span className="text-[10px] font-bold text-green-300 bg-green-500/20 px-2 py-1 rounded border border-green-500/30 uppercase tracking-wider">Published</span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="text-stone-400 hover:text-white font-bold px-2 transition-colors">Edit</button>
                          <button className="text-stone-400 hover:text-white font-bold px-2 transition-colors">Pause</button>
                        </td>
                      </tr>
                      <tr className="hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-white/10 rounded flex items-center justify-center text-xl shrink-0 shadow-inner">🎋</div>
                            <div>
                              <div className="font-bold text-white">Handwoven Bamboo Storage Basket</div>
                              <div className="text-xs text-stone-400">Product • ₹1,200</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-stone-300 font-medium">Craft</td>
                        <td className="px-6 py-4">
                          <span className="text-[10px] font-bold text-amber-300 bg-amber-500/20 px-2 py-1 rounded border border-amber-500/30 uppercase tracking-wider">Under Review</span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="text-stone-400 hover:text-white font-bold px-2 transition-colors">Edit</button>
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
                <h2 className="text-2xl font-serif text-white mb-1">Bookings</h2>
                <p className="text-sm text-stone-300">Manage your upcoming and past reservations.</p>
              </div>

              <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
                <button className="bg-white/10 text-white font-bold px-4 py-2 rounded-lg text-sm whitespace-nowrap border border-white/20">Upcoming (24)</button>
                <button className="bg-transparent border border-white/10 text-stone-400 hover:bg-white/5 font-bold px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-colors">Pending Requests (1)</button>
                <button className="bg-transparent border border-white/10 text-stone-400 hover:bg-white/5 font-bold px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-colors">Completed</button>
                <button className="bg-transparent border border-white/10 text-stone-400 hover:bg-white/5 font-bold px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-colors">Cancelled</button>
              </div>

              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden shadow-sm">
                <div className="p-4 border-b border-white/10 flex gap-4 bg-black/20">
                  <input type="text" placeholder="Search by guest name or booking ID..." className="flex-1 bg-white/5 border border-white/10 rounded-lg p-2 text-sm focus:outline-none focus:border-green-500 text-white placeholder-stone-400" />
                  <button className="text-stone-300 bg-transparent border border-white/10 px-4 py-2 rounded-lg text-sm font-bold hover:bg-white/5 transition-colors">Filter</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap text-stone-300">
                    <thead className="bg-black/20 border-b border-white/10">
                      <tr>
                        <th className="px-6 py-4 font-bold text-stone-400 uppercase tracking-wider text-xs">Guest</th>
                        <th className="px-6 py-4 font-bold text-stone-400 uppercase tracking-wider text-xs">Listing & Date</th>
                        <th className="px-6 py-4 font-bold text-stone-400 uppercase tracking-wider text-xs">Status</th>
                        <th className="px-6 py-4 font-bold text-stone-400 uppercase tracking-wider text-xs text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {loadingBookings ? (
                        <tr><td colSpan={4} className="px-6 py-4 text-center text-stone-400">Loading bookings...</td></tr>
                      ) : bookings.length === 0 ? (
                        <tr><td colSpan={4} className="px-6 py-4 text-center text-stone-400">No bookings found.</td></tr>
                      ) : (
                        bookings.map((booking, idx) => (
                          <tr key={idx} className="hover:bg-white/5 transition-colors cursor-pointer">
                            <td className="px-6 py-4">
                              <div className="font-bold text-white">{booking.user?.first_name} {booking.user?.last_name}</div>
                              <div className="text-xs text-stone-400">{booking.party_size || 1} Guests</div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="font-bold text-white">{booking.resource_type}</div>
                              <div className="text-xs text-stone-400">{new Date(booking.start_date).toLocaleDateString()}</div>
                            </td>
                            <td className="px-6 py-4">
                              <span className="text-[10px] font-bold text-green-300 bg-green-500/20 px-2 py-1 rounded border border-green-500/30 uppercase tracking-wider">{booking.status}</span>
                            </td>
                            <td className="px-6 py-4 text-right font-mono font-bold text-white">
                              ₹{booking.amount}
                            </td>
                          </tr>
                        ))
                      )}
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
                  <h2 className="text-2xl font-serif text-white mb-1">Earnings & Payouts</h2>
                  <p className="text-sm text-stone-300">Track your revenue and manage payouts.</p>
                </div>
                <button className="bg-transparent border border-white/10 text-stone-300 font-bold px-4 py-2 rounded-lg text-sm hover:bg-white/5 shadow-sm flex items-center gap-2 transition-colors">
                  <span>⬇️</span> Export CSV
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 shadow-sm hover:bg-white/10 transition-colors">
                  <div className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">Gross Bookings</div>
                  <div className="text-2xl font-bold text-white font-mono">₹92,000</div>
                </div>
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 shadow-sm hover:bg-white/10 transition-colors">
                  <div className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">Platform Fees</div>
                  <div className="text-2xl font-bold text-red-400 font-mono">-₹7,500</div>
                </div>
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 shadow-sm hover:bg-white/10 transition-colors">
                  <div className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">Net Earnings</div>
                  <div className="text-2xl font-bold text-green-400 font-mono">₹84,500</div>
                </div>
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 shadow-[0_0_15px_rgba(255,255,255,0.05)] text-white hover:bg-white/20 transition-colors">
                  <div className="text-xs font-bold text-stone-300 uppercase tracking-wider mb-1">Next Payout</div>
                  <div className="text-2xl font-bold font-mono">₹12,400</div>
                  <div className="text-[10px] text-stone-300 mt-1">Expected Aug 30</div>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden shadow-sm">
                <div className="p-5 border-b border-white/10 flex justify-between items-center bg-black/20">
                  <h3 className="font-bold text-white">Transaction History</h3>
                  <div className="text-sm font-bold text-stone-400">August 2026</div>
                </div>
                <table className="w-full text-left text-sm whitespace-nowrap text-stone-300">
                  <thead className="bg-black/20 border-b border-white/10">
                    <tr>
                      <th className="px-6 py-4 font-bold text-stone-400 uppercase tracking-wider text-xs">Date</th>
                      <th className="px-6 py-4 font-bold text-stone-400 uppercase tracking-wider text-xs">Details</th>
                      <th className="px-6 py-4 font-bold text-stone-400 uppercase tracking-wider text-xs text-right">Net Amount</th>
                      <th className="px-6 py-4 font-bold text-stone-400 uppercase tracking-wider text-xs">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    <tr className="hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4 text-stone-400">Aug 27, 2026</td>
                      <td className="px-6 py-4">
                        <div className="font-bold text-white">Payout to Bank Acc ending in *4421</div>
                      </td>
                      <td className="px-6 py-4 text-right font-mono font-bold text-white">₹45,200</td>
                      <td className="px-6 py-4">
                        <span className="text-[10px] font-bold text-amber-300 bg-amber-500/20 px-2 py-1 rounded border border-amber-500/30 uppercase tracking-wider">Processing</span>
                      </td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4 text-stone-400">Aug 25, 2026</td>
                      <td className="px-6 py-4">
                        <div className="font-bold text-white">Booking: Dokra Workshop</div>
                        <div className="text-xs text-stone-400">ID: BKG-9921 (Gross: ₹3,400)</div>
                      </td>
                      <td className="px-6 py-4 text-right font-mono font-bold text-green-400">+₹3,150</td>
                      <td className="px-6 py-4">
                        <span className="text-[10px] font-bold text-stone-300 bg-white/10 px-2 py-1 rounded border border-white/20 uppercase tracking-wider">Settled</span>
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
                <h2 className="text-2xl font-serif text-white mb-1">Verification & Trust</h2>
                <p className="text-sm text-stone-300">Manage your business credentials and sustainability evidence.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-sm">
                  <h3 className="font-bold text-white mb-4 border-b border-white/10 pb-2">Business Identity</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-bold text-white text-sm">Host Identity</div>
                        <div className="text-xs text-stone-400">Government ID</div>
                      </div>
                      <span className="text-[10px] font-bold text-green-300 bg-green-500/20 px-2 py-1 rounded border border-green-500/30 uppercase tracking-wider">Verified</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-bold text-white text-sm">Business Registration</div>
                        <div className="text-xs text-stone-400">Cooperative License</div>
                      </div>
                      <span className="text-[10px] font-bold text-green-300 bg-green-500/20 px-2 py-1 rounded border border-green-500/30 uppercase tracking-wider">Verified</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-bold text-white text-sm">Bank Account</div>
                        <div className="text-xs text-stone-400">Ends in *4421</div>
                      </div>
                      <span className="text-[10px] font-bold text-green-300 bg-green-500/20 px-2 py-1 rounded border border-green-500/30 uppercase tracking-wider">Verified</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-sm">
                  <h3 className="font-bold text-white mb-4 border-b border-white/10 pb-2 flex items-center justify-between">
                    <span>Sustainability Claims</span>
                    <span className="text-xl drop-shadow-[0_0_10px_rgba(16,185,129,0.8)]">🌿</span>
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-bold text-white text-sm">Local Employment</div>
                        <div className="text-xs text-stone-400 max-w-xs">100% local artisan cooperative employment.</div>
                      </div>
                      <span className="text-[10px] font-bold text-green-300 bg-green-500/20 px-2 py-1 rounded border border-green-500/30 uppercase tracking-wider shrink-0">Verified</span>
                    </div>
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-bold text-white text-sm">Fair Trade Certification</div>
                        <div className="text-xs text-stone-400">Annual renewal required.</div>
                      </div>
                      <span className="text-[10px] font-bold text-amber-300 bg-amber-500/20 px-2 py-1 rounded border border-amber-500/30 uppercase tracking-wider shrink-0">Under Review</span>
                    </div>
                    <button className="w-full text-xs font-bold text-stone-300 bg-white/5 border border-white/10 py-2 rounded-lg hover:bg-white/10 transition-colors mt-2 shadow-sm">
                      Upload New Evidence
                    </button>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* Fallbacks */}
          {['calendar', 'reviews', 'analytics', 'sustainability'].includes(activeTab) && (
            <div className="py-20 flex flex-col items-center justify-center text-center bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl shadow-sm">
              <span className="text-5xl mb-4 text-stone-400">
                {activeTab === 'calendar' ? '📅' : activeTab === 'reviews' ? '⭐' : activeTab === 'analytics' ? '📈' : '🌿'}
              </span>
              <h3 className="text-xl font-bold text-white capitalize mb-2">{activeTab} Module</h3>
              <p className="text-sm text-stone-400 max-w-sm">This module architecture is established and ready for real data integration.</p>
            </div>
          )}

        </div>
      </main>
      
      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-black/50 backdrop-blur-md border-t border-white/10 p-3 pb-safe z-50 shadow-[0_-4px_15px_rgba(0,0,0,0.5)] flex items-center justify-between gap-3">
        {tabs.slice(0, 5).map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex flex-col items-center gap-1 w-16 ${activeTab === tab.id ? 'text-white' : 'text-stone-500 hover:text-stone-300'}`}>
            <span className="text-xl">{tab.icon}</span>
            <span className="text-[10px] font-bold truncate w-full text-center">{tab.label}</span>
          </button>
        ))}
      </div>
      </div>
    </CinematicLayout>
  )
}
