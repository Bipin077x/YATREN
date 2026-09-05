import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'

export interface AdminAnalyticsWorkspaceProps {
  onNavigate: (href: string) => void
}

type AnalyticsTab = 'platform' | 'destination' | 'traveler'

export function AdminAnalyticsWorkspace({ onNavigate }: AdminAnalyticsWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<AnalyticsTab>('platform')

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  
  // Data states
  const [destinations, setDestinations] = useState<any[]>([])
  const [users, setUsers] = useState<any[]>([])
  const [bookings, setBookings] = useState<any[]>([])
  const [reviews, setReviews] = useState<any[]>([])
  const [trips, setTrips] = useState<any[]>([])
  const [favorites, setFavorites] = useState<any[]>([])

  // Time filter
  const [timeFilter, setTimeFilter] = useState('All Time')

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setLoading(true)
    setError(null)
    try {
      // 1. Destinations
      const { data: destData, error: destError } = await supabase.from('Yatren').select('id, name, is_published, category, district, latitude, longitude, image_url, admin_image_url')
      if (destError) throw destError
      
      // 2. Users
      const { data: userData, error: userError } = await supabase.from('User').select('id, status, created_at')
      if (userError) throw userError

      // 3. Bookings
      const { data: bookingData, error: bookingError } = await supabase.from('Booking').select('*')
      if (bookingError && bookingError.code !== '42P01') console.error('Booking fetch error:', bookingError) // 42P01 is table not found
      
      const bData = bookingData || [];

      // 4. Reviews
      const { data: reviewData, error: reviewError } = await supabase.from('Review').select('*')
      if (reviewError && reviewError.code !== '42P01') {
        const { data: altReviewData, error: altReviewError } = await supabase.from('reviews').select('*')
        if (!altReviewError) setReviews(altReviewData || [])
      } else {
        setReviews(reviewData || [])
      }

      // 5. Trips
      const { data: tripData } = await supabase.from('trips').select('id, created_at')
      
      // 6. Favorites
      const { data: favData } = await supabase.from('favorites').select('id, target_id, target_type')

      setDestinations(destData || [])
      setUsers(userData || [])
      setBookings(bData)
      setTrips(tripData || [])
      setFavorites(favData || [])

    } catch (err: any) {
      console.error('Analytics fetch error:', err)
      setError('Unable to load analytics. Please try again.')
    } finally {
      setLoading(false)
    }
  }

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
        <div className="w-8 h-8 bg-emerald-700 text-white rounded-full flex items-center justify-center font-bold text-xs">AD</div>
      </div>
    </header>
  )

  // Filter Data by Time
  const filterByTime = (data: any[], dateField = 'created_at') => {
    if (timeFilter === 'All Time') return data;
    const now = new Date();
    const cutoff = new Date();
    if (timeFilter === '7 Days') cutoff.setDate(now.getDate() - 7);
    if (timeFilter === '30 Days') cutoff.setDate(now.getDate() - 30);
    if (timeFilter === '90 Days') cutoff.setDate(now.getDate() - 90);
    
    return data.filter(item => {
      if (!item[dateField]) return true;
      return new Date(item[dateField]) >= cutoff;
    });
  }

  const filteredUsers = filterByTime(users);
  const filteredBookings = filterByTime(bookings);
  const filteredReviews = filterByTime(reviews);
  const filteredTrips = filterByTime(trips);

  // --- PLATFORM METRICS ---
  const totalDestinations = destinations.length;
  const publishedDestinations = destinations.filter(d => d.is_published).length;
  const totalUsersMetric = filteredUsers.length;
  const totalBookingsMetric = filteredBookings.length;
  const totalReviewsMetric = filteredReviews.length;
  const totalTripsMetric = filteredTrips.length;
  const totalFavoritesMetric = favorites.length; // Favorites might not have created_at consistently, we'll just show total.

  const confirmedBookings = filteredBookings.filter(b => b.status === 'CONFIRMED' || b.status === 'confirmed' || b.status === 'COMPLETED').length;
  const pendingBookings = filteredBookings.filter(b => b.status === 'PENDING' || b.status === 'pending').length;
  const cancelledBookings = filteredBookings.filter(b => b.status === 'CANCELLED' || b.status === 'cancelled').length;

  const totalDemoRevenue = filteredBookings.reduce((sum, b) => {
    const amount = parseFloat(b.total_amount || b.price || b.amount || 0);
    return sum + (isNaN(amount) ? 0 : amount);
  }, 0);

  // --- DESTINATION METRICS ---
  const destWithCoords = destinations.filter(d => d.latitude && d.longitude).length;
  const gisCoverage = totalDestinations > 0 ? ((destWithCoords / totalDestinations) * 100).toFixed(1) : 0;
  
  const destWithImages = destinations.filter(d => d.image_url || d.admin_image_url).length;
  const imageCoverage = totalDestinations > 0 ? ((destWithImages / totalDestinations) * 100).toFixed(1) : 0;

  // Categories
  const categoryCounts = destinations.reduce((acc, d) => {
    const cat = d.category || 'Uncategorized';
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Popular Destinations (Bookings)
  const bookingCountsByDest = filteredBookings.reduce((acc, b) => {
    const dId = b.resource_id || b.destination_id;
    if (dId) {
      acc[dId] = (acc[dId] || 0) + 1;
    }
    return acc;
  }, {} as Record<string, number>);

  const popularByBookings = (Object.entries(bookingCountsByDest) as [string, number][])
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([id, count]) => {
      const dest = destinations.find(d => d.id.toString() === id.toString());
      return { name: dest?.name || `Dest #${id}`, count: Number(count) };
    });

  // Popular Destinations (Favorites)
  const favCountsByDest = favorites.reduce((acc, f) => {
    const dId = f.target_id || f.destination_id;
    if (dId) {
      acc[dId] = (acc[dId] || 0) + 1;
    }
    return acc;
  }, {} as Record<string, number>);

  const popularByFavs = (Object.entries(favCountsByDest) as [string, number][])
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([id, count]) => {
      const dest = destinations.find(d => d.id.toString() === id.toString());
      return { name: dest?.name || `Dest #${id}`, count: Number(count) };
    });

  // Review metrics
  const validReviews = filteredReviews.filter(r => r.rating);
  const avgRating = validReviews.length > 0 
    ? (validReviews.reduce((sum, r) => sum + (Number(r.rating) || 0), 0) / validReviews.length).toFixed(1)
    : '0.0';
  
  const ratingDistribution = validReviews.reduce((acc, r) => {
    const rating = Math.round(Number(r.rating) || 0);
    if (rating >= 1 && rating <= 5) {
      acc[rating] = (acc[rating] || 0) + 1;
    }
    return acc;
  }, { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 } as Record<number, number>);

  // Most reviewed
  const reviewCountsByDest = filteredReviews.reduce((acc, r) => {
    const dId = r.destination_id;
    if (dId) {
      acc[dId] = (acc[dId] || 0) + 1;
    }
    return acc;
  }, {} as Record<string, number>);

  const popularByReviews = (Object.entries(reviewCountsByDest) as [string, number][])
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([id, count]) => {
      const dest = destinations.find(d => d.id.toString() === id.toString());
      return { name: dest?.name || `Dest #${id}`, count: Number(count) };
    });


  // Recent activity
  const sortedBookings = [...bookings].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  const recentBooking = sortedBookings[0];

  const sortedReviews = [...reviews].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  const recentReview = sortedReviews[0];


  if (loading) {
    return (
      <div className="min-h-screen bg-stone-100 flex flex-col font-sans">
        <TopNav />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
             <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
             <div className="text-stone-600 font-bold">Loading analytics...</div>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
       <div className="min-h-screen bg-stone-100 flex flex-col font-sans">
        <TopNav />
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="bg-red-50 text-red-700 p-6 rounded-xl border border-red-200 shadow-sm max-w-md text-center">
             <div className="text-3xl mb-2">⚠️</div>
             <h2 className="font-bold text-lg mb-2">Error</h2>
             <p className="text-sm">{error}</p>
             <button onClick={fetchData} className="mt-4 bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm">Try Again</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-stone-100 font-sans text-stone-900 pb-24 lg:pb-0 flex flex-col overflow-hidden">
      <TopNav />

      {/* Sub Header for Analytics Workspace */}
      <div className="bg-white border-b border-stone-200 shrink-0 shadow-sm z-40">
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-serif text-stone-900 mb-0.5 flex items-center gap-2">Platform Analytics</h1>
            <p className="text-xs text-stone-500 font-medium">Real-time usage and performance metrics for YATREN.</p>
          </div>
          
          <div className="flex flex-col items-end gap-2">
            <div className="flex gap-2 text-xs font-bold w-full lg:w-auto">
              <select 
                value={timeFilter}
                onChange={(e) => setTimeFilter(e.target.value)}
                className="bg-white border border-stone-300 rounded-lg py-2 px-3 outline-none flex-1 lg:flex-none">
                <option>7 Days</option>
                <option>30 Days</option>
                <option>90 Days</option>
                <option>All Time</option>
              </select>
              <button onClick={fetchData} className="admin-button bg-[#1a1c1e] text-white px-4 py-2 rounded-lg shadow-sm">Refresh Data</button>
            </div>
            <div className="text-[10px] text-stone-400 font-bold tracking-wider uppercase">
              Live Data Source: Supabase
            </div>
          </div>
        </div>

        {/* View Toggle / Tabs */}
        <div className="px-4 sm:px-6 lg:px-8 flex gap-4 border-t border-stone-100 overflow-x-auto hide-scrollbar">
          {[
            { id: 'platform', label: 'Overview' },
            { id: 'destination', label: 'Destinations & GIS' },
            { id: 'traveler', label: 'Users & Activity' },
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id as AnalyticsTab)} 
              className={`py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${activeTab === tab.id ? 'border-[#1a1c1e] text-stone-900' : 'border-transparent text-stone-500 hover:text-stone-700'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <main className="flex-1 overflow-hidden flex flex-col relative">
        
        {/* ================= VIEW: OVERVIEW ================= */}
        {activeTab === 'platform' && (
          <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 max-w-[1800px] mx-auto w-full custom-scrollbar space-y-6">
            
            {/* KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
                <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1">Total Destinations</div>
                <div className="text-2xl font-black font-mono text-stone-900">{totalDestinations}</div>
                <div className="text-[10px] font-bold mt-1 text-emerald-600">{publishedDestinations} Published</div>
              </div>
              
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
                <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1">Total Users</div>
                <div className="text-2xl font-black font-mono text-stone-900">{totalUsersMetric}</div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
                <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1">Total Bookings</div>
                <div className="text-2xl font-black font-mono text-stone-900">{totalBookingsMetric}</div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
                <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1">Demo Booking Value</div>
                <div className="text-2xl font-black font-mono text-stone-900">₹{totalDemoRevenue.toLocaleString()}</div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
                <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1">Total Reviews</div>
                <div className="text-2xl font-black font-mono text-stone-900">{totalReviewsMetric}</div>
                <div className="text-[10px] font-bold mt-1 text-emerald-600">{avgRating} Avg Rating</div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
                <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1">Total Trips</div>
                <div className="text-2xl font-black font-mono text-stone-900">{totalTripsMetric}</div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-6">
                <h3 className="font-bold text-stone-900 mb-6">Booking Status</h3>
                {totalBookingsMetric === 0 ? (
                  <div className="text-sm text-stone-500 italic py-8 text-center">No booking data available yet.</div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-24 text-sm text-stone-600">Confirmed</div>
                      <div className="flex-1 h-4 bg-stone-100 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${(confirmedBookings / totalBookingsMetric) * 100}%` }}></div>
                      </div>
                      <div className="w-12 text-right font-mono text-sm font-bold">{confirmedBookings}</div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-24 text-sm text-stone-600">Pending</div>
                      <div className="flex-1 h-4 bg-stone-100 rounded-full overflow-hidden">
                        <div className="h-full bg-amber-500 rounded-full" style={{ width: `${(pendingBookings / totalBookingsMetric) * 100}%` }}></div>
                      </div>
                      <div className="w-12 text-right font-mono text-sm font-bold">{pendingBookings}</div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-24 text-sm text-stone-600">Cancelled</div>
                      <div className="flex-1 h-4 bg-stone-100 rounded-full overflow-hidden">
                        <div className="h-full bg-red-500 rounded-full" style={{ width: `${(cancelledBookings / totalBookingsMetric) * 100}%` }}></div>
                      </div>
                      <div className="w-12 text-right font-mono text-sm font-bold">{cancelledBookings}</div>
                    </div>
                  </div>
                )}
              </div>

              <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-6">
                <h3 className="font-bold text-stone-900 mb-6">Recent Activity</h3>
                <div className="space-y-4">
                  {recentBooking ? (
                    <div className="flex items-start gap-3 p-3 bg-stone-50 rounded-lg border border-stone-100">
                      <div className="text-xl">📅</div>
                      <div>
                        <div className="text-sm font-bold">New Booking (Status: {recentBooking.status})</div>
                        <div className="text-xs text-stone-500">{new Date(recentBooking.created_at).toLocaleString()}</div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-sm text-stone-500 italic">No recent bookings.</div>
                  )}

                  {recentReview ? (
                    <div className="flex items-start gap-3 p-3 bg-stone-50 rounded-lg border border-stone-100">
                      <div className="text-xl">⭐</div>
                      <div>
                        <div className="text-sm font-bold">New Review ({recentReview.rating} Stars)</div>
                        <div className="text-xs text-stone-500">{new Date(recentReview.created_at).toLocaleString()}</div>
                      </div>
                    </div>
                  ) : (
                     <div className="text-sm text-stone-500 italic">No recent reviews.</div>
                  )}
                </div>
              </div>

            </div>

          </div>
        )}

        {/* ================= VIEW: DESTINATION ================= */}
        {activeTab === 'destination' && (
          <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 max-w-[1800px] mx-auto w-full custom-scrollbar space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
                <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1">GIS Coverage</div>
                <div className="text-2xl font-black font-mono text-stone-900">{gisCoverage}%</div>
                <div className="text-[10px] font-bold mt-1 text-emerald-600">{destWithCoords} / {totalDestinations} mapped</div>
              </div>
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
                <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1">Image Coverage</div>
                <div className="text-2xl font-black font-mono text-stone-900">{imageCoverage}%</div>
                <div className="text-[10px] font-bold mt-1 text-emerald-600">{destWithImages} / {totalDestinations} configured</div>
              </div>
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
                <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1">Total Favorites</div>
                <div className="text-2xl font-black font-mono text-stone-900">{totalFavoritesMetric}</div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-6">
                <h3 className="font-bold text-stone-900 mb-6">Destinations by Category</h3>
                {Object.keys(categoryCounts).length === 0 ? (
                  <div className="text-sm text-stone-500 italic">No categories found.</div>
                ) : (
                  <div className="space-y-3">
                    {(Object.entries(categoryCounts) as [string, number][]).sort((a, b) => b[1] - a[1]).map(([cat, count]) => (
                      <div key={cat} className="flex items-center gap-4">
                        <div className="w-24 text-sm text-stone-600 truncate" title={cat}>{cat}</div>
                        <div className="flex-1 h-3 bg-stone-100 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-500 rounded-full" style={{ width: `${(count / totalDestinations) * 100}%` }}></div>
                        </div>
                        <div className="w-8 text-right font-mono text-xs">{count}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-6">
                <h3 className="font-bold text-stone-900 mb-6">Most Booked Destinations</h3>
                {popularByBookings.length === 0 ? (
                   <div className="text-sm text-stone-500 italic">No bookings found in this period.</div>
                ) : (
                  <div className="space-y-4">
                    {popularByBookings.map((p, i) => (
                      <div key={i} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-stone-400 w-4">{i + 1}.</span>
                          <span className="text-sm font-medium">{p.name}</span>
                        </div>
                        <span className="font-mono text-xs bg-stone-100 px-2 py-1 rounded">{p.count}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-6">
                <h3 className="font-bold text-stone-900 mb-6">Most Favorited Destinations</h3>
                {popularByFavs.length === 0 ? (
                   <div className="text-sm text-stone-500 italic">No favorites found.</div>
                ) : (
                  <div className="space-y-4">
                    {popularByFavs.map((p, i) => (
                      <div key={i} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-stone-400 w-4">{i + 1}.</span>
                          <span className="text-sm font-medium">{p.name}</span>
                        </div>
                        <span className="font-mono text-xs bg-pink-50 text-pink-600 border border-pink-100 px-2 py-1 rounded">♥ {p.count}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* ================= VIEW: TRAVELER ================= */}
        {activeTab === 'traveler' && (
           <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 max-w-[1800px] mx-auto w-full custom-scrollbar space-y-6">
            
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
               <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-6">
                <h3 className="font-bold text-stone-900 mb-6">Review Rating Distribution</h3>
                {validReviews.length === 0 ? (
                  <div className="text-sm text-stone-500 italic py-8 text-center">No review data available yet.</div>
                ) : (
                  <div className="space-y-3">
                    {[5, 4, 3, 2, 1].map(stars => {
                      const count = ratingDistribution[stars] || 0;
                      const pct = validReviews.length > 0 ? (count / validReviews.length) * 100 : 0;
                      return (
                        <div key={stars} className="flex items-center gap-4">
                          <div className="w-12 text-sm text-stone-600 text-right">{stars} ⭐</div>
                          <div className="flex-1 h-3 bg-stone-100 rounded-full overflow-hidden">
                            <div className="h-full bg-yellow-400 rounded-full" style={{ width: `${pct}%` }}></div>
                          </div>
                          <div className="w-8 text-right font-mono text-xs">{count}</div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>

               <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-6">
                <h3 className="font-bold text-stone-900 mb-6">Most Reviewed Destinations</h3>
                {popularByReviews.length === 0 ? (
                   <div className="text-sm text-stone-500 italic py-8 text-center">No reviews found.</div>
                ) : (
                  <div className="space-y-4">
                    {popularByReviews.map((p, i) => (
                      <div key={i} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-stone-400 w-4">{i + 1}.</span>
                          <span className="text-sm font-medium">{p.name}</span>
                        </div>
                        <span className="font-mono text-xs bg-stone-100 px-2 py-1 rounded">{p.count} reviews</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
             </div>

             <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-6">
               <h3 className="font-bold text-stone-900 mb-2">AI Planner Usage</h3>
               <p className="text-sm text-stone-500 mb-6">Total AI Trips Generated in Period: <strong className="text-stone-900">{totalTripsMetric}</strong></p>
               
               {totalTripsMetric === 0 ? (
                  <div className="text-sm text-stone-500 italic bg-stone-50 p-6 rounded-lg text-center">No AI planner usage tracking data available in this period.</div>
               ) : (
                  <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl shadow-sm flex items-start gap-4">
                    <div className="text-2xl mt-1">🤖</div>
                    <div>
                      <h4 className="font-bold text-blue-900 text-sm">Active AI Engagement</h4>
                      <p className="text-sm text-stone-700 mt-1">The AI Planner has generated {totalTripsMetric} distinct itineraries. Ensure your destinations have complete descriptions and categories so the AI can recommend them accurately.</p>
                    </div>
                  </div>
               )}
             </div>

           </div>
        )}

      </main>
    </div>
  )
}
