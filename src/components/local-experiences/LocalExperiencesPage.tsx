import { useState, useEffect } from 'react'
import { api } from '../../lib/api'

export interface LocalExperiencesPageProps {
  onNavigate: (href: string) => void
}

export function LocalExperiencesPage({ onNavigate }: LocalExperiencesPageProps) {
  const [mapMode, setMapMode] = useState<'list' | 'map'>('list')
  const [searchLocation, setSearchLocation] = useState('')
  const [locationMode, setLocationMode] = useState<'manual' | 'map'>('manual')
  const [experiences, setExperiences] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchExperiences = async () => {
      try {
        setLoading(true);
        const data = await api.get('/experiences');
        setExperiences(data);
      } catch (err) {
        console.error('Failed to load experiences:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchExperiences();
  }, []);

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
          <button className="text-green-700 font-bold">Experiences</button>
          <button onClick={() => onNavigate('/admin-eco-stays')} className="hover:text-green-700">Eco Stays</button>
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
        <img src="https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?q=80&w=2000&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60" alt="Tribal Craft Worker" />
        <div className="absolute inset-0 bg-gradient-to-t from-green-950 via-green-950/60 to-transparent"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
          <h1 className="text-4xl md:text-6xl font-serif text-white mb-6">Experience Jharkhand Like a Local</h1>
          <p className="text-lg md:text-xl text-stone-300 font-medium max-w-3xl mx-auto mb-10">Meet local people, learn traditional skills, taste regional food, explore nature, and experience Jharkhand beyond the usual tourist route.</p>
          
          <div className="max-w-3xl mx-auto bg-white rounded-2xl p-2 md:p-3 flex flex-col md:flex-row shadow-2xl items-center gap-2">
            <div className="flex-1 w-full flex items-center px-4 py-2">
              <span className="text-2xl mr-3">🔍</span>
              <input type="text" placeholder="Crafts, food, village life, culture..." className="w-full bg-transparent focus:outline-none text-stone-900 font-medium placeholder-stone-400" />
            </div>
            <div className="hidden md:block w-px h-10 bg-stone-200"></div>
            <div className="flex-1 w-full flex items-center px-4 py-2 border-t md:border-t-0 border-stone-200">
              <span className="text-xl mr-3 text-stone-400">📍</span>
              <input type="text" placeholder="Where? (e.g. Ranchi)" className="w-full bg-transparent focus:outline-none text-stone-900 font-medium placeholder-stone-400" value={searchLocation} onChange={(e) => setSearchLocation(e.target.value)} />
              <button className="text-stone-400 hover:text-green-700" title="Use My Location">◎</button>
            </div>
            <button className="w-full md:w-auto bg-green-700 hover:bg-green-800 text-white font-bold py-3 md:py-4 px-8 rounded-xl transition-colors shrink-0">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Quick Categories */}
      <div className="bg-white border-b border-stone-200 overflow-x-auto hide-scrollbar sticky top-[72px] md:top-[73px] z-40 shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex gap-6 md:gap-10">
          {[
            { icon: '🏺', label: 'Culture' },
            { icon: '🎨', label: 'Craft Workshops' },
            { icon: '🍲', label: 'Local Food' },
            { icon: '🌿', label: 'Nature' },
            { icon: '🐘', label: 'Wildlife' },
            { icon: '🥾', label: 'Adventure' },
            { icon: '🏘️', label: 'Village Life' },
            { icon: '📖', label: 'Stories' }
          ].map(c => (
            <button key={c.label} className="flex flex-col items-center gap-2 group shrink-0 min-w-[64px]">
              <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center text-2xl group-hover:bg-green-100 group-hover:text-green-800 transition-colors border border-stone-200 group-hover:border-green-300">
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
            <h2 className="text-3xl font-serif text-green-950">{experiences.length} Experiences</h2>
            <p className="text-stone-500 font-medium mt-1">Across Jharkhand</p>
          </div>
          
          <div className="flex items-center gap-3 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0 hide-scrollbar">
            {/* View Toggle */}
            <div className="bg-stone-200 p-1 rounded-lg flex shrink-0">
              <button onClick={() => setMapMode('list')} className={`px-4 py-1.5 rounded-md text-sm font-bold transition-colors ${mapMode === 'list' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600 hover:text-stone-900'}`}>List</button>
              <button onClick={() => setMapMode('map')} className={`px-4 py-1.5 rounded-md text-sm font-bold transition-colors flex items-center gap-1 ${mapMode === 'map' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600 hover:text-stone-900'}`}>Map 🗺️</button>
            </div>
            
            {/* Sort */}
            <select className="bg-white border border-stone-300 text-stone-700 text-sm font-bold rounded-lg px-4 py-2 focus:ring-green-500 focus:border-green-500 shrink-0">
              <option>Recommended</option>
              <option>Highest Rated</option>
              <option>Nearest</option>
              <option>Price: Low to High</option>
              <option>Most Popular</option>
            </select>
          </div>
        </div>

        {/* Main Content Layout */}
        <div className="flex flex-col lg:flex-row gap-8 flex-1">
          
          {/* Filters Sidebar */}
          <aside className="w-full lg:w-64 shrink-0 hidden lg:block">
            <div className="sticky top-[180px] space-y-8 bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-stone-900">Filters</h3>
                <button className="text-xs text-green-700 font-bold hover:underline">Clear all</button>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">Location</h4>
                <div className="space-y-2">
                  {['Nearby', 'Ranchi', 'Khunti', 'Latehar', 'Dumka', 'East Singhbhum'].map(l => (
                    <label key={l} className="flex items-center gap-3 text-sm text-stone-700 cursor-pointer group">
                      <input type="checkbox" className="rounded border-stone-300 text-green-600 focus:ring-green-500" />
                      <span className="group-hover:text-green-700">{l}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-stone-100">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">🌿 Responsible</h4>
                <div className="space-y-2">
                  {['Community Verified', 'Eco-Friendly', 'Local Host', 'Conservation Related'].map(l => (
                    <label key={l} className="flex items-center gap-3 text-sm text-stone-700 cursor-pointer group">
                      <input type="checkbox" className="rounded border-stone-300 text-green-600 focus:ring-green-500" />
                      <span className="group-hover:text-green-700">{l}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-stone-100">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">Price</h4>
                <div className="space-y-2">
                  {['Under ₹500', '₹500–₹1,000', '₹1,000–₹2,500', '₹2,500+'].map(l => (
                    <label key={l} className="flex items-center gap-3 text-sm text-stone-700 cursor-pointer group">
                      <input type="checkbox" className="rounded border-stone-300 text-green-600 focus:ring-green-500" />
                      <span className="group-hover:text-green-700">{l}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-stone-100">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">Duration</h4>
                <div className="space-y-2">
                  {['Under 1 Hour', '1–2 Hours', '2–4 Hours', 'Half Day', 'Full Day'].map(l => (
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
            <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl mb-6 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
              <div className="flex gap-3 items-start">
                <span className="text-2xl mt-1 md:mt-0">🤖</span>
                <div>
                  <h3 className="font-bold text-blue-900 text-sm flex items-center gap-2">
                    Recommended For You
                    <span className="bg-blue-200 text-blue-800 text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded font-bold">AI Trip Fit</span>
                  </h3>
                  <p className="text-sm text-blue-800 mt-1">Based on your saved trip to Netarhat, these experiences are on your route and match your interest in <strong>Local Food & Culture</strong>.</p>
                </div>
              </div>
              <button className="text-sm font-bold text-blue-700 hover:text-blue-900 whitespace-nowrap bg-white px-4 py-2 rounded-lg border border-blue-200 shadow-sm">View Matches</button>
            </div>

            {mapMode === 'list' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {loading ? (
                  <div className="col-span-full py-12 text-center text-stone-500">Loading experiences...</div>
                ) : experiences.length === 0 ? (
                  <div className="col-span-full py-12 text-center text-stone-500">No experiences found.</div>
                ) : (
                  experiences.map(exp => (
                    <div key={exp.id} className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm hover:border-green-500 transition-colors cursor-pointer group flex flex-col md:flex-row md:col-span-full xl:col-span-1" onClick={() => onNavigate(`/experience-details/${exp.id}`)}>
                      <div className="md:w-2/5 h-64 md:h-auto xl:w-full xl:h-48 bg-stone-200 relative shrink-0">
                        {exp.media && exp.media.length > 0 ? (
                          <img src={exp.media[0].url || exp.media[0]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={exp.title} />
                        ) : (
                          <img src="https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={exp.title} />
                        )}
                        <button className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-stone-400 hover:text-red-500 shadow-sm transition-colors text-xl">♡</button>
                        <div className="absolute top-4 left-4 bg-green-900/90 backdrop-blur text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded shadow-sm border border-white/20">⭐ Featured Experience</div>
                      </div>
                      <div className="p-6 flex flex-col justify-between flex-1">
                        <div>
                          <div className="flex gap-2 mb-3 text-[10px] font-bold uppercase tracking-wider">
                            <span className="text-amber-800 bg-amber-50 border border-amber-200 px-2 py-1 rounded">🎨 {exp.category || 'Culture'}</span>
                            <span className="text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-1 rounded flex items-center gap-1">🌿 Community Verified</span>
                          </div>
                          <h3 className="text-2xl font-bold text-stone-900 mb-2 group-hover:text-green-700 transition-colors">{exp.title}</h3>
                          <p className="text-sm text-stone-600 mb-4 line-clamp-2">{exp.description}</p>
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-stone-500 mb-4">
                            <span className="flex items-center gap-1 font-medium text-stone-700">⭐ {exp.rating || 4.9}</span>
                            <span className="flex items-center gap-1">📍 {exp.destination?.name || 'Jharkhand'}</span>
                            <span className="flex items-center gap-1">⏱️ {exp.durationMinutes ? `${Math.floor(exp.durationMinutes / 60)} Hours` : '2 Hours'}</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between pt-4 border-t border-stone-100">
                          <div>
                            <div className="text-xs text-stone-500 font-bold uppercase tracking-wider mb-0.5">From</div>
                            <div className="text-lg font-bold text-stone-900">₹{exp.price || 800} <span className="text-sm font-normal text-stone-500">/ person</span></div>
                          </div>
                          <div className="flex items-center gap-3">
                            <button className="bg-stone-900 text-white px-5 py-2 rounded-lg font-bold shadow-sm hover:bg-green-700 transition-colors text-sm">View</button>
                          </div>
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
                  <button className="w-10 h-10 bg-white rounded-lg shadow-md border border-stone-200 flex items-center justify-center text-stone-700 hover:text-green-700 transition-colors font-bold text-lg">+</button>
                  <button className="w-10 h-10 bg-white rounded-lg shadow-md border border-stone-200 flex items-center justify-center text-stone-700 hover:text-green-700 transition-colors font-bold text-lg">−</button>
                  <button className="w-10 h-10 bg-white rounded-lg shadow-md border border-stone-200 flex items-center justify-center text-stone-700 hover:text-green-700 transition-colors mt-2 text-xl" title="My Location">◎</button>
                </div>

                {/* Map Filters Overlay */}
                <div className="absolute top-4 left-4 right-20 flex gap-2 overflow-x-auto hide-scrollbar pb-2">
                  {['All', '🏺 Culture', '🍲 Food', '🌿 Nature', '🎨 Craft'].map(f => (
                    <button key={f} className={`bg-white/90 backdrop-blur px-4 py-2 rounded-full shadow-sm text-xs font-bold text-stone-700 whitespace-nowrap hover:bg-white border ${f === 'All' ? 'border-green-600 text-green-700' : 'border-stone-200'}`}>
                      {f}
                    </button>
                  ))}
                </div>

                {/* Map Markers */}
                <button className="absolute top-[35%] left-[40%] -translate-x-1/2 -translate-y-full group cursor-pointer">
                  <div className="bg-amber-600 text-white px-2 py-1.5 rounded-lg shadow-lg font-bold text-xs whitespace-nowrap flex items-center gap-1 group-hover:scale-110 transition-transform origin-bottom border-2 border-white">
                    <span>🎨</span> ₹800
                  </div>
                  <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-white mx-auto relative -top-1"></div>
                  
                  {/* Hover Popup Mockup */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-white rounded-xl shadow-xl border border-stone-200 overflow-hidden opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50">
                    <img src="https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?q=80&w=200&auto=format&fit=crop" className="w-full h-24 object-cover" alt="Craft" />
                    <div className="p-3 text-left">
                      <div className="font-bold text-stone-900 text-sm mb-1 leading-tight">Dokra Craft Workshop</div>
                      <div className="text-xs text-stone-500 mb-1">⭐ 4.9 • Khunti</div>
                      <div className="font-bold text-green-700 text-sm">₹800</div>
                    </div>
                  </div>
                </button>

                <button className="absolute top-[60%] left-[55%] -translate-x-1/2 -translate-y-full group cursor-pointer">
                  <div className="bg-orange-600 text-white px-2 py-1.5 rounded-lg shadow-lg font-bold text-xs whitespace-nowrap flex items-center gap-1 group-hover:scale-110 transition-transform origin-bottom border-2 border-white">
                    <span>🍲</span> ₹650
                  </div>
                  <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-white mx-auto relative -top-1"></div>
                </button>
                
                {/* Cluster */}
                <button className="absolute top-[45%] left-[70%] w-12 h-12 bg-green-700 text-white rounded-full shadow-xl border-2 border-white flex flex-col items-center justify-center font-bold hover:scale-110 transition-transform">
                  <span className="text-sm leading-tight">18</span>
                </button>
              </div>
            )}
            
            {/* Pagination */}
            {mapMode === 'list' && (
              <div className="mt-12 flex justify-center gap-2">
                <button className="w-10 h-10 rounded-lg border border-stone-300 flex items-center justify-center text-stone-400 cursor-not-allowed">←</button>
                <button className="w-10 h-10 rounded-lg bg-green-700 text-white font-bold flex items-center justify-center">1</button>
                <button className="w-10 h-10 rounded-lg border border-stone-300 hover:bg-stone-100 font-bold text-stone-700 flex items-center justify-center transition-colors">2</button>
                <button className="w-10 h-10 rounded-lg border border-stone-300 hover:bg-stone-100 font-bold text-stone-700 flex items-center justify-center transition-colors">3</button>
                <button className="w-10 h-10 rounded-lg border border-stone-300 hover:bg-stone-100 text-stone-700 flex items-center justify-center transition-colors">→</button>
              </div>
            )}
            
          </div>
        </div>
      </div>

    </div>
  )
}
