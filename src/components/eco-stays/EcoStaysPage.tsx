import { useState, useEffect } from 'react';
import { api } from '../../lib/api';
import { Reveal } from '../ui/Reveal';

export interface EcoStaysPageProps {
  onNavigate: (href: string) => void
}

export function EcoStaysPage({ onNavigate }: EcoStaysPageProps) {
  const [mapMode, setMapMode] = useState<'list' | 'map'>('list')
  const [searchLocation, setSearchLocation] = useState('')
  const [selectedStay, setSelectedStay] = useState<any>(null)
  const [stays, setStays] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [sortBy, setSortBy] = useState('Recommended')

  useEffect(() => {
    const fetchStays = async () => {
      try {
        setLoading(true);
        const data = await api.get('/ecostays');
        setStays(data);
      } catch (err) {
        console.error('Failed to load eco stays:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStays();
  }, []);

  const filteredStays = stays.filter(stay => {
    if (searchLocation) {
      const loc = stay.location?.toLowerCase() || '';
      const name = stay.name?.toLowerCase() || '';
      const q = searchLocation.toLowerCase();
      if (!loc.includes(q) && !name.includes(q)) return false;
    }
    return true;
  }).sort((a, b) => {
    if (sortBy === 'Price: Low to High') return (a.price || 0) - (b.price || 0);
    if (sortBy === 'Highest Rated') return (b.seo_metadata?.rating || 0) - (a.seo_metadata?.rating || 0);
    if (sortBy === 'Highest Eco Score') return (b.seo_metadata?.ecoScore || 0) - (a.seo_metadata?.ecoScore || 0);
    return 0;
  });
  
  // Booking Flow State
  const [bookingState, setBookingState] = useState<'initial' | 'checking' | 'review' | 'confirmed'>('initial')
  const [guests, setGuests] = useState(2)

  const handleBookClick = () => {
    if (bookingState === 'initial') {
      setBookingState('checking')
      setTimeout(() => setBookingState('review'), 1000)
    } else if (bookingState === 'review') {
      setBookingState('checking')
      setTimeout(() => setBookingState('confirmed'), 1500)
    }
  }

  const closeStayDetails = () => {
    setSelectedStay(null)
    setBookingState('initial')
  }

  // Top Nav
  const TopNav = () => (
    <header className="bg-white border-b border-stone-200 sticky top-0 z-50 px-4 md:px-8 py-4 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-4 md:gap-8">
        <div className="flex items-center gap-2 text-green-950 text-lg md:text-xl font-serif cursor-pointer" onClick={() => onNavigate('/home')}>
          <span className="text-xl md:text-2xl">🌿</span>
          <span className="hidden md:inline">YATREN</span>
        </div>
        <nav className="hidden lg:flex gap-6 text-sm font-medium text-stone-600">
          <button onClick={() => onNavigate('/home')} className="hover:text-green-700">Home</button>
          <button onClick={() => onNavigate('/explore')} className="hover:text-green-700">Explore</button>
          <button onClick={() => onNavigate('/ai-planner')} className="hover:text-green-700">Plan Trip</button>
          <button onClick={() => onNavigate('/local-experiences')} className="hover:text-green-700">Experiences</button>
          <button className="text-green-700 font-bold">Eco Stays</button>
          <button onClick={() => onNavigate('/marketplace')} className="hover:text-green-700">Marketplace</button>
        </nav>
      </div>
      <div className="flex items-center gap-4 md:gap-6">
        <button className="hidden md:block text-stone-500 hover:text-stone-800 font-medium text-sm">My Trips</button>
        <button className="hidden md:block text-stone-500 hover:text-stone-800 font-medium text-sm">Saved</button>
        <button className="relative p-2 text-stone-600 hover:bg-stone-100 rounded-full" onClick={() => onNavigate('/notifications')}>🔔</button>
        <div className="w-8 h-8 md:w-10 md:h-10 bg-green-700 text-white rounded-full flex items-center justify-center font-bold shadow-sm cursor-pointer" onClick={() => onNavigate('/profile')}>B</div>
      </div>
    </header>
  )

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-800 pb-24 md:pb-0 flex flex-col">
      <TopNav />

      {/* Hero Section */}
      <section className="relative bg-stone-900 overflow-hidden shrink-0">
        <img src="https://images.unsplash.com/photo-1542718610-a1d656d1884c?q=80&w=2000&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-70" alt="Forest Eco Lodge" />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-900/80 via-stone-900/40 to-transparent"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <h1 className="text-4xl md:text-6xl font-serif text-white mb-6 text-center">Stay Close to Nature</h1>
          <p className="text-lg md:text-xl text-stone-300 font-medium max-w-3xl mx-auto mb-12 text-center">Discover verified stays that connect travelers with Jharkhand's landscapes, communities, and sustainable tourism.</p>
          
          <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg max-w-4xl mx-auto bg-white rounded-2xl p-2 flex flex-col md:flex-row shadow-2xl items-center gap-2">
            <div className="flex-[1.5] w-full px-4 py-2 flex flex-col justify-center">
              <label className="text-[10px] font-bold text-stone-800 uppercase tracking-wider">Where?</label>
              <input type="text" placeholder="Destination / District / Landmark" className="w-full bg-transparent focus:outline-none text-stone-900 font-bold placeholder-stone-400 mt-1" value={searchLocation} onChange={(e) => setSearchLocation(e.target.value)} />
            </div>
            <div className="hidden md:block w-px h-12 bg-stone-200"></div>
            <div className="flex-1 w-full px-4 py-2 flex flex-col justify-center border-t md:border-t-0 border-stone-200">
              <label className="text-[10px] font-bold text-stone-800 uppercase tracking-wider">Check-in</label>
              <input type="text" placeholder="Add dates" className="w-full bg-transparent focus:outline-none text-stone-900 font-bold placeholder-stone-400 mt-1" />
            </div>
            <div className="hidden md:block w-px h-12 bg-stone-200"></div>
            <div className="flex-1 w-full px-4 py-2 flex flex-col justify-center border-t md:border-t-0 border-stone-200">
              <label className="text-[10px] font-bold text-stone-800 uppercase tracking-wider">Check-out</label>
              <input type="text" placeholder="Add dates" className="w-full bg-transparent focus:outline-none text-stone-900 font-bold placeholder-stone-400 mt-1" />
            </div>
            <div className="hidden md:block w-px h-12 bg-stone-200"></div>
            <div className="flex-1 w-full px-4 py-2 flex flex-col justify-center border-t md:border-t-0 border-stone-200">
              <label className="text-[10px] font-bold text-stone-800 uppercase tracking-wider">Guests</label>
              <input type="text" defaultValue="2 Guests" className="w-full bg-transparent focus:outline-none text-stone-900 font-bold placeholder-stone-400 mt-1" />
            </div>
            <button className="w-full md:w-auto h-full bg-green-700 hover:bg-green-800 text-white font-bold py-4 px-8 rounded-xl transition-colors shrink-0">
              Search Stays
            </button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <div className="bg-white border-b border-stone-200 overflow-x-auto hide-scrollbar sticky top-[72px] md:top-[73px] z-30 shrink-0 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex gap-6 md:gap-10">
          {[
            { icon: '🏡', label: 'Homestay' },
            { icon: '🌿', label: 'Eco Lodge' },
            { icon: '🏕️', label: 'Camping' },
            { icon: '🌲', label: 'Forest Stay' },
            { icon: '🏘️', label: 'Community Stay' },
            { icon: '🏨', label: 'Sustainable Hotel' }
          ].map(c => (
            <button key={c.label} className="flex flex-col items-center gap-2 group shrink-0 min-w-[64px]">
              <div className="w-12 h-12 rounded-full bg-stone-50 flex items-center justify-center text-2xl group-hover:bg-green-100 group-hover:text-green-800 transition-colors border border-stone-200 group-hover:border-green-300 shadow-sm">
                {c.icon}
              </div>
              <span className="text-xs font-bold text-stone-600 group-hover:text-green-800 whitespace-nowrap">{c.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1 flex flex-col">
        
        {/* Results Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8 shrink-0">
          <div>
            <h2 className="text-3xl font-serif text-green-950">{filteredStays.length} Eco Stays</h2>
            <p className="text-stone-500 font-medium mt-1">Jharkhand · Eco Stays</p>
          </div>
          
          <div className="flex items-center gap-3 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0 hide-scrollbar">
            {/* View Toggle */}
            <div className="bg-stone-200 p-1 rounded-lg flex shrink-0">
              <button onClick={() => setMapMode('list')} className={`px-4 py-1.5 rounded-md text-sm font-bold transition-colors ${mapMode === 'list' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600 hover:text-stone-900'}`}>List</button>
              <button onClick={() => setMapMode('map')} className={`px-4 py-1.5 rounded-md text-sm font-bold transition-colors flex items-center gap-1 ${mapMode === 'map' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600 hover:text-stone-900'}`}>Map 🗺️</button>
            </div>
            
            {/* Sort */}
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="bg-white border border-stone-300 text-stone-700 text-sm font-bold rounded-lg px-4 py-2 focus:ring-green-500 focus:border-green-500 shrink-0">
              <option>Recommended</option>
              <option>Highest Eco Score</option>
              <option>Price: Low to High</option>
              <option>Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Main Content Layout */}
        <div className="flex flex-col lg:flex-row gap-8 flex-1">
          
          {/* Filters Sidebar */}
          <aside className="w-full lg:w-64 shrink-0 hidden lg:block">
            <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sticky top-[200px] space-y-8 bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-stone-900">Filters</h3>
                <button className="text-xs text-green-700 font-bold hover:underline">Clear all</button>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">Price</h4>
                <div className="space-y-2">
                  {['Under ₹1,000', '₹1,000–₹2,500', '₹2,500–₹5,000', '₹5,000+'].map(l => (
                    <label key={l} className="flex items-center gap-3 text-sm text-stone-700 cursor-pointer group">
                      <input type="checkbox" className="rounded border-stone-300 text-green-600 focus:ring-green-500" />
                      <span className="group-hover:text-green-700">{l}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-stone-100">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">🌿 Sustainability</h4>
                <div className="space-y-2">
                  {['Eco Verified', 'Solar Energy', 'Waste Segregation', 'Local Food', 'Local Employment'].map(l => (
                    <label key={l} className="flex items-center gap-3 text-sm text-stone-700 cursor-pointer group">
                      <input type="checkbox" className="rounded border-stone-300 text-green-600 focus:ring-green-500" />
                      <span className="group-hover:text-green-700">{l}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-stone-100">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">Eco Score</h4>
                <div className="space-y-2">
                  {['80+', '70+', '60+', 'Any'].map(l => (
                    <label key={l} className="flex items-center gap-3 text-sm text-stone-700 cursor-pointer group">
                      <input type="radio" name="eco_score" className="text-green-600 focus:ring-green-500" />
                      <span className="group-hover:text-green-700">{l}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-stone-100">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">Amenities</h4>
                <div className="space-y-2">
                  {['Wi-Fi', 'Parking', 'Restaurant', 'Hot Water', 'Power Backup', 'Bonfire'].map(l => (
                    <label key={l} className="flex items-center gap-3 text-sm text-stone-700 cursor-pointer group">
                      <input type="checkbox" className="rounded border-stone-300 text-green-600 focus:ring-green-500" />
                      <span className="group-hover:text-green-700">{l}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Results Area */}
          <div className="flex-1">
            
            {/* AI Recommendation Banner */}
            <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl mb-6 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between shadow-sm">
              <div className="flex gap-3 items-start">
                <span className="text-2xl mt-1 md:mt-0">🤖</span>
                <div>
                  <h3 className="font-bold text-blue-900 text-sm flex items-center gap-2">
                    Recommended Stays
                    <span className="bg-blue-200 text-blue-800 text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded font-bold">AI Trip Fit</span>
                  </h3>
                  <p className="text-sm text-blue-800 mt-1">Because you selected <strong>Nature + Eco Tourism</strong> in your planner, we recommend these eco-certified forest stays near your route.</p>
                </div>
              </div>
            </div>

            {mapMode === 'list' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {loading ? (
                  <div className="col-span-full py-12 text-center text-stone-500">Loading stays...</div>
                ) : filteredStays.length === 0 ? (
                  <div className="col-span-full py-12 text-center text-stone-500">No eco stays found.</div>
                ) : (
                  filteredStays.map(stay => (
                    <div key={stay.id} className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm hover:border-green-500 transition-colors cursor-pointer group flex flex-col" onClick={() => setSelectedStay(stay)}>
                      <div className="h-48 bg-stone-200 relative shrink-0">
                        {stay.media && stay.media.length > 0 ? (
                          <img src={stay.media[0].url || stay.media[0]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={stay.name} />
                        ) : (
                          <img src="https://images.unsplash.com/photo-1542718610-a1d656d1884c?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={stay.name} />
                        )}
                        <button className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-stone-400 hover:text-red-500 shadow-sm transition-colors text-lg">♡</button>
                        {stay.seo_metadata?.ecoScore && stay.seo_metadata.ecoScore > 80 && (
                          <div className="absolute top-3 left-3 bg-stone-900/80 backdrop-blur text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">🌿 Featured Eco Stay</div>
                        )}
                      </div>
                      <div className="p-5 flex flex-col justify-between flex-1">
                        <div>
                          <div className="flex gap-2 mb-3 text-[10px] font-bold uppercase tracking-wider">
                            <span className="text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-1 rounded flex items-center gap-1">✓ Eco Verified</span>
                            {stay.seo_metadata?.ecoScore && <span className="text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-1 rounded flex items-center gap-1">🌿 Eco Score {stay.seo_metadata.ecoScore}</span>}
                          </div>
                          <h3 className="font-bold text-stone-900 group-hover:text-green-700 transition-colors leading-tight">{stay.name}</h3>
                          <p className="text-xs text-stone-600 my-4 line-clamp-2">{stay.description}</p>
                          <div className="grid grid-cols-2 gap-2 text-xs text-stone-500 mb-4">
                            <span className="flex items-center gap-1 font-medium text-stone-700">⭐ {stay.seo_metadata?.rating || 4.5}</span>
                            <span className="flex items-center gap-1 truncate" title={stay.location}>📍 {stay.location || 'Jharkhand'}</span>
                            <span className="flex items-center gap-1">🏡 {stay.seo_metadata?.category || 'Eco Stay'}</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between pt-3 border-t border-stone-100">
                          <div className="font-bold text-stone-900">₹{stay.price || 1500} <span className="text-xs font-normal text-stone-500">/ night</span></div>
                          <button className="bg-green-50 text-green-800 border border-green-200 px-4 py-1.5 rounded-lg font-bold shadow-sm hover:bg-green-100 transition-colors text-xs">View Stay</button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            ) : (
              <div className="h-[70vh] bg-stone-200 rounded-2xl relative overflow-hidden border border-stone-200 shadow-sm">
                <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2000&auto=format&fit=crop" className="w-full h-full object-cover opacity-80 mix-blend-multiply" alt="Map View" />
                <div className="absolute inset-0 bg-stone-900/5"></div>
                
                {/* Map Controls */}
                <div className="absolute top-4 right-4 flex flex-col gap-2 z-20">
                  <button className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg w-10 h-10 bg-white rounded-lg shadow-md border border-stone-200 flex items-center justify-center text-stone-700 hover:text-green-700 transition-colors font-bold text-lg">+</button>
                  <button className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg w-10 h-10 bg-white rounded-lg shadow-md border border-stone-200 flex items-center justify-center text-stone-700 hover:text-green-700 transition-colors font-bold text-lg">−</button>
                </div>

                {/* Map Markers */}
                <button onClick={() => setSelectedStay({ id: 1, name: 'Forest Edge Homestay', price: 1800 })} className="absolute top-[35%] left-[40%] -translate-x-1/2 -translate-y-full group cursor-pointer">
                  <div className="bg-green-700 text-white px-2 py-1.5 rounded-lg shadow-lg font-bold text-xs whitespace-nowrap flex items-center gap-1 group-hover:scale-110 transition-transform origin-bottom border-2 border-white">
                    <span>🌿</span> ₹1,800
                  </div>
                  <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-white mx-auto relative -top-1"></div>
                </button>
              </div>
            )}
            
          </div>
        </div>
      </div>

      {/* Slide-out Overlay for Stay Detail & Booking */}
      {selectedStay && (
        <div className="fixed inset-0 z-[100] flex animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm" onClick={closeStayDetails}></div>
          <div className="absolute right-0 top-0 bottom-0 w-full max-w-4xl bg-stone-50 shadow-2xl flex flex-col animate-in slide-in-from-right duration-500 overflow-hidden">
            
            <div className="bg-white border-b border-stone-200 px-6 py-4 flex justify-between items-center z-10 shadow-sm shrink-0">
              <div className="flex items-center gap-3">
                <button onClick={closeStayDetails} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-stone-100 font-bold text-stone-500">✕</button>
                <h2 className="text-xl font-bold text-stone-900 truncate">{selectedStay.name}</h2>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-stone-100 text-stone-700 font-bold rounded-lg hover:bg-stone-200 transition-colors text-sm border border-stone-200 hidden sm:block">♡ Save</button>
                <button className="px-4 py-2 bg-green-950 text-white font-bold rounded-lg hover:bg-green-900 transition-colors text-sm shadow-sm hidden sm:block">Share</button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto flex flex-col md:flex-row">
              {/* Left Detail Scroll */}
              <div className="w-full md:w-2/3 p-6 space-y-8">
                
                {/* Gallery */}
                <div className="h-64 sm:h-80 relative rounded-2xl overflow-hidden shadow-sm">
                  <img src={selectedStay.media?.[0]?.url || selectedStay.media?.[0] || "https://images.unsplash.com/photo-1542718610-a1d656d1884c?q=80&w=1000&auto=format&fit=crop"} className="w-full h-full object-cover" alt="Stay" />
                  <div className="absolute bottom-4 right-4 bg-stone-900/80 backdrop-blur text-white px-3 py-1.5 rounded-lg text-xs font-bold">1 / {selectedStay.media?.length || 1} Photos</div>
                </div>

                {/* Summary */}
                <div>
                  <div className="flex gap-2 mb-3 text-[10px] font-bold uppercase tracking-wider">
                    <span className="text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-1 rounded flex items-center gap-1">✓ Eco Verified</span>
                    <span className="text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-1 rounded flex items-center gap-1">🌿 Eco Score {selectedStay.seo_metadata?.ecoScore || 88}</span>
                  </div>
                  <h1 className="text-3xl font-serif text-green-950 mb-2">{selectedStay.name}</h1>
                  <p className="text-sm text-stone-500 font-medium mb-4">{selectedStay.location || 'Jharkhand'} • ⭐ {selectedStay.seo_metadata?.rating || 4.5}</p>
                  
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-stone-700 font-medium py-4 border-y border-stone-200">
                    <span>🏡 {selectedStay.seo_metadata?.category || 'Eco Stay'}</span>
                    <span>👥 Up to {selectedStay.capacity || 4} Guests</span>
                    <span>🛏️ {selectedStay.capacity ? Math.ceil(selectedStay.capacity / 2) : 2} Beds</span>
                    <span>🚿 1 Bath</span>
                  </div>
                </div>

                {/* Sustainability Breakdown */}
                <section className="bg-emerald-50 rounded-2xl border border-emerald-100 p-6">
                  <h2 className="text-xl font-serif text-emerald-950 mb-4 flex items-center gap-2"><span>🌿</span> Sustainability at This Property</h2>
                  <div className="flex items-end justify-between border-b border-emerald-100 pb-4 mb-4">
                    <div>
                      <div className="text-3xl font-bold text-emerald-700">88<span className="text-lg text-emerald-500">/100</span></div>
                      <div className="text-xs text-emerald-600 font-bold uppercase tracking-wider mt-1">✓ Verified Eco Score</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-y-4 gap-x-2 text-sm">
                    <div>
                      <div className="font-bold text-emerald-900 mb-1">Energy — 22/25</div>
                      <div className="text-xs text-emerald-800">100% Solar powered</div>
                    </div>
                    <div>
                      <div className="font-bold text-emerald-900 mb-1">Water — 18/20</div>
                      <div className="text-xs text-emerald-800">Rainwater harvesting</div>
                    </div>
                    <div>
                      <div className="font-bold text-emerald-900 mb-1">Waste — 17/20</div>
                      <div className="text-xs text-emerald-800">Zero plastic policy</div>
                    </div>
                    <div>
                      <div className="font-bold text-emerald-900 mb-1">Community — 16/20</div>
                      <div className="text-xs text-emerald-800">100% Local staff</div>
                    </div>
                  </div>
                  <div className="mt-4 pt-3 border-t border-emerald-100/50 text-[10px] text-emerald-600 font-medium flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                    Verified by platform methodology on 10 Aug 2026.
                  </div>
                </section>

                {/* Host */}
                <section className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex gap-4 items-center bg-white p-5 rounded-xl border border-stone-200 shadow-sm">
                  <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop" className="w-16 h-16 rounded-full object-cover border-2 border-green-100" alt="Host" />
                  <div>
                    <h3 className="font-bold text-stone-900 text-lg">Hosted by Anima</h3>
                    <p className="text-xs text-stone-500 mb-1">Host since 2022 • Speaks Hindi, Sadri, English</p>
                    <div className="flex gap-2 text-xs font-bold text-green-700">
                      <span>✓ Identity Verified</span>
                      <span>✓ Property Verified</span>
                    </div>
                  </div>
                </section>
                
                {/* Amenities */}
                <section>
                  <h3 className="text-xl font-serif text-green-950 mb-4">Amenities</h3>
                  <div className="grid grid-cols-2 gap-y-3 text-sm text-stone-700">
                    {selectedStay.amenities?.map((amenity: string, i: number) => (
                      <div key={i} className="flex items-center gap-2"><span>✨</span> {amenity}</div>
                    ))}
                    {(!selectedStay.amenities || selectedStay.amenities.length === 0) && (
                      <div className="col-span-2 text-stone-500">No specific amenities listed.</div>
                    )}
                  </div>
                </section>

              </div>

              {/* Right Booking Panel */}
              <div className="w-full md:w-1/3 border-l border-stone-200 bg-white shadow-[-4px_0_15px_-3px_rgba(0,0,0,0.05)] z-20">
                <div className="sticky top-0 p-6">
                  
                  {bookingState === 'initial' || bookingState === 'checking' ? (
                    <>
                      <div className="flex justify-between items-start mb-6">
                        <div>
                          <div className="text-3xl font-bold text-stone-900">₹{selectedStay.price || 1800} <span className="text-base font-normal text-stone-500">/ night</span></div>
                        </div>
                      </div>

                      <div className="space-y-4 mb-6">
                        <div className="border border-stone-300 rounded-xl overflow-hidden flex flex-col">
                          <div className="flex divide-x divide-stone-300 border-b border-stone-300">
                            <div className="flex-1 p-3">
                              <label className="block text-[10px] font-bold uppercase text-stone-500 mb-1">Check-in</label>
                              <div className="font-bold text-stone-900">12 Sep 2026</div>
                            </div>
                            <div className="flex-1 p-3">
                              <label className="block text-[10px] font-bold uppercase text-stone-500 mb-1">Check-out</label>
                              <div className="font-bold text-stone-900">15 Sep 2026</div>
                            </div>
                          </div>
                          <div className="p-3 flex justify-between items-center bg-stone-50">
                            <div>
                              <label className="block text-[10px] font-bold uppercase text-stone-500 mb-1">Guests</label>
                              <div className="font-bold text-stone-900">{guests} Guests</div>
                            </div>
                            <div className="flex items-center gap-3">
                              <button onClick={() => setGuests(Math.max(1, guests - 1))} className="w-8 h-8 rounded-full border border-stone-300 bg-white flex items-center justify-center hover:bg-stone-100 text-stone-600 font-bold">−</button>
                              <button onClick={() => setGuests(Math.min(4, guests + 1))} className="w-8 h-8 rounded-full border border-stone-300 bg-white flex items-center justify-center hover:bg-stone-100 text-stone-600 font-bold">+</button>
                            </div>
                          </div>
                        </div>

                        {/* Room Selection */}
                        <div>
                          <h4 className="font-bold text-sm text-stone-900 mb-2">Choose Your Room</h4>
                          <div className="border-2 border-green-600 bg-green-50 p-3 rounded-xl relative">
                            <div className="absolute top-2 right-2 flex items-center gap-1 text-[10px] font-bold text-green-700 bg-white px-1.5 py-0.5 rounded border border-green-200">
                              <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> Available
                            </div>
                            <div className="font-bold text-stone-900 text-sm">Standard Rate</div>
                            <div className="text-xs text-stone-600 mb-2">Includes Basic Amenities</div>
                            <div className="font-bold text-stone-900">₹{selectedStay.price || 1800}/night</div>
                          </div>
                        </div>

                        {/* Price Breakdown */}
                        <div className="space-y-3 pt-4 text-sm">
                          <div className="flex justify-between items-center text-stone-600">
                            <span className="underline decoration-stone-300">₹{selectedStay.price || 1800} × 3 nights</span>
                            <span>₹{(selectedStay.price || 1800) * 3}</span>
                          </div>
                          <div className="flex justify-between items-center text-stone-600">
                            <span className="underline decoration-stone-300">Taxes</span>
                            <span>₹{Math.round(((selectedStay.price || 1800) * 3) * 0.12)}</span>
                          </div>
                          <div className="flex justify-between items-center text-stone-600">
                            <span className="underline decoration-stone-300">Service Fee</span>
                            <span>₹200</span>
                          </div>
                          <div className="border-t border-stone-200 pt-3 flex justify-between items-center font-bold text-stone-900 text-lg">
                            <span>Total</span>
                            <span>₹{((selectedStay.price || 1800) * 3) + Math.round(((selectedStay.price || 1800) * 3) * 0.12) + 200}</span>
                          </div>
                        </div>
                      </div>

                      <button 
                        onClick={handleBookClick}
                        disabled={bookingState === 'checking'}
                        className={`w-full py-4 rounded-xl font-bold text-lg shadow-sm transition-colors flex justify-center items-center gap-2 ${
                          bookingState === 'checking'
                            ? 'bg-green-800 text-white cursor-wait'
                            : 'bg-green-700 hover:bg-green-800 text-white'
                        }`}
                      >
                        {bookingState === 'checking' ? (
                          <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span> Processing...</>
                        ) : (
                          'Reserve Stay'
                        )}
                      </button>
                      <div className="text-center text-xs text-stone-500 mt-4 font-medium">
                        You won't be charged yet.
                        <br/>Free cancellation until 10 Sep.
                      </div>
                    </>
                  ) : bookingState === 'review' ? (
                    <div className="animate-in fade-in slide-in-from-right duration-300">
                      <h3 className="font-serif text-2xl text-green-950 mb-6">Review Your Stay</h3>
                      
                      <div className="bg-stone-50 border border-stone-200 rounded-xl p-4 space-y-4 mb-6 text-sm">
                        <div className="flex justify-between items-center">
                          <span className="text-stone-500 font-bold">Property</span>
                          <span className="font-bold text-stone-900 truncate max-w-[150px]">{selectedStay.name}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-stone-500 font-bold">Dates</span>
                          <span className="font-bold text-stone-900">12–15 Sep</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-stone-500 font-bold">Guests</span>
                          <span className="font-bold text-stone-900">{guests} Adults</span>
                        </div>
                        <div className="border-t border-stone-200 pt-4 flex justify-between items-center font-bold text-stone-900 text-lg">
                          <span>Total Pay</span>
                          <span>₹{((selectedStay.price || 1800) * 3) + Math.round(((selectedStay.price || 1800) * 3) * 0.12) + 200}</span>
                        </div>
                      </div>

                      <div className="bg-blue-50 border border-blue-200 p-3 rounded-lg mb-6 flex gap-2 text-xs text-blue-800">
                        <span className="text-lg">🔒</span>
                        <span>Payment is secure. Your information is encrypted and never shared.</span>
                      </div>

                      <button 
                        onClick={handleBookClick}
                        className="w-full py-4 bg-green-950 hover:bg-green-900 text-white rounded-xl font-bold text-lg shadow-sm transition-colors"
                      >
                        Continue to Payment
                      </button>
                      <button onClick={() => setBookingState('initial')} className="w-full py-3 mt-2 text-stone-500 font-bold hover:text-stone-800 text-sm transition-colors">
                        ← Back to details
                      </button>
                    </div>
                  ) : (
                    <div className="text-center animate-in fade-in zoom-in-95 duration-500 pt-8">
                      <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-4xl mx-auto mb-6 shadow-sm border-4 border-white">
                        ✓
                      </div>
                      <h3 className="font-serif text-3xl text-green-950 mb-2">🎉 Stay Confirmed</h3>
                      <p className="text-stone-600 font-medium mb-6">Your eco stay reservation is confirmed. We've sent details to your email.</p>
                      <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 mb-6 text-left">
                        <div className="text-xs text-stone-500 font-bold uppercase tracking-wider mb-1">Booking ID</div>
                        <div className="font-mono font-bold text-stone-900 mb-3">JHK-ECO-9912X</div>
                        <div className="text-xs text-stone-500 font-bold uppercase tracking-wider mb-1">Check-in</div>
                        <div className="font-bold text-stone-900">12 Sep 2026, 14:00 PM</div>
                      </div>
                      <div className="space-y-3">
                        <button onClick={() => { closeStayDetails(); onNavigate('/my-trips'); }} className="w-full py-3 bg-green-700 hover:bg-green-800 text-white rounded-xl font-bold shadow-sm transition-colors">
                          View My Trip
                        </button>
                        <button onClick={closeStayDetails} className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg w-full py-3 bg-white border border-stone-300 hover:bg-stone-50 text-stone-700 rounded-xl font-bold shadow-sm transition-colors">
                          Close
                        </button>
                      </div>
                    </div>
                  )}

                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}
