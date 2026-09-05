import { useState } from 'react';
import { staysData } from '../../data/staysData';

export interface EcoStaysPageProps {
  onNavigate: (href: string) => void
}

export function EcoStaysPage({ onNavigate }: EcoStaysPageProps) {
  const [mapMode, setMapMode] = useState<'list' | 'map'>('list')
  const [searchLocation, setSearchLocation] = useState('')
  const [sortBy, setSortBy] = useState('Recommended')

  const activeStays = staysData.filter(stay => stay.status === 'active');

  const filteredStays = activeStays.filter(stay => {
    if (searchLocation) {
      const loc = stay.city?.toLowerCase() || '';
      const name = stay.name?.toLowerCase() || '';
      const q = searchLocation.toLowerCase();
      if (!loc.includes(q) && !name.includes(q)) return false;
    }
    return true;
  }).sort((a, b) => {
    if (sortBy === 'Price: Low to High') return a.price_per_night - b.price_per_night;
    if (sortBy === 'Highest Rated') return b.rating - a.rating;
    return 0;
  });

  // Top Nav
  const TopNav = () => (
    <header className="bg-white border-b border-stone-200 sticky top-0 z-50 px-4 md:px-8 py-4 flex items-center justify-between shrink-0 shadow-sm">
      <div className="flex items-center gap-4 md:gap-8">
        <div className="flex items-center gap-2 text-green-950 text-lg md:text-xl font-serif cursor-pointer" onClick={() => onNavigate('/home')}>
          <span className="text-xl md:text-2xl">🌿</span>
          <span className="hidden md:inline">YATREN</span>
        </div>
        <nav className="hidden lg:flex gap-6 text-sm font-medium text-stone-600">
          <button onClick={() => onNavigate('/home')} className="hover:text-green-700">Home</button>
          <button onClick={() => onNavigate('/explore')} className="hover:text-green-700">Explore</button>
          <button className="text-green-700 font-bold">Stays</button>
        </nav>
      </div>
      <div className="flex items-center gap-4 md:gap-6">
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
              <input type="date" className="w-full bg-transparent focus:outline-none text-stone-900 font-bold placeholder-stone-400 mt-1 text-sm cursor-pointer" />
            </div>
            <div className="hidden md:block w-px h-12 bg-stone-200"></div>
            <div className="flex-1 w-full px-4 py-2 flex flex-col justify-center border-t md:border-t-0 border-stone-200">
              <label className="text-[10px] font-bold text-stone-800 uppercase tracking-wider">Check-out</label>
              <input type="date" className="w-full bg-transparent focus:outline-none text-stone-900 font-bold placeholder-stone-400 mt-1 text-sm cursor-pointer" />
            </div>
            <div className="hidden md:block w-px h-12 bg-stone-200"></div>
            <div className="flex-1 w-full px-4 py-2 flex flex-col justify-center border-t md:border-t-0 border-stone-200">
              <label className="text-[10px] font-bold text-stone-800 uppercase tracking-wider">Guests</label>
              <select className="w-full bg-transparent focus:outline-none text-stone-900 font-bold placeholder-stone-400 mt-1 text-sm cursor-pointer">
                <option>1 Guest</option>
                <option>2 Guests</option>
                <option>3 Guests</option>
                <option>4 Guests</option>
              </select>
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
            { icon: '🏨', label: 'Sustainable Hotel' },
            { icon: '🌟', label: 'Premium Resort' }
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
            <h2 className="text-3xl font-serif text-green-950">{filteredStays.length} Stays Found</h2>
            <p className="text-stone-500 font-medium mt-1">Jharkhand · All Stays</p>
          </div>
          
          <div className="flex items-center gap-3 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0 hide-scrollbar">
            {/* View Toggle */}
            <div className="bg-stone-200 p-1 rounded-lg flex shrink-0">
              <button onClick={() => setMapMode('list')} className={`px-4 py-1.5 rounded-md text-sm font-bold transition-colors ${mapMode === 'list' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600 hover:text-stone-900'}`}>List</button>
              <button onClick={() => setMapMode('map')} className={`px-4 py-1.5 rounded-md text-sm font-bold transition-colors flex items-center gap-1 ${mapMode === 'map' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600 hover:text-stone-900'}`}>Map 🗺️</button>
            </div>
            
            {/* Sort */}
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="bg-white border border-stone-300 text-stone-700 text-sm font-bold rounded-lg px-4 py-2 focus:ring-green-500 focus:border-green-500 shrink-0 outline-none cursor-pointer">
              <option>Recommended</option>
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
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">Category</h4>
                <div className="space-y-2">
                  {['Nature Lodge', 'Eco Stay', 'Resort', 'Budget Hotel', 'Homestay', 'Nature Camp', 'Mid-range Hotel', 'Premium Resort', 'Heritage Stay'].map(l => (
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
            
            {mapMode === 'list' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                
                {filteredStays.length === 0 ? (
                  <div className="col-span-full py-12 text-center text-stone-500">No stays found matching your criteria.</div>
                ) : (
                  filteredStays.map(stay => (
                    <div 
                      key={stay.id} 
                      className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm hover:border-green-500 transition-colors cursor-pointer group flex flex-col" 
                      onClick={() => onNavigate(`/stay-details?id=${stay.id}`)}
                    >
                      <div className="h-48 bg-stone-200 relative shrink-0">
                        <img 
                          src={stay.image_url || 'https://images.unsplash.com/photo-1542718610-a1d656d1884c?q=80&w=800&auto=format&fit=crop'} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                          alt={stay.name} 
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1542718610-a1d656d1884c?q=80&w=800&auto=format&fit=crop';
                          }}
                        />
                        <button className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-stone-400 hover:text-red-500 shadow-sm transition-colors text-lg" onClick={(e) => { e.stopPropagation(); }}>♡</button>
                        <div className="absolute top-3 left-3 bg-stone-900/80 backdrop-blur text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">
                          {stay.category}
                        </div>
                      </div>
                      <div className="p-5 flex flex-col justify-between flex-1">
                        <div>
                          <h3 className="font-bold text-stone-900 group-hover:text-green-700 transition-colors leading-tight line-clamp-1">{stay.name}</h3>
                          <p className="text-xs text-stone-600 my-3 line-clamp-2">{stay.description}</p>
                          <div className="flex gap-4 text-xs text-stone-500 mb-4">
                            <span className="flex items-center gap-1 font-medium text-stone-700">⭐ {stay.rating} <span className="font-normal text-stone-400">({stay.review_count})</span></span>
                            <span className="flex items-center gap-1 truncate" title={stay.city}>📍 {stay.city}</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between pt-3 border-t border-stone-100">
                          <div className="font-bold text-stone-900">₹{stay.price_per_night} <span className="text-xs font-normal text-stone-500">/ night</span></div>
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

                {/* Map Markers (Static for demo) */}
                {filteredStays.slice(0, 3).map((stay, idx) => {
                  const left = [40, 60, 50][idx] + '%';
                  const top = [35, 55, 45][idx] + '%';
                  return (
                    <button key={stay.id} onClick={() => onNavigate(`/stay-details?id=${stay.id}`)} style={{ left, top }} className="absolute -translate-x-1/2 -translate-y-full group cursor-pointer">
                      <div className="bg-green-700 text-white px-2 py-1.5 rounded-lg shadow-lg font-bold text-xs whitespace-nowrap flex items-center gap-1 group-hover:scale-110 transition-transform origin-bottom border-2 border-white">
                        <span>🌿</span> ₹{stay.price_per_night}
                      </div>
                      <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-white mx-auto relative -top-1"></div>
                    </button>
                  );
                })}
              </div>
            )}
            
          </div>
        </div>
      </div>
    </div>
  )
}
