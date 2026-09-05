import { useState, useEffect, useMemo, useCallback } from 'react'
import { localExperienceApi, type LocalExperienceSearchParams } from '../../services/api/localExperiences'
import type { LocalExperience } from '../../data/localExperiencesData'
import { LocalExperienceCard } from './LocalExperienceCard'

export interface LocalExperiencesPageProps {
  onNavigate: (href: string) => void
}

const CATEGORIES = [
  { icon: '🏺', label: 'Culture' },
  { icon: '🎨', label: 'Craft Workshops' },
  { icon: '🍲', label: 'Local Food' },
  { icon: '🌿', label: 'Nature' },
  { icon: '🐘', label: 'Wildlife' },
  { icon: '🥾', label: 'Adventure' },
  { icon: '🏘️', label: 'Village Life' },
  { icon: '📖', label: 'Stories' }
];

const SORT_OPTIONS = [
  'Recommended',
  'Highest Rated',
  'Lowest Price',
  'Highest Sustainability',
  'Shortest Duration',
  'Newest'
];

export function LocalExperiencesPage({ onNavigate }: LocalExperiencesPageProps) {
  const [mapMode, setMapMode] = useState<'list' | 'map'>('list')
  const [experiences, setExperiences] = useState<LocalExperience[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  
  // Search state
  const [searchInput, setSearchInput] = useState('')
  const [locationInput, setLocationInput] = useState('')
  
  // Debounced search state
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [debouncedLocation, setDebouncedLocation] = useState('')
  
  // Filter state
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [sortBy, setSortBy] = useState<string>('Recommended')
  
  // Pagination
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(false)
  
  const limit = 12;

  // Debounce effect
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchInput);
      setDebouncedLocation(locationInput);
      setPage(1); // Reset page on new search
    }, 400);
    return () => clearTimeout(handler);
  }, [searchInput, locationInput]);

  useEffect(() => {
    setPage(1); // Reset page on category or sort change
  }, [activeCategory, sortBy]);

  const loadExperiences = useCallback(async (isLoadMore: boolean = false) => {
    try {
      if (!isLoadMore) setLoading(true);
      setError(null);
      
      const params: LocalExperienceSearchParams = {
        page,
        limit,
        search: debouncedSearch || undefined,
        location: debouncedLocation || undefined,
        category: activeCategory || undefined,
        sort: sortBy
      };

      const res = await localExperienceApi.list(params);
      
      if (res.success) {
        if (isLoadMore) {
          setExperiences(prev => [...prev, ...res.data]);
        } else {
          setExperiences(res.data);
        }
        setHasMore(res.pagination.page < res.pagination.totalPages);
      } else {
        setError('Unable to load experiences right now.');
      }
    } catch (err) {
      setError('Unable to load experiences right now.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [page, limit, debouncedSearch, debouncedLocation, activeCategory, sortBy]);

  useEffect(() => {
    loadExperiences(page > 1);
  }, [loadExperiences, page]);

  const handleLoadMore = () => {
    if (!loading && hasMore) {
      setPage(p => p + 1);
    }
  };

  const clearFilters = () => {
    setSearchInput('');
    setLocationInput('');
    setActiveCategory(null);
    setSortBy('Recommended');
  };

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
          <button onClick={() => onNavigate('/eco-stays')} className="hover:text-green-700">Eco Stays</button>
        </nav>
      </div>
      <div className="flex items-center gap-4 md:gap-6">
        <button className="hidden md:block text-stone-500 hover:text-stone-800 font-medium text-sm">My Trips</button>
        <button className="hidden md:block text-stone-500 hover:text-stone-800 font-medium text-sm">Saved</button>
        <div className="w-8 h-8 md:w-10 md:h-10 bg-green-700 text-white rounded-full flex items-center justify-center font-bold shadow-sm cursor-pointer" onClick={() => onNavigate('/profile')}>B</div>
      </div>
    </header>
  )

  const Skeletons = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 animate-pulse">
      {[1,2,3,4,5,6].map(i => (
        <div key={i} className="bg-white rounded-[20px] overflow-hidden shadow-sm border border-stone-200 h-[400px]">
          <div className="h-48 bg-stone-200"></div>
          <div className="p-4 space-y-4">
            <div className="h-4 bg-stone-200 rounded w-1/4"></div>
            <div className="h-6 bg-stone-200 rounded w-3/4"></div>
            <div className="space-y-2">
              <div className="h-3 bg-stone-200 rounded w-full"></div>
              <div className="h-3 bg-stone-200 rounded w-5/6"></div>
            </div>
            <div className="pt-4 border-t border-stone-100 flex justify-between">
              <div className="h-5 bg-stone-200 rounded w-1/3"></div>
              <div className="h-5 bg-stone-200 rounded w-1/4"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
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
              <input 
                type="text" 
                placeholder="Crafts, food, village life, culture..." 
                className="w-full bg-transparent focus:outline-none text-stone-900 font-medium placeholder-stone-400"
                value={searchInput}
                onChange={e => setSearchInput(e.target.value)}
              />
            </div>
            <div className="hidden md:block w-px h-10 bg-stone-200"></div>
            <div className="flex-1 w-full flex items-center px-4 py-2 border-t md:border-t-0 border-stone-200">
              <span className="text-xl mr-3 text-stone-400">📍</span>
              <input 
                type="text" 
                placeholder="Where? (e.g. Ranchi)" 
                className="w-full bg-transparent focus:outline-none text-stone-900 font-medium placeholder-stone-400" 
                value={locationInput} 
                onChange={(e) => setLocationInput(e.target.value)} 
              />
              <button className="text-stone-400 hover:text-green-700" title="Use My Location">◎</button>
            </div>
            <button 
              className="w-full md:w-auto bg-green-700 hover:bg-green-800 text-white font-bold py-3 md:py-4 px-8 rounded-xl transition-colors shrink-0"
              onClick={() => { setDebouncedSearch(searchInput); setDebouncedLocation(locationInput); setPage(1); }}
            >
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Quick Categories */}
      <div className="bg-white border-b border-stone-200 overflow-x-auto hide-scrollbar sticky top-[72px] md:top-[73px] z-40 shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex gap-6 md:gap-10">
          {CATEGORIES.map(c => (
            <button 
              key={c.label} 
              onClick={() => setActiveCategory(activeCategory === c.label ? null : c.label)}
              className="flex flex-col items-center gap-2 group shrink-0 min-w-[64px]"
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl transition-colors border shadow-sm
                ${activeCategory === c.label 
                  ? 'bg-green-100 border-green-500 text-green-800' 
                  : 'bg-stone-50 border-stone-200 group-hover:bg-green-50 group-hover:border-green-300'
                }`}
              >
                {c.icon}
              </div>
              <span className={`text-xs font-bold whitespace-nowrap ${activeCategory === c.label ? 'text-green-800' : 'text-stone-600 group-hover:text-green-800'}`}>
                {c.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1 flex flex-col">
        
        {/* Results Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8 shrink-0">
          <div>
            <h2 className="text-3xl font-serif text-green-950">Local Experiences</h2>
            <p className="text-stone-500 font-medium mt-1">
              {activeCategory ? activeCategory : 'Across Jharkhand'}
            </p>
          </div>
          
          <div className="flex items-center gap-3 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0 hide-scrollbar">
            {/* View Toggle */}
            <div className="bg-stone-200 p-1 rounded-lg flex shrink-0">
              <button onClick={() => setMapMode('list')} className={`px-4 py-1.5 rounded-md text-sm font-bold transition-colors ${mapMode === 'list' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600 hover:text-stone-900'}`}>List</button>
              <button onClick={() => setMapMode('map')} className={`px-4 py-1.5 rounded-md text-sm font-bold transition-colors flex items-center gap-1 ${mapMode === 'map' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600 hover:text-stone-900'}`}>Map 🗺️</button>
            </div>
            
            {/* Sort */}
            <select 
              value={sortBy} 
              onChange={e => setSortBy(e.target.value)} 
              className="bg-white border border-stone-300 text-stone-700 text-sm font-bold rounded-lg px-4 py-2 focus:ring-green-500 focus:border-green-500 shrink-0 cursor-pointer outline-none"
            >
              {SORT_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
            </select>
          </div>
        </div>

        {/* Main Content Layout */}
        <div className="flex flex-col lg:flex-row gap-8 flex-1 w-full max-w-7xl mx-auto">
          
          {/* Results Area */}
          <div className="flex-1 w-full min-w-0">
            
            {error ? (
              <div className="bg-red-50 text-red-800 p-6 rounded-2xl border border-red-200 text-center">
                <p className="font-bold mb-4">{error}</p>
                <button onClick={() => loadExperiences()} className="bg-red-100 hover:bg-red-200 px-6 py-2 rounded-lg font-semibold transition-colors">Try Again</button>
              </div>
            ) : loading && page === 1 ? (
              <Skeletons />
            ) : experiences.length === 0 ? (
              <div className="bg-white border border-stone-200 p-12 rounded-3xl text-center shadow-sm w-full">
                <div className="text-4xl mb-4">🔍</div>
                <h3 className="text-xl font-bold text-stone-900 mb-2">No local experiences found</h3>
                <p className="text-stone-500 mb-6">Try another location, category, or search term.</p>
                <button onClick={clearFilters} className="bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold px-6 py-2 rounded-xl transition-colors">
                  Clear Filters
                </button>
              </div>
            ) : mapMode === 'list' ? (
              <>
                <div className="grid gap-6 w-full" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
                  {experiences.map(exp => (
                    <div key={exp.id} className="w-full flex">
                      <LocalExperienceCard 
                        experience={exp} 
                        onView={(e) => onNavigate(`/local-experiences/${e.slug}`)} 
                      />
                    </div>
                  ))}
                </div>
                
                {hasMore && (
                  <div className="mt-12 text-center">
                    <button 
                      onClick={handleLoadMore} 
                      disabled={loading}
                      className="bg-white border border-stone-300 hover:border-green-500 text-stone-800 font-bold px-8 py-3 rounded-xl shadow-sm transition-all hover:text-green-700 disabled:opacity-50"
                    >
                      {loading ? 'Loading...' : 'Load More Experiences'}
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="h-[400px] md:h-[600px] bg-stone-200 rounded-2xl relative overflow-hidden border border-stone-200 shadow-sm w-full">
                <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2000&auto=format&fit=crop" className="w-full h-full object-cover opacity-80 mix-blend-multiply" alt="Map View" />
                <div className="absolute inset-0 bg-stone-900/5"></div>
                
                {/* Map Controls */}
                <div className="absolute top-4 right-4 flex flex-col gap-2 z-20">
                  <button className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg w-10 h-10 bg-white rounded-lg shadow-md border border-stone-200 flex items-center justify-center text-stone-700 hover:text-green-700 transition-colors font-bold text-lg">+</button>
                  <button className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg w-10 h-10 bg-white rounded-lg shadow-md border border-stone-200 flex items-center justify-center text-stone-700 hover:text-green-700 transition-colors font-bold text-lg">−</button>
                </div>

                {/* Map Markers (Static for demo map view, mimicking existing implementation) */}
                {experiences.slice(0, 8).map((exp, idx) => {
                  if (!exp.latitude || !exp.longitude) return null;
                  // Random spread for static demo layout mapping
                  const left = 30 + (idx * 7) + '%';
                  const top = 30 + (idx * 5 % 20) + '%';
                  return (
                    <button key={exp.id} onClick={() => onNavigate(`/local-experiences/${exp.slug}`)} style={{ left, top }} className="absolute -translate-x-1/2 -translate-y-full group cursor-pointer z-10 hover:z-30">
                      <div className="bg-green-800 text-white px-3 py-2 rounded-xl shadow-xl font-bold text-xs whitespace-nowrap flex flex-col gap-0.5 group-hover:scale-110 transition-transform origin-bottom border-[3px] border-white">
                        <span className="truncate max-w-[120px] block">{exp.name}</span>
                        <span className="text-[10px] text-green-200 font-normal">₹{exp.price} • ⭐ {exp.review_count > 0 ? exp.rating.toFixed(1) : 'New'}</span>
                      </div>
                      <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[10px] border-t-white mx-auto relative -top-0.5 filter drop-shadow-md"></div>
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
