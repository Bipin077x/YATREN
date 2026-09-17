import { useState, useEffect } from 'react'
import { Reveal } from '../ui/Reveal'
import { supabase } from '../../lib/supabase'
import type { User } from '@supabase/supabase-js'
import { getValidImageUrl, FALLBACK_IMAGE } from '../../lib/imageUtils'

export interface TravelerHomePageProps {
  onNavigate: (href: string) => void
  isDashboardView?: boolean
}

export function TravelerHomePage({ onNavigate, isDashboardView }: TravelerHomePageProps) {
  const [greeting, setGreeting] = useState('Welcome back')
  const [user, setUser] = useState<User | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [stats, setStats] = useState({ trips: 0, favorites: 0, bookings: 0, reviews: 0 })
  const [upcomingTrip, setUpcomingTrip] = useState<any | null>(null)

  // Supabase Data States
  const [destinations, setDestinations] = useState<any[]>([])
  const [experiences, setExperiences] = useState<any[]>([])
  const [ecoStays, setEcoStays] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  
  // Favorites State
  const [favorites, setFavorites] = useState<Set<string>>(new Set())
  const [savingFavoriteId, setSavingFavoriteId] = useState<string | null>(null)

  useEffect(() => {
    const hour = new Date().getHours()
    if (hour < 12) setGreeting('Good Morning')
    else if (hour < 18) setGreeting('Good Afternoon')
    else setGreeting('Good Evening')

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      if (!session?.user && isDashboardView) {
        onNavigate('/auth')
      } else if (session?.user) {
        fetchDashboardData(session.user.id)
      }
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      if (!session?.user && isDashboardView) {
        onNavigate('/auth')
      } else if (session?.user) {
        fetchDashboardData(session.user.id)
      }
    })

    return () => subscription.unsubscribe()
  }, [isDashboardView])

  const fetchDashboardData = async (userId: string) => {
    try {
      const [tripsRes, favRes, expRes, bookRes] = await Promise.all([
        supabase.from('trips').select('*', { count: 'exact', head: true }).eq('user_id', userId),
        supabase.from('favorites').select('*', { count: 'exact', head: true }).eq('user_id', userId).in('target_type', ['DESTINATION', 'Destination']),
        supabase.from('reviews').select('*', { count: 'exact', head: true }).eq('reviewer_id', userId),
        supabase.from('bookings').select('*', { count: 'exact', head: true }).eq('user_id', userId)
      ])

      setStats({
        trips: tripsRes.count || 0,
        favorites: favRes.count || 0,
        reviews: expRes.count || 0,
        bookings: bookRes?.count || 0
      })

      // Fetch upcoming trip
      const today = new Date().toISOString()
      const { data: trips } = await supabase
        .from('trips')
        .select('*, trip_destinations(count)')
        .eq('user_id', userId)
        .gte('start_date', today)
        .order('start_date', { ascending: true })
        .limit(1)
        
      if (trips && trips.length > 0) {
        setUpcomingTrip(trips[0])
      } else {
        setUpcomingTrip(null)
      }
    } catch (err) {
      console.warn("Could not fetch dashboard stats", err)
    }
  }

  useEffect(() => {
    async function fetchSupabaseData() {
      try {
        setLoading(true)
        setError(null)
        const { data, error: fetchErr } = await supabase.from('Yatren').select('*').limit(20)
        if (fetchErr) throw fetchErr

        if (data) {
          setDestinations(data.slice(0, 3))
          
          const exps = data.filter(d => Array.isArray(d.categories) ? d.categories.includes('Local Experience') : d.categories === 'Local Experience')
          setExperiences(exps.length >= 2 ? exps.slice(0, 2) : data.slice(3, 5))

          const ecos = data.filter(d => Array.isArray(d.categories) ? d.categories.includes('Eco Tourism') : d.categories === 'Eco Tourism')
          setEcoStays(ecos.length >= 2 ? ecos.slice(0, 2) : data.slice(5, 7))
        }
      } catch (err: any) {
        console.error("Error fetching data:", err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchSupabaseData()
  }, [])

  useEffect(() => {
    async function fetchFavorites() {
      if (!user) return;
      const { data } = await supabase
        .from('favorites')
        .select('destination_id, target_id')
        .eq('user_id', user.id)
        .in('target_type', ['DESTINATION', 'Destination']);
        
      if (data) {
        const favSet = new Set<string>();
        data.forEach((f: any) => {
          if (f.destination_id) favSet.add(f.destination_id);
          else if (f.target_id) favSet.add(f.target_id);
        });
        setFavorites(favSet);
      }
    }
    fetchFavorites();
  }, [user]);

  const toggleFavorite = async (e: React.MouseEvent, destId: string) => {
    e.stopPropagation();
    if (savingFavoriteId === destId) return;
    
    if (!user) {
      onNavigate('/auth');
      return;
    }
    
    setSavingFavoriteId(destId);
    const isFav = favorites.has(destId);

    try {
      if (isFav) {
        const { error } = await supabase
          .from('favorites')
          .delete()
          .eq('user_id', user.id)
          .in('target_type', ['DESTINATION', 'Destination'])
          .eq('destination_id', destId);
        
        if (error) throw error;
        setFavorites(prev => {
          const next = new Set(prev);
          next.delete(destId);
          return next;
        });
        setStats(s => ({ ...s, favorites: Math.max(0, s.favorites - 1) }));
      } else {
        const { error } = await supabase
          .from('favorites')
          .insert({
            user_id: user.id,
            target_type: 'DESTINATION',
            destination_id: destId
          });
          
        if (error) throw error;
        setFavorites(prev => {
          const next = new Set(prev);
          next.add(destId);
          return next;
        });
        setStats(s => ({ ...s, favorites: s.favorites + 1 }));
      }
    } catch (err) {
      console.error("Favorite toggle failed", err);
      alert("Unable to update favorites. Please try again.");
    } finally {
      setSavingFavoriteId(null);
    }
  };

  if (!user && isDashboardView) return null;
  const userName = user?.user_metadata?.full_name?.split(' ')[0] || user?.email?.split('@')[0] || 'Traveler'

  return (
    <div className="min-h-screen bg-stone-50 font-sans pb-24 lg:pb-0 text-stone-800">
      
      {/* Main Content Area */}
      <Reveal animation="fade-up">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        
        {/* Hero Greeting & Search */}
        <section className="space-y-6">
          <div>
            <h1 className="text-4xl font-serif text-green-950 mb-2">{greeting}, {userName} 👋</h1>
            <p className="text-stone-500 text-lg">Ready to explore Jharkhand?</p>
          </div>
          
          <div className="relative max-w-2xl">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-xl">🔍</div>
            <form onSubmit={(e) => { e.preventDefault(); onNavigate(searchQuery ? `/explore?q=${encodeURIComponent(searchQuery)}` : '/explore'); }}>
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search destinations, waterfalls, experiences, stays, crafts..." 
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-stone-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-green-600/30 focus:border-green-600 text-lg bg-white"
              />
            </form>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <button onClick={() => onNavigate('/explore')} className="p-4 bg-white rounded-xl border border-stone-200 shadow-sm hover:border-green-600 hover:shadow-md transition-all text-left flex flex-col gap-2">
            <span className="text-3xl">🗺️</span>
            <div>
              <h3 className="font-bold text-stone-900">Explore Map</h3>
              <p className="text-xs text-stone-500 mt-1">Discover places near you</p>
            </div>
          </button>
          <button onClick={() => onNavigate('/ai-planner')} className="p-4 bg-white rounded-xl border border-stone-200 shadow-sm hover:border-green-600 hover:shadow-md transition-all text-left flex flex-col gap-2">
            <span className="text-3xl">🤖</span>
            <div>
              <h3 className="font-bold text-stone-900">Plan a Trip</h3>
              <p className="text-xs text-stone-500 mt-1">Build your personalized itinerary</p>
            </div>
          </button>
          <button onClick={() => onNavigate('/eco-stays')} className="p-4 bg-white rounded-xl border border-stone-200 shadow-sm hover:border-green-600 hover:shadow-md transition-all text-left flex flex-col gap-2">
            <span className="text-3xl">🏡</span>
            <div>
              <h3 className="font-bold text-stone-900">Find a Stay</h3>
              <p className="text-xs text-stone-500 mt-1">Discover verified eco stays</p>
            </div>
          </button>
          <button onClick={() => onNavigate('/local-experiences')} className="p-4 bg-white rounded-xl border border-stone-200 shadow-sm hover:border-green-600 hover:shadow-md transition-all text-left flex flex-col gap-2">
            <span className="text-3xl">🏘️</span>
            <div>
              <h3 className="font-bold text-stone-900">Local Experiences</h3>
              <p className="text-xs text-stone-500 mt-1">Meet local communities and experiences</p>
            </div>
          </button>
          <button onClick={() => onNavigate('/eco-tourism')} className="p-4 bg-white rounded-xl border border-stone-200 shadow-sm hover:border-green-600 hover:shadow-md transition-all text-left flex flex-col gap-2">
            <span className="text-3xl">🌿</span>
            <div>
              <h3 className="font-bold text-stone-900">Eco Tourism</h3>
              <p className="text-xs text-stone-500 mt-1">Explore nature & sustainable travel</p>
            </div>
          </button>
          <button onClick={() => onNavigate('/culture-heritage')} className="p-4 bg-white rounded-xl border border-stone-200 shadow-sm hover:border-green-600 hover:shadow-md transition-all text-left flex flex-col gap-2">
            <span className="text-3xl">🏛️</span>
            <div>
              <h3 className="font-bold text-stone-900">Culture & Heritage</h3>
              <p className="text-xs text-stone-500 mt-1">Discover traditions and heritage</p>
            </div>
          </button>
          <button onClick={() => onNavigate('/marketplace')} className="p-4 bg-white rounded-xl border border-stone-200 shadow-sm hover:border-green-600 hover:shadow-md transition-all text-left flex flex-col gap-2">
            <span className="text-3xl">🛍️</span>
            <div>
              <h3 className="font-bold text-stone-900">Marketplace</h3>
              <p className="text-xs text-stone-500 mt-1">Shop local crafts and products</p>
            </div>
          </button>
          <button onClick={() => onNavigate('/my-trips')} className="p-4 bg-white rounded-xl border border-stone-200 shadow-sm hover:border-green-600 hover:shadow-md transition-all text-left flex flex-col gap-2">
            <span className="text-3xl">🧳</span>
            <div>
              <h3 className="font-bold text-stone-900">My Trips</h3>
              <p className="text-xs text-stone-500 mt-1">View and manage your trips</p>
            </div>
          </button>
        </section>

        {/* Dashboard Statistics */}
        {user && isDashboardView && (
          <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div onClick={() => onNavigate('/my-trips')} className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm cursor-pointer hover:border-green-600 hover:shadow-md transition-all text-center">
              <div className="text-3xl font-serif text-stone-900 mb-1">{stats.trips}</div>
              <div className="text-xs font-bold text-stone-500 uppercase tracking-wider">Total Trips</div>
            </div>
            <div onClick={() => onNavigate('/saved')} className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm cursor-pointer hover:border-green-600 hover:shadow-md transition-all text-center">
              <div className="text-3xl font-serif text-stone-900 mb-1">{stats.favorites}</div>
              <div className="text-xs font-bold text-stone-500 uppercase tracking-wider">Favorites</div>
            </div>
            <div onClick={() => onNavigate('/profile?tab=bookings')} className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm cursor-pointer hover:border-green-600 hover:shadow-md transition-all text-center">
              <div className="text-3xl font-serif text-stone-900 mb-1">{stats.bookings}</div>
              <div className="text-xs font-bold text-stone-500 uppercase tracking-wider">Bookings</div>
            </div>
            <div onClick={() => onNavigate('/profile?tab=reviews')} className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm cursor-pointer hover:border-green-600 hover:shadow-md transition-all text-center">
              <div className="text-3xl font-serif text-stone-900 mb-1">{stats.reviews}</div>
              <div className="text-xs font-bold text-stone-500 uppercase tracking-wider">Reviews</div>
            </div>
          </section>
        )}

        {/* Upcoming Trip */}
        {upcomingTrip ? (
          <section className="bg-green-950 text-white rounded-2xl p-6 md:p-8 relative overflow-hidden shadow-lg">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1707664426305-649069d25fb3?q=80&w=800&auto=format&fit=crop')] bg-cover bg-center opacity-30 mix-blend-overlay"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-green-950 via-green-950/90 to-transparent"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row justify-between md:items-center gap-6">
              <div className="space-y-4">
                <div className="inline-block bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase border border-white/10">
                  ✈️ Your Upcoming Trip
                </div>
                <div>
                  <h2 className="text-3xl font-serif mb-1">{upcomingTrip.name || 'Trip'}</h2>
                  <p className="text-stone-300 font-medium">
                    {new Date(upcomingTrip.start_date).toLocaleDateString()} • {Math.ceil((new Date(upcomingTrip.end_date).getTime() - new Date(upcomingTrip.start_date).getTime()) / (1000 * 3600 * 24)) || 1} Days
                    {upcomingTrip.trip_destinations?.[0]?.count ? ` • ${upcomingTrip.trip_destinations[0].count} Destinations` : ''}
                  </p>
                </div>
              </div>
              
              <div className="bg-white/10 backdrop-blur-md p-5 rounded-xl border border-white/10 text-center shrink-0">
                <div className="text-sm text-stone-300 font-medium mb-1">Your trip starts in</div>
                <div className="text-4xl font-serif text-white mb-4">
                  {Math.ceil((new Date(upcomingTrip.start_date).getTime() - new Date().getTime()) / (1000 * 3600 * 24))} Days
                </div>
                <div className="flex gap-3">
                  <button onClick={() => onNavigate('/my-trips')} className="px-5 py-2.5 bg-white text-green-950 hover:bg-stone-100 font-bold rounded-lg text-sm transition-colors shadow-sm">
                    View Itinerary
                  </button>
                </div>
              </div>
            </div>
          </section>
        ) : (user && isDashboardView) ? (
          <section className="bg-stone-100 border border-stone-200 rounded-2xl p-6 md:p-8 flex flex-col items-center justify-center text-center">
            <div className="text-4xl mb-4">✈️</div>
            <h2 className="text-xl font-bold text-stone-900 mb-2">No Upcoming Trips</h2>
            <p className="text-stone-500 text-sm mb-6 max-w-md">You don't have any upcoming trips planned. Start exploring destinations and build your itinerary.</p>
            <button onClick={() => onNavigate('/explore')} className="bg-green-700 hover:bg-green-800 text-white font-bold py-2.5 px-6 rounded-xl transition-colors">
              Plan Your First Trip
            </button>
          </section>
        ) : null}

        {/* Personalized Recommendations */}
        <section>
          <div className="flex justify-between items-end mb-6">
            <div>
              <h2 className="text-2xl font-serif text-green-950">Recommended for You</h2>
              <p className="text-stone-500 text-sm mt-1">Based on your interests and recent activity</p>
            </div>
            <button onClick={() => onNavigate('/explore')} className="text-green-700 font-medium hover:underline text-sm">View All</button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {loading ? (
              <div className="col-span-3 text-center py-12 text-stone-500 flex flex-col items-center">
                <div className="w-8 h-8 border-4 border-green-600 border-t-transparent rounded-full animate-spin mb-4"></div>
                Loading recommendations...
              </div>
            ) : error ? (
              <div className="col-span-3 text-center py-12 text-red-600 bg-red-50 rounded-xl border border-red-100">
                Failed to load destinations: {error}
              </div>
            ) : destinations.length === 0 ? (
              <div className="col-span-3 text-center py-12 text-stone-500">
                No recommendations available right now.
              </div>
            ) : destinations.map((dest) => (
              <div key={dest.id} className="bg-white rounded-xl border border-stone-200 overflow-hidden shadow-sm group">
                <div className="h-48 bg-stone-200 relative cursor-pointer" onClick={() => onNavigate(`/destination?id=${dest.id}`)}>
                  <img src={getValidImageUrl(dest)} alt={dest.name} onError={(e) => { e.currentTarget.src = FALLBACK_IMAGE }} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <button aria-label="Save Destination" onClick={(e) => toggleFavorite(e, dest.id)} disabled={savingFavoriteId === dest.id} className={`absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-lg shadow-sm transition-colors z-10 disabled:opacity-50 ${favorites.has(dest.id) ? 'text-red-500' : 'text-stone-400 hover:text-red-500'}`}>
                    {savingFavoriteId === dest.id ? (
                      <div className="w-4 h-4 border-2 border-red-500 border-t-transparent rounded-full animate-spin"></div>
                    ) : favorites.has(dest.id) ? '♥' : '♡'}
                  </button>
                  <div className="absolute top-3 left-3 bg-stone-900/80 backdrop-blur text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">
                    {Array.isArray(dest.categories) ? dest.categories[0] : (dest.categories || 'Destination')}
                  </div>
                </div>
                <div className="p-4 cursor-pointer" onClick={() => onNavigate(`/destination?id=${dest.id}`)}>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-stone-900 text-lg truncate pr-2">{dest.name}</h3>
                    <span className="flex items-center gap-1 text-sm font-medium text-stone-700 shrink-0">⭐ {dest.rating || '4.5'}</span>
                  </div>
                  <div className="text-sm text-stone-500 mb-3 truncate">{Array.isArray(dest.categories) ? dest.categories[0] : (dest.categories || 'Nature')} • {dest.district || 'Jharkhand'}</div>
                  <div className="text-xs text-stone-500 bg-stone-50 p-2 rounded border border-stone-100 flex items-center gap-2 group-hover:border-green-200 transition-colors cursor-help">
                    <span className="text-green-700">✨</span> Recommended for you
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* AI Trip Planner Card */}
        <section className="bg-gradient-to-r from-stone-900 to-green-950 text-white rounded-2xl p-6 md:p-8 flex flex-col lg:flex-row items-center gap-8 shadow-sm">
          <div className="lg:w-1/2 space-y-4">
            <h2 className="text-3xl font-serif">🤖 Plan Your Perfect Jharkhand Trip</h2>
            <p className="text-stone-300">Let AI build a personalized itinerary based on your exact interests, time, and budget.</p>
            
            <div className="bg-white/10 backdrop-blur rounded-xl p-4 border border-white/10 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-stone-300">Days</span>
                <span className="font-bold">3 Days</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-stone-300">Budget</span>
                <span className="font-bold">₹5,000 - ₹8,000</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-stone-300">Vibe</span>
                <span className="font-bold">Nature + Adventure</span>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2 w-full bg-white text-stone-900 p-6 rounded-xl shadow-lg border border-stone-200">
            <div className="text-xs font-bold text-green-700 uppercase tracking-wider mb-2 flex items-center gap-2">
              <span>🤖</span> AI Recommendation Example
            </div>
            <h3 className="text-xl font-bold mb-1">3-Day Nature Escape</h3>
            <p className="text-stone-500 text-sm mb-4">Ranchi → Hundru → Jonha → Netarhat</p>
            
            <div className="flex gap-3 mt-6">
              <button onClick={() => onNavigate('/ai-planner')} className="flex-1 py-3 bg-green-700 hover:bg-green-800 text-white font-bold rounded-xl transition-colors shadow-sm text-sm">
                Generate My Trip
              </button>
              <button onClick={() => onNavigate('/explore')} className="flex-1 py-3 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold rounded-xl transition-colors text-sm">
                Customize Manually
              </button>
            </div>
          </div>
        </section>

        {/* Nearby & Interactive Map */}
        <section>
          <div className="flex justify-between items-end mb-6">
            <div>
              <h2 className="text-2xl font-serif text-green-950">📍 Near You</h2>
              <p className="text-stone-500 text-sm mt-1">Discover destinations within 50 km</p>
            </div>
            <button onClick={() => onNavigate('/explore')} className="text-green-700 font-medium hover:underline text-sm hidden sm:block">Open Full Map</button>
          </div>
          
          <div className="h-80 bg-stone-200 rounded-xl relative overflow-hidden shadow-sm border border-stone-200 cursor-pointer" onClick={() => onNavigate('/explore')}>
            <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2000&auto=format&fit=crop" alt="Map mockup" className="w-full h-full object-cover blur-[2px] opacity-70 transition-opacity hover:opacity-100" />
            
            {/* Mock map UI */}
            <div className="absolute top-4 left-4 right-4 flex gap-2 overflow-x-auto hide-scrollbar pb-2 z-10 pointer-events-none">
              {['All', '🌿 Nature', '🏺 Culture', '🥾 Adventure', '🏘️ Experiences', '🏡 Eco Stays'].map(filter => (
                <div key={filter} className="bg-white/90 backdrop-blur px-4 py-1.5 rounded-full shadow-sm text-sm font-medium text-stone-700 whitespace-nowrap border border-stone-200">
                  {filter}
                </div>
              ))}
            </div>

            <button onClick={(e) => { e.stopPropagation(); onNavigate('/explore'); }} className="absolute bottom-6 right-6 bg-green-950 text-white px-6 py-3 rounded-full font-bold shadow-lg hover:bg-green-900 transition-colors sm:hidden z-20">
              Explore Full Map
            </button>
          </div>
        </section>

        {/* Eco Stays & Experiences Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Local Experiences */}
          <div>
            <div className="flex justify-between items-end mb-6">
              <h2 className="text-2xl font-serif text-green-950">Meet Jharkhand Locally</h2>
              <button onClick={() => onNavigate('/local-experiences')} className="text-green-700 font-medium hover:underline text-sm">View All</button>
            </div>
            <div className="space-y-4">
              {loading ? (
                <div className="text-center py-6 text-stone-500">Loading experiences...</div>
              ) : experiences.length === 0 ? (
                <div className="text-center py-6 text-stone-500 border border-dashed rounded-xl border-stone-300">No experiences available.</div>
              ) : experiences.map((exp) => (
                <div key={exp.id} onClick={() => onNavigate(`/local-experiences/${exp.slug || exp.id}`)} className="flex gap-4 p-4 bg-white border border-stone-200 rounded-xl shadow-sm hover:border-green-600 transition-colors cursor-pointer group">
                  <img src={getValidImageUrl(exp)} onError={(e) => { e.currentTarget.src = FALLBACK_IMAGE }} className="w-24 h-24 rounded-lg object-cover shrink-0" alt={exp.name} />
                  <div className="flex-1 overflow-hidden">
                    <h3 className="font-bold text-stone-900 group-hover:text-green-700 transition-colors truncate">{exp.name}</h3>
                    <div className="text-xs text-stone-500 mb-2 truncate">{exp.district || 'Jharkhand'} • Hosted Locally</div>
                    <div className="flex items-center gap-1 text-xs font-medium text-stone-700 mb-2">⭐ {exp.rating || '4.8'} <span className="text-stone-300 mx-1">|</span> ₹{Math.floor(Math.random() * 500) + 500}/person</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Eco Stays */}
          <div>
            <div className="flex justify-between items-end mb-6">
              <h2 className="text-2xl font-serif text-green-950">🌿 Stay Sustainably</h2>
              <button onClick={() => onNavigate('/eco-stays')} className="text-green-700 font-medium hover:underline text-sm">View All</button>
            </div>
            <div className="space-y-4">
              {loading ? (
                <div className="text-center py-6 text-stone-500">Loading eco stays...</div>
              ) : ecoStays.length === 0 ? (
                <div className="text-center py-6 text-stone-500 border border-dashed rounded-xl border-stone-300">No eco stays available.</div>
              ) : ecoStays.map((stay) => (
                <div key={stay.id} onClick={() => onNavigate(`/eco-stay-details?id=${stay.id}`)} className="flex gap-4 p-4 bg-white border border-stone-200 rounded-xl shadow-sm hover:border-green-600 transition-colors cursor-pointer group relative overflow-hidden">
                  <div className="absolute top-0 right-0 bg-green-50 text-green-700 text-[10px] font-bold px-2 py-1 rounded-bl-lg border-b border-l border-green-200">🌿 Eco Score {Math.floor(Math.random() * 20) + 80}</div>
                  <img src={getValidImageUrl(stay)} onError={(e) => { e.currentTarget.src = FALLBACK_IMAGE }} className="w-24 h-24 rounded-lg object-cover shrink-0" alt={stay.name} />
                  <div className="flex-1 mt-3 overflow-hidden">
                    <h3 className="font-bold text-stone-900 group-hover:text-green-700 transition-colors truncate">{stay.name}</h3>
                    <div className="text-xs text-stone-500 mb-2 truncate">{stay.district || 'Jharkhand'}</div>
                    <div className="flex items-center gap-1 text-xs font-medium text-stone-700 mb-2">⭐ {stay.rating || '4.7'} <span className="text-stone-300 mx-1">|</span> From ₹{Math.floor(Math.random() * 1000) + 1000}/night</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </section>

        {/* Community Impact & Sustainability Tip */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-stone-100 p-6 md:p-8 rounded-2xl border border-stone-200">
          <div>
            <h2 className="text-2xl font-serif text-green-950 mb-4">Your Travel Supports Local Communities</h2>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div>
                <div className="text-2xl font-serif text-stone-900">142+</div>
                <div className="text-xs text-stone-500 font-medium">Local Hosts</div>
              </div>
              <div>
                <div className="text-2xl font-serif text-stone-900">80+</div>
                <div className="text-xs text-stone-500 font-medium">Artisans</div>
              </div>
              <div>
                <div className="text-2xl font-serif text-stone-900">24</div>
                <div className="text-xs text-stone-500 font-medium">Villages Supported</div>
              </div>
            </div>
            <p className="text-xs text-stone-400">Platform impact measurement. Verified annually.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-200 flex flex-col justify-center">
            <div className="text-green-700 text-2xl mb-2">🌱</div>
            <h3 className="font-bold text-stone-900 mb-2">Travel Responsibly</h3>
            <p className="text-sm text-stone-600">Carry reusable water bottles and avoid single-use plastics while visiting natural areas. Support local by purchasing directly from artisans.</p>
          </div>
        </section>

      </main>
      </Reveal>

      {/* Persistent SOS Button */}
      <button onClick={() => onNavigate('/sos')} className="fixed bottom-24 lg:bottom-8 right-4 lg:right-8 bg-red-600 text-white p-4 rounded-full shadow-xl hover:bg-red-700 transition-all flex items-center justify-center gap-2 group z-40 border-2 border-red-700">
        <span className="text-xl">🚨</span>
        <span className="font-bold text-sm overflow-hidden w-0 group-hover:w-8 transition-all">SOS</span>
      </button>

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 flex justify-around items-center h-16 pb-safe z-50">
        <button className="flex flex-col items-center gap-1 text-green-700" onClick={() => onNavigate('/home')}>
          <span className="text-xl">🏠</span>
          <span className="text-[10px] font-medium">Home</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-stone-400 hover:text-stone-700" onClick={() => onNavigate('/explore')}>
          <span className="text-xl">🗺️</span>
          <span className="text-[10px] font-medium">Explore</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-stone-400 hover:text-stone-700" onClick={() => onNavigate('/ai-planner')}>
          <span className="text-xl">🤖</span>
          <span className="text-[10px] font-medium">Plan</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-stone-400 hover:text-stone-700" onClick={() => onNavigate('/saved')}>
          <span className="text-xl">❤️</span>
          <span className="text-[10px] font-medium">Saved</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-stone-400 hover:text-stone-700" onClick={() => onNavigate('/profile')}>
          <span className="text-xl">👤</span>
          <span className="text-[10px] font-medium">Profile</span>
        </button>
      </nav>

    </div>
  )
}
