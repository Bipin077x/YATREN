import { useState, useEffect } from 'react';
import { Reveal } from '../ui/Reveal';
import { supabase } from '../../lib/supabase';
import type { User } from '@supabase/supabase-js';
import { CinematicLayout } from '../layout/CinematicLayout';

export interface ProfilePageProps {
  onNavigate: (href: string) => void
  initialTab?: string
}

type TabType = 'profile' | 'bookings' | 'preferences' | 'accessibility' | 'privacy' | 'security' | 'notifications' | 'addresses' | 'payments' | 'data'

export function ProfilePage({ onNavigate, initialTab }: ProfilePageProps) {
  const [activeTab, setActiveTab] = useState<TabType>((initialTab as TabType) || 'profile')
  const [user, setUser] = useState<User | null>(null)
  const [aiEnabled, setAiEnabled] = useState(true)
  const [stats, setStats] = useState({ trips: 0, saved: 0, experiences: 0 })
  const [userBookings, setUserBookings] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      if (session?.user) {
        fetchUserStats(session.user.id)
      } else {
        setLoading(false)
      }
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      if (session?.user) {
        fetchUserStats(session.user.id)
      } else {
        setStats({ trips: 0, saved: 0, experiences: 0 })
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  const fetchUserStats = async (userId: string) => {
    try {
      const [tripsRes, favRes, expRes] = await Promise.all([
        supabase.from('trips').select('*', { count: 'exact', head: true }).eq('user_id', userId),
        supabase.from('favorites').select('*', { count: 'exact', head: true }).eq('user_id', userId),
        supabase.from('reviews').select('*', { count: 'exact', head: true }).eq('reviewer_id', userId)
      ])

      setStats({
        trips: tripsRes.count || 0,
        saved: favRes.count || 0,
        experiences: expRes.count || 0
      })

      // Fetch bookings manually
      const { data: bData, error: bErr } = await supabase.from('Booking').select('*').eq('traveler_id', userId).order('created_at', { ascending: false });
      if (bData) {
        // Fetch destination names for UI
        const destinationIds = bData.filter(b => b.resource_type === 'DESTINATION').map(b => b.resource_id);
        const { data: destData } = await supabase.from('Yatren').select('id, name').in('id', destinationIds);
        const destMap = new Map((destData || []).map(d => [d.id, d.name]));
        
        const enhancedBookings = bData.map(b => ({
           ...b,
           destination_name: b.resource_type === 'DESTINATION' ? (destMap.get(b.resource_id) || 'Unknown Destination') : 'Marketplace Order'
        }));
        setUserBookings(enhancedBookings);
      }
    } catch (err) {
      console.warn("Could not fetch user stats", err);
    } finally {
      setLoading(false)
    }
  }

  const handleCancelBooking = async (bookingId: string) => {
    if (!confirm('Are you sure you want to cancel this booking?')) return;
    try {
      const { error } = await supabase.from('Booking').update({ status: 'CANCELLED' }).eq('id', bookingId);
      if (error) throw error;
      setUserBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status: 'CANCELLED' } : b));
    } catch (err: any) {
      alert("Failed to cancel booking: " + err.message);
    }
  }

  const userName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Anonymous User'
  const userInitial = userName.charAt(0).toUpperCase()
  const userEmail = user?.email || 'No email provided'

  const tabs: { id: TabType; label: string; icon: string }[] = [
    { id: 'profile', label: 'Personal Information', icon: '👤' },
    { id: 'bookings', label: 'My Bookings', icon: '🎟️' },
    { id: 'preferences', label: 'Travel Preferences', icon: '🎒' },
    { id: 'accessibility', label: 'Accessibility', icon: '♿' },
    { id: 'privacy', label: 'Privacy', icon: '👁️' },
    { id: 'security', label: 'Security', icon: '🔒' },
    { id: 'notifications', label: 'Notifications', icon: '🔔' },
    { id: 'addresses', label: 'Addresses', icon: '📍' },
    { id: 'payments', label: 'Payment Methods', icon: '💳' },
    { id: 'data', label: 'Data & Account', icon: '💾' }
  ]

  if (loading && !user) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <CinematicLayout onNavigate={onNavigate}>
      <div className="w-full flex flex-col font-sans text-white pb-24 lg:pb-0">

      {/* Main Profile Header */}
      <div className="bg-stone-950/40 backdrop-blur-md border border-white/10 rounded-2xl mb-8 shrink-0 shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 relative overflow-hidden rounded-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-green-500 rounded-full mix-blend-overlay filter blur-3xl opacity-20 translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="w-24 h-24 md:w-32 md:h-32 bg-green-700/80 rounded-full flex items-center justify-center text-4xl md:text-5xl font-bold shadow-lg shrink-0 relative z-10 border border-white/20 uppercase backdrop-blur-md">
            {userInitial}
          </div>
          <div className="text-center md:text-left flex-1 relative z-10">
            <h1 className="text-3xl md:text-4xl font-serif mb-1 text-white">{userName}</h1>
            <p className="text-stone-300 font-medium mb-4 flex items-center justify-center md:justify-start gap-2">
              <span>Verified {user?.user_metadata?.role === 'admin' ? 'Admin' : 'Traveler'}</span>
              <span className="text-stone-500">•</span>
              <span>Member Since {new Date(user?.created_at || Date.now()).getFullYear()}</span>
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-6 text-sm font-bold">
              <div className="flex flex-col items-center md:items-start cursor-pointer hover:opacity-75 transition-opacity" onClick={() => onNavigate('/my-trips')}>
                <span className="text-2xl text-stone-100">{loading ? '-' : stats.trips}</span>
                <span className="text-stone-400 text-[10px] uppercase tracking-wider">Trips</span>
              </div>
              <div className="flex flex-col items-center md:items-start cursor-pointer hover:opacity-75 transition-opacity" onClick={() => onNavigate('/saved')}>
                <span className="text-2xl text-stone-100">{loading ? '-' : stats.saved}</span>
                <span className="text-stone-400 text-[10px] uppercase tracking-wider">Saved</span>
              </div>
              <div className="flex flex-col items-center md:items-start cursor-pointer hover:opacity-75 transition-opacity" onClick={() => onNavigate('/profile')}>
                <span className="text-2xl text-stone-100">{loading ? '-' : stats.experiences}</span>
                <span className="text-stone-400 text-[10px] uppercase tracking-wider">Reviews</span>
              </div>
            </div>
          </div>
          <div className="relative z-10 hidden md:block">
            <button className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold py-2 px-6 rounded-lg transition-colors text-sm backdrop-blur">
              View Public Profile
            </button>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1 flex flex-col md:flex-row gap-8">
        
        {/* Desktop Sidebar */}
        <aside className="w-full md:w-64 shrink-0 hidden md:block">
          <nav className="space-y-2 sticky top-[100px]">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-bold rounded-xl transition-colors backdrop-blur-sm ${activeTab === tab.id ? 'bg-green-600/80 text-white border border-green-500/30 shadow-sm' : 'text-stone-300 hover:bg-white/10 hover:text-white border border-transparent'}`}
              >
                <span className="text-lg">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Mobile Horizontal Tabs */}
        <div className="md:hidden overflow-x-auto hide-scrollbar flex gap-2 pb-2 shrink-0 border-b border-white/10 -mx-4 px-4 mb-4">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-full transition-colors whitespace-nowrap border backdrop-blur-sm ${activeTab === tab.id ? 'bg-green-600/80 text-white border-green-500/50 shadow-sm' : 'bg-white/5 text-stone-300 border-white/10'}`}
            >
              <span>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 animate-in fade-in duration-300 min-h-[500px]">
          
          {/* ================= BOOKINGS ================= */}
          {activeTab === 'bookings' && (
            <div className="max-w-4xl space-y-8 animate-in fade-in slide-in-from-right duration-300">
              <div>
                <h2 className="text-2xl font-serif text-green-950 mb-2">My Bookings</h2>
                <p className="text-sm text-stone-500">View and manage your upcoming trips and marketplace orders.</p>
              </div>

              {loading ? (
                <div className="py-12 flex justify-center">
                  <div className="w-8 h-8 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
                </div>
              ) : userBookings.length === 0 ? (
                <div className="bg-black/20 backdrop-blur-md p-12 rounded-2xl border border-white/10 shadow-sm text-center">
                  <div className="text-6xl mb-4">🎟️</div>
                  <h3 className="text-xl font-bold text-white mb-2">No Bookings Yet</h3>
                  <p className="text-stone-300 mb-6 max-w-md mx-auto">You haven't made any bookings yet. Start planning your next adventure in Jharkhand!</p>
                  <button onClick={() => onNavigate('/explore')} className="bg-green-600 hover:bg-green-500 text-white font-bold py-3 px-8 rounded-xl shadow-[0_4px_14px_rgba(22,163,74,0.3)] transition-all">
                    Explore Destinations
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {userBookings.map((booking) => (
                    <div key={booking.id} className="bg-black/20 backdrop-blur-md rounded-2xl border border-white/10 shadow-sm overflow-hidden flex flex-col md:flex-row transition-all duration-300 hover:shadow-lg hover:border-white/20">
                      <div className="w-full md:w-48 h-48 md:h-auto bg-white/5 shrink-0 relative flex items-center justify-center text-4xl">
                        {booking.resource_type === 'DESTINATION' ? '🏞️' : '🛍️'}
                        <div className="absolute top-3 left-3 bg-black/40 backdrop-blur px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider text-stone-200 shadow-sm border border-white/10">
                          {booking.resource_type}
                        </div>
                      </div>
                      <div className="p-6 flex-1 flex flex-col">
                        <div className="flex justify-between items-start gap-4 mb-2">
                          <h3 className="font-bold text-xl text-white leading-tight">
                            {booking.destination_name}
                          </h3>
                          <div className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap border ${
                            booking.status === 'CONFIRMED' ? 'bg-green-500/20 text-green-300 border-green-500/30' :
                            booking.status === 'CANCELLED' ? 'bg-red-500/20 text-red-300 border-red-500/30' :
                            'bg-amber-500/20 text-amber-300 border-amber-500/30'
                          }`}>
                            {booking.status}
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap gap-x-6 gap-y-2 mb-4 text-sm">
                          <div className="flex items-center gap-2 text-stone-300">
                            <span>📅</span>
                            <span className="font-medium">{new Date(booking.start_date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                          </div>
                          <div className="flex items-center gap-2 text-stone-300">
                            <span>👥</span>
                            <span className="font-medium">{booking.guests} Guests</span>
                          </div>
                          <div className="flex items-center gap-2 text-stone-300">
                            <span>💳</span>
                            <span className="font-medium">₹{booking.amount} Total</span>
                          </div>
                        </div>
                        
                        <div className="text-xs text-stone-500 font-mono mb-4">
                          Booking ID: {booking.id}
                        </div>
                        
                        <div className="mt-auto flex gap-3 pt-4 border-t border-white/10">
                          {booking.resource_type === 'DESTINATION' && (
                            <button onClick={() => onNavigate(`/destination?id=${booking.resource_id}`)} className="text-sm font-bold text-green-400 bg-green-500/10 border border-green-500/20 px-4 py-2 rounded-lg hover:bg-green-500/20 transition-colors">
                              View Destination
                            </button>
                          )}
                          {booking.status !== 'CANCELLED' && (
                            <button onClick={() => handleCancelBooking(booking.id)} className="text-sm font-bold text-red-400 border border-red-500/20 hover:text-red-300 hover:bg-red-500/20 px-4 py-2 rounded-lg transition-colors ml-auto">
                              Cancel Booking
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ================= PROFILE ================= */}
          {activeTab === 'profile' && (
            <div className="max-w-2xl space-y-8">
              <div>
                <h2 className="text-2xl font-serif text-white mb-2">Personal Information</h2>
                <p className="text-sm text-stone-300">Manage your personal details and contact information.</p>
              </div>

              {/* Completion Alert */}
              <div className="bg-amber-500/10 backdrop-blur-md border border-amber-500/30 p-5 rounded-2xl flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-amber-300 uppercase tracking-wider mb-1">Profile Completion</div>
                  <div className="text-white font-bold mb-2 flex items-center gap-2">75% Complete <span className="text-amber-500 text-lg">⚠️</span></div>
                  <div className="text-xs text-amber-100/70 space-y-1">
                    <div className="opacity-50 line-through">✓ Name, Email & Phone</div>
                    <div>⚠️ Add Travel Preferences</div>
                    <div>⚠️ Add Emergency Contact</div>
                  </div>
                </div>
                <button className="bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 font-bold text-sm px-4 py-2 rounded-lg transition-colors border border-amber-500/40">Complete Profile</button>
              </div>

              <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-black/20 backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden shadow-sm hover:border-white/20">
                <div className="p-6 border-b border-white/10 flex justify-between items-center">
                  <h3 className="font-bold text-white">Basic Details</h3>
                  <button className="text-xs font-bold text-green-300 bg-green-500/20 px-3 py-1.5 rounded-lg hover:bg-green-500/30 transition-colors border border-green-500/30">Edit</button>
                </div>
                <div className="p-6 space-y-6">
                  <div>
                    <label className="block text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">Full Name</label>
                    <div className="text-white font-medium">{userName}</div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">Email</label>
                      <div className="flex items-center gap-2">
                        <span className="text-white font-medium">{userEmail}</span>
                        <span className="text-[10px] font-bold text-green-300 bg-green-500/20 border border-green-500/30 px-1.5 py-0.5 rounded">Verified</span>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">Phone Number</label>
                      <div className="flex items-center gap-2">
                        <span className="text-white font-medium">+91 ***** ***89</span>
                        <span className="text-[10px] font-bold text-amber-300 bg-amber-500/20 border border-amber-500/30 px-1.5 py-0.5 rounded">Not Verified</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-black/20 backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden shadow-sm hover:border-white/20">
                <div className="p-6 border-b border-white/10 flex justify-between items-center">
                  <h3 className="font-bold text-white">Emergency Information</h3>
                  <button className="text-xs font-bold text-white bg-white/10 px-3 py-1.5 rounded-lg hover:bg-white/20 transition-colors border border-white/10">+ Add</button>
                </div>
                <div className="p-6">
                  <p className="text-sm text-stone-300 mb-4">Add a trusted contact. <span className="text-white font-bold flex items-center gap-1 inline-flex">🔒 Private</span>. Only used for travel safety features.</p>
                  <div className="text-center py-6 border-2 border-dashed border-white/20 rounded-xl">
                    <div className="text-stone-400 font-medium text-sm">No emergency contacts added yet.</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================= PREFERENCES ================= */}
          {activeTab === 'preferences' && (
            <div className="max-w-2xl space-y-8">
              <div>
                <h2 className="text-2xl font-serif text-white mb-2">Travel Preferences</h2>
                <p className="text-sm text-stone-300">These preferences help personalize your trip recommendations and suggestions.</p>
              </div>

              {/* AI Personalization Master Toggle */}
              <div className="bg-blue-500/10 backdrop-blur-md border border-blue-500/30 p-5 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-sm">
                <div>
                  <h3 className="font-bold text-blue-300 flex items-center gap-2 text-sm mb-1"><span>🤖</span> AI Personalization</h3>
                  <p className="text-xs text-blue-100/70">Use my preferences, saved items, and trip history to provide smart travel recommendations.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer shrink-0">
                  <input type="checkbox" className="sr-only peer" checked={aiEnabled} onChange={(e) => setAiEnabled(e.target.checked)} />
                  <div className="w-11 h-6 bg-white/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                </label>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-white mb-3">Interests</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Nature', 'Culture', 'Adventure', 'Wildlife', 'Food', 'Heritage', 'Crafts', 'Photography', 'Tribal Art'].map((item, i) => (
                      <button key={item} className={`px-4 py-2 rounded-xl text-sm font-bold border backdrop-blur-md transition-colors ${i < 3 || i === 6 ? 'bg-green-600 text-white border-green-500' : 'bg-white/5 text-stone-300 border-white/10 hover:border-green-400'}`}>
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-white mb-3">Travel Pace</h3>
                  <div className="grid grid-cols-3 gap-3">
                    <button className="bg-white/5 backdrop-blur-md border border-white/10 text-stone-300 font-bold py-3 rounded-xl text-sm hover:border-green-400">Relaxed</button>
                    <button className="bg-green-500/20 backdrop-blur-md border border-green-500/40 text-green-300 font-bold py-3 rounded-xl text-sm shadow-sm ring-1 ring-green-500/50">Balanced</button>
                    <button className="bg-white/5 backdrop-blur-md border border-white/10 text-stone-300 font-bold py-3 rounded-xl text-sm hover:border-green-400">Fast-Paced</button>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-white mb-3">Accommodation Style</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    <button className="bg-green-500/20 backdrop-blur-md border border-green-500/40 text-green-300 font-bold py-3 rounded-xl text-sm shadow-sm ring-1 ring-green-500/50">Eco Stay</button>
                    <button className="bg-green-500/20 backdrop-blur-md border border-green-500/40 text-green-300 font-bold py-3 rounded-xl text-sm shadow-sm ring-1 ring-green-500/50">Homestay</button>
                    <button className="bg-white/5 backdrop-blur-md border border-white/10 text-stone-300 font-bold py-3 rounded-xl text-sm hover:border-green-400">Hotel</button>
                    <button className="bg-white/5 backdrop-blur-md border border-white/10 text-stone-300 font-bold py-3 rounded-xl text-sm hover:border-green-400">Forest Lodge</button>
                  </div>
                </div>
                
                <div className="pt-6">
                  <button className="text-sm font-bold text-green-400 hover:underline">Save Preferences</button>
                </div>
              </div>
            </div>
          )}

          {/* ================= PRIVACY ================= */}
          {activeTab === 'privacy' && (
            <div className="max-w-2xl space-y-8">
              <div>
                <h2 className="text-2xl font-serif text-white mb-2">Privacy Settings</h2>
                <p className="text-sm text-stone-300">Control your profile visibility and data sharing.</p>
              </div>

              <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-black/20 backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden shadow-sm hover:border-white/20">
                <div className="p-6 space-y-6">
                  
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-bold text-white mb-1">Profile Visibility</h3>
                      <p className="text-xs text-stone-300 max-w-md">Your profile is currently private. Only you can see your trips and saved items unless explicitly shared.</p>
                    </div>
                    <select className="bg-white/5 border border-white/10 text-white text-sm font-bold rounded-lg p-2 focus:outline-none focus:border-green-500 cursor-pointer">
                      <option className="bg-stone-900 text-white">Private</option>
                      <option className="bg-stone-900 text-white">Limited</option>
                      <option className="bg-stone-900 text-white">Public</option>
                    </select>
                  </div>
                  
                  <hr className="border-white/10" />

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-bold text-white mb-1">Location Access 📍</h3>
                      <p className="text-xs text-stone-300 max-w-md">Used for nearby experiences, map positioning, and emergency support. Not shared with others.</p>
                    </div>
                    <div className="text-sm font-bold text-white bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">Allowed</div>
                  </div>

                  <hr className="border-white/10" />

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-bold text-white mb-1">Analytics & Usage</h3>
                      <p className="text-xs text-stone-300 max-w-md">Allow anonymous data collection to help improve YATREN.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer shrink-0">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-white/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                    </label>
                  </div>

                </div>
              </div>
            </div>
          )}

          {/* ================= SECURITY ================= */}
          {activeTab === 'security' && (
            <div className="max-w-2xl space-y-8">
              <div>
                <h2 className="text-2xl font-serif text-white mb-2">Security</h2>
                <p className="text-sm text-stone-300">Manage passwords, 2FA, and connected devices.</p>
              </div>

              <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-black/20 backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden shadow-sm p-6 space-y-6 hover:border-white/20">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-bold text-white mb-1">Password</h3>
                    <p className="text-xs text-stone-300">Last changed 3 months ago.</p>
                  </div>
                  <button className="text-xs font-bold text-white bg-white/10 px-4 py-2 rounded-lg hover:bg-white/20 transition-colors border border-white/10">Update</button>
                </div>
                
                <hr className="border-white/10" />

                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-bold text-white mb-1 flex items-center gap-2">
                      Two-Factor Authentication
                      <span className="bg-white/10 text-stone-300 text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded font-bold border border-white/10">Disabled</span>
                    </h3>
                    <p className="text-xs text-stone-300 max-w-md">Add an extra layer of security to your account.</p>
                  </div>
                  <button className="text-xs font-bold text-green-300 bg-green-500/20 px-4 py-2 rounded-lg hover:bg-green-500/30 transition-colors border border-green-500/30">Enable 2FA</button>
                </div>
              </div>

              <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-black/20 backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden shadow-sm hover:border-white/20">
                <div className="p-6 border-b border-white/10 flex justify-between items-center">
                  <h3 className="font-bold text-white">Active Sessions</h3>
                  <button onClick={async () => { const { supabase } = await import('../../lib/supabase'); await supabase.auth.signOut(); onNavigate('/home'); }} className="text-xs font-bold text-stone-400 hover:text-red-400 transition-colors">Sign Out Everywhere</button>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center text-xl text-green-300">💻</div>
                    <div>
                      <div className="font-bold text-white text-sm flex items-center gap-2">Windows PC • Chrome <span className="bg-green-500/20 text-green-300 text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded font-bold border border-green-500/30">Current Device</span></div>
                      <div className="text-xs text-stone-300">Ranchi, Jharkhand • Active now</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 opacity-70">
                    <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-xl text-stone-300">📱</div>
                    <div className="flex-1">
                      <div className="font-bold text-white text-sm">iPhone 14 • Safari</div>
                      <div className="text-xs text-stone-400">Ranchi, Jharkhand • Last active 2 days ago</div>
                    </div>
                    <button onClick={async () => { const { supabase } = await import('../../lib/supabase'); await supabase.auth.signOut(); onNavigate('/home'); }} className="text-xs font-bold text-stone-400 hover:text-white">Sign Out</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================= DATA & ACCOUNT ================= */}
          {activeTab === 'data' && (
            <div className="max-w-2xl space-y-8">
              <div>
                <h2 className="text-2xl font-serif text-white mb-2">Data & Account</h2>
                <p className="text-sm text-stone-300">Manage your data exports and account deletion.</p>
              </div>

              <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-black/20 backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden shadow-sm p-6 space-y-6 hover:border-white/20">
                <div>
                  <h3 className="font-bold text-white mb-1">Download My Data</h3>
                  <p className="text-xs text-stone-300 mb-4 max-w-md">Request a file containing your profile, trips, saved items, orders, and booking history.</p>
                  <button className="text-xs font-bold text-white bg-white/10 border border-white/10 px-4 py-2 rounded-lg hover:bg-white/20 transition-colors shadow-sm flex items-center gap-2">
                    <span>⬇️</span> Request Download
                  </button>
                </div>
                
                <hr className="border-white/10" />
                
                <div>
                  <h3 className="font-bold text-red-400 mb-1">Delete Account</h3>
                  <p className="text-xs text-stone-400 mb-4 max-w-md">Permanently delete your data and account. This action cannot be undone.</p>
                  <button className="text-xs font-bold text-red-300 bg-red-500/10 border border-red-500/20 px-4 py-2 rounded-lg hover:bg-red-500/20 transition-colors">
                    Delete My Account
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Fallback for other tabs */}
          {['accessibility', 'notifications', 'addresses', 'payments'].includes(activeTab) && (
            <div className="py-12 text-center text-stone-400 bg-black/20 backdrop-blur-md border border-dashed border-white/20 rounded-2xl max-w-2xl shadow-sm">
              <span className="text-4xl mb-4 block text-stone-400">
                {activeTab === 'accessibility' ? '♿' : activeTab === 'notifications' ? '🔔' : activeTab === 'addresses' ? '📍' : '💳'}
              </span>
              <p className="font-bold text-white capitalize text-lg">{activeTab} Settings</p>
              <p className="text-sm mt-1">Settings module structure established. Ready for integration.</p>
            </div>
          )}

        </div>
      </main>

      {/* Mobile Sticky Action Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-stone-950/80 backdrop-blur-xl border-t border-white/10 p-3 pb-safe z-50 flex items-center justify-between gap-3">
        <button onClick={() => onNavigate('/home')} className="flex flex-col items-center gap-1 text-stone-400 w-16">
          <span className="text-xl">🏠</span>
          <span className="text-[10px] font-bold">Home</span>
        </button>
        <button onClick={() => onNavigate('/explore')} className="flex flex-col items-center gap-1 text-stone-400 w-16">
          <span className="text-xl">🗺️</span>
          <span className="text-[10px] font-bold">Explore</span>
        </button>
        <button onClick={() => onNavigate('/ai-planner')} className="flex flex-col items-center gap-1 text-stone-400 w-16">
          <span className="text-xl">🤖</span>
          <span className="text-[10px] font-bold">Plan</span>
        </button>
        <button onClick={() => onNavigate('/saved')} className="flex flex-col items-center gap-1 text-stone-400 w-16">
          <span className="text-xl">♥</span>
          <span className="text-[10px] font-bold">Saved</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-green-400 w-16">
          <span className="text-xl">👤</span>
          <span className="text-[10px] font-bold">Profile</span>
        </button>
      </div>
      </div>
    </CinematicLayout>
  )
}
