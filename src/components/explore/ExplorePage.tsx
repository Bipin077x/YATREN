import { useState, useEffect } from 'react';
import { Reveal } from '../ui/Reveal';
import { getDestinationImage, getFallbackGradient } from '../../utils/imageHandler';
import { destinationService } from '../../services/destinationService';
import type { Destination } from '../../data/destinations';

export interface ExplorePageProps {
  onNavigate: (href: string) => void
}

type PanelView = 'search' | 'filters' | 'results' | 'details' | 'directions'
type LocationMode = 'manual' | 'map'
type SelectedFeature = Destination | { 
  id: string, 
  name: string, 
  category: string, 
  latitude?: string, 
  longitude?: string, 
  rating?: number, 
  eco?: string, 
  verified: boolean, 
  admin_image_url?: string, 
  image_url?: string,
  description?: string,
  facilities?: string[]
} | null

export function ExplorePage({ onNavigate }: ExplorePageProps) {
  const [panelView, setPanelView] = useState<PanelView>('search')
  const [searchQuery, setSearchQuery] = useState('')
  const [filterDistrict, setFilterDistrict] = useState<string>('All Districts')
  const [filterCategory, setFilterCategory] = useState<string>('All Categories')
  
  // Feature states
  const [selectedFeature, setSelectedFeature] = useState<SelectedFeature>(null)
  const [locationMode, setLocationMode] = useState<LocationMode>('manual')
  const [showRightPanel, setShowRightPanel] = useState(false)
  const [isMobilePanelOpen, setIsMobilePanelOpen] = useState(true)

  const handleSelectFeature = (f: NonNullable<SelectedFeature>) => {
    setSelectedFeature(f)
    setShowRightPanel(true)
    setPanelView('details')
    setIsMobilePanelOpen(true)
  }

  // Trip states
  const [showTripModal, setShowTripModal] = useState(false);
  const [userTrips, setUserTrips] = useState<any[]>([]);
  const [addingToTrip, setAddingToTrip] = useState<string | null>(null);

  const handleOpenTripModal = async () => {
    try {
      const { supabase } = await import('../../lib/supabase');
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return alert("Please log in to add to a trip.");

      const { data, error } = await supabase
        .from('trips')
        .select('*')
        .eq('user_id', session.user.id)
        .order('start_date', { ascending: true });

      if (error) throw error;
      setUserTrips(data || []);
      setShowTripModal(true);
    } catch (err: any) {
      console.error(err);
      alert("Failed to fetch trips.");
    }
  };

  const handleAddToTrip = async (tripId: string) => {
    if (!selectedFeature) return;
    setAddingToTrip(tripId);
    try {
      const { supabase } = await import('../../lib/supabase');
      // check if already added
      const { data: existing } = await supabase
        .from('trip_destinations')
        .select('*')
        .eq('trip_id', tripId)
        .eq('destination_id', selectedFeature.id)
        .single();
      
      if (existing) {
        alert("Destination is already in this trip.");
        return;
      }

      // get current count for order_index
      const { count } = await supabase
        .from('trip_destinations')
        .select('*', { count: 'exact', head: true })
        .eq('trip_id', tripId);

      const { error } = await supabase
        .from('trip_destinations')
        .insert({
          trip_id: tripId,
          destination_id: selectedFeature.id,
          order_index: count || 0
        });

      if (error) throw error;
      alert("Successfully added to trip!");
      setShowTripModal(false);
    } catch (err: any) {
      console.error(err);
      alert("Failed to add to trip: " + err.message);
    } finally {
      setAddingToTrip(null);
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setFilterDistrict('All Districts');
    setFilterCategory('All Categories');
    setPanelView('results');
  }

  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loadingDestinations, setLoadingDestinations] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [savingFavoriteId, setSavingFavoriteId] = useState<string | null>(null);

  useEffect(() => {
    async function fetchFavorites() {
      const { supabase } = await import('../../lib/supabase');
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;
      
      const { data } = await supabase
        .from('favorites')
        .select('destination_id, target_id')
        .eq('user_id', session.user.id)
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
  }, []);

  useEffect(() => {
    function loadDestinations() {
      setLoadingDestinations(true);
      try {
        let results = destinationService.getAllPublished();
        
        if (filterDistrict && filterDistrict !== 'All Districts') {
          results = results.filter(d => d.district === filterDistrict);
        }
        
        if (filterCategory && filterCategory !== 'All Categories') {
          results = results.filter(d => d.category === filterCategory);
        }
        
        if (searchQuery) {
          const q = searchQuery.toLowerCase();
          results = results.filter(d => 
            d.name.toLowerCase().includes(q) || 
            d.district.toLowerCase().includes(q) || 
            d.category.toLowerCase().includes(q)
          );
        }
        
        setDestinations(results);
      } catch (error: any) {
        setFetchError("Failed to load local destinations.");
      } finally {
        setLoadingDestinations(false);
      }
    }
    
    const timeoutId = setTimeout(() => {
      loadDestinations();
    }, 150);
    return () => clearTimeout(timeoutId);
  }, [searchQuery, filterDistrict, filterCategory]);

  const uniqueDistricts = ['All Districts', ...destinationService.getUniqueDistricts()];
  const uniqueCategories = ['All Categories', ...destinationService.getUniqueCategories()];

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('q');
    if (q) {
      setSearchQuery(q);
      setPanelView('results');
    }
  }, []);

  const toggleFavorite = async (e: React.MouseEvent, destId: string) => {
    e.stopPropagation();
    if (savingFavoriteId === destId) return;
    
    const { supabase } = await import('../../lib/supabase');
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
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
          .eq('user_id', session.user.id)
          .in('target_type', ['DESTINATION', 'Destination'])
          .eq('destination_id', destId);
        
        if (error) throw error;
        setFavorites(prev => {
          const next = new Set(prev);
          next.delete(destId);
          return next;
        });
      } else {
        const { error } = await supabase
          .from('favorites')
          .insert({
            user_id: session.user.id,
            target_type: 'DESTINATION',
            destination_id: destId
          });
          
        if (error) throw error;
        setFavorites(prev => {
          const next = new Set(prev);
          next.add(destId);
          return next;
        });
      }
    } catch (err) {
      console.error("Favorite toggle failed", err);
      alert("Unable to update favorites. Please try again.");
    } finally {
      setSavingFavoriteId(null);
    }
  };

  const renderDestinations = () => {
    if (loadingDestinations) {
      return (
        <div className="p-8 text-center flex flex-col items-center justify-center space-y-4">
          <div className="w-8 h-8 border-4 border-green-200 border-t-green-600 rounded-full animate-spin"></div>
          <p className="text-stone-500 font-medium">Fetching destinations from Supabase...</p>
        </div>
      );
    }
    
    if (fetchError) {
      return (
        <div className="p-8 m-4 bg-red-50 border border-red-200 rounded-xl text-center">
          <div className="text-red-500 text-3xl mb-2">⚠️</div>
          <h3 className="text-red-800 font-bold mb-1">Failed to Load Data</h3>
          <p className="text-red-600 text-sm mb-4">{fetchError}</p>
          <button onClick={handleResetFilters} className="px-4 py-2 bg-red-100 text-red-700 font-medium rounded-lg hover:bg-red-200">Try Again</button>
        </div>
      );
    }

    if (destinations.length === 0) {
      return (
        <div className="p-8 m-4 bg-stone-50 border border-stone-200 rounded-xl text-center">
          <div className="text-stone-400 text-3xl mb-2">🔍</div>
          <h3 className="text-stone-800 font-bold mb-1">No Results Found</h3>
          <p className="text-stone-500 text-sm">We couldn't find any destinations matching your criteria. Try adjusting your filters or search terms.</p>
          <button onClick={handleResetFilters} className="mt-4 px-4 py-2 bg-stone-200 text-stone-700 font-medium rounded-lg hover:bg-stone-300">Clear Filters</button>
        </div>
      );
    }

    return (
      <div className="p-4 space-y-4">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-sm font-bold text-stone-900">{destinations.length} Places Found</h3>
        </div>
        
        {destinations.map(dest => {
          const isFav = favorites.has(dest.id);
          const category = dest.category || 'Destination';
          
          return (
            <div key={dest.id} className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-white rounded-xl border border-stone-200 overflow-hidden shadow-sm hover:border-green-500 cursor-pointer group" 
                 onClick={() => handleSelectFeature({
                   id: dest.id, 
                   name: dest.name, 
                   category: category, 
                   latitude: dest.latitude ? `${dest.latitude}° N` : 'Unknown Lat', 
                   longitude: dest.longitude ? `${dest.longitude}° E` : 'Unknown Lng', 
                   rating: 4.5, 
                   verified: true,
                   description: dest.description,
                   facilities: [],
                   image_url: dest.image_url,
                   admin_image_url: dest.admin_image_url
                 })}>
              <div className="flex h-28">
                <div className="w-1/3 bg-stone-200 relative">
                  <img 
                    src={getDestinationImage(dest)} 
                    className="w-full h-full object-cover bg-stone-100" 
                    alt={dest.name} 
                    onError={(e) => { 
                      e.currentTarget.style.display = 'none';
                      if (e.currentTarget.nextElementSibling) {
                        (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'flex';
                      }
                    }}
                  />
                  <div className={`hidden w-full h-full flex-col items-center justify-center bg-gradient-to-br ${getFallbackGradient(dest)} text-white p-2 text-center`}>
                    <span className="text-xl mb-1">📍</span>
                    <span className="text-[10px] font-bold leading-tight">{dest.name}</span>
                  </div>
                  <div className="absolute top-2 left-2 bg-stone-900/80 backdrop-blur text-white text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded truncate max-w-[80%]">{dest.category}</div>
                </div>
                <div className="w-2/3 p-3 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-stone-900 text-sm group-hover:text-green-700 line-clamp-1">{dest.name}</h4>
                      <button onClick={(e) => toggleFavorite(e, dest.id)} disabled={savingFavoriteId === dest.id} className={`transition-colors ${savingFavoriteId === dest.id ? 'opacity-50' : ''} ${isFav ? 'text-red-500' : 'text-stone-400 hover:text-red-500'}`}>
                        {savingFavoriteId === dest.id ? (
                          <div className="w-4 h-4 border-2 border-red-500 border-t-transparent rounded-full animate-spin"></div>
                        ) : isFav ? '♥' : '♡'}
                      </button>
                    </div>
                    <p className="text-xs text-stone-500 mt-0.5">{dest.district || 'Jharkhand'} • Jharkhand</p>
                  </div>
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] text-green-700 bg-green-50 px-1.5 py-0.5 rounded border border-green-200">✓ Verified</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <>
    <div className="h-[calc(100vh-72px)] flex flex-col font-sans bg-stone-100 overflow-hidden text-stone-800">
      {/* Main Layout Container */}
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
        
        {/* LEFT PANEL (Search & Results) */}
        <aside className={`absolute lg:relative z-40 w-full lg:w-[400px] h-[50vh] lg:h-full bg-white border-t lg:border-t-0 lg:border-r border-stone-200 flex flex-col transition-transform duration-300 ${isMobilePanelOpen ? 'bottom-0 translate-y-0' : '-bottom-[40vh] translate-y-0'} lg:translate-y-0`}>
          
          {/* Mobile Handle */}
          <div className="w-full flex justify-center py-2 lg:hidden cursor-pointer bg-white" onClick={() => setIsMobilePanelOpen(!isMobilePanelOpen)}>
            <div className="w-12 h-1.5 bg-stone-300 rounded-full"></div>
          </div>

          {/* Search Header */}
          <div className="p-4 border-b border-stone-200 shrink-0 bg-white">
            <div className="flex justify-between items-center mb-1">
              <h1 className="text-xl font-serif text-green-950 hidden lg:block">Explore Jharkhand</h1>
              {(searchQuery || filterDistrict !== 'All Districts' || filterCategory !== 'All Categories') && (
                <button onClick={handleResetFilters} className="text-xs text-red-600 font-medium hover:underline">Reset</button>
              )}
            </div>
            <p className="text-xs text-stone-500 mb-4 hidden lg:block">Discover waterfalls, heritage, and hidden places.</p>
            
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400">🔍</span>
              <input 
                type="text" 
                placeholder="Search destination, village, waterfall..." 
                className="w-full pl-9 pr-10 py-2.5 bg-stone-100 border-transparent rounded-lg focus:bg-white focus:ring-2 focus:ring-green-600 focus:border-green-600 text-sm transition-all"
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setPanelView('results') }}
                onClick={() => setPanelView(searchQuery || filterDistrict !== 'All Districts' ? 'results' : 'search')}
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600">✕</button>
              )}
            </div>
            
            <div className="flex gap-2 mt-3 overflow-x-auto hide-scrollbar pb-1">
              <button onClick={() => setPanelView('filters')} className={`px-3 py-1.5 border rounded-lg text-xs font-medium whitespace-nowrap flex items-center gap-1 transition-colors ${panelView === 'filters' ? 'bg-green-100 text-green-800 border-green-200' : 'bg-stone-100 border-stone-200 text-stone-700 hover:bg-stone-200'}`}>
                <span>⚙️ Filters</span>
              </button>
              <select value={filterDistrict} onChange={(e) => { setFilterDistrict(e.target.value); setPanelView('results') }} className={`px-3 py-1.5 rounded-lg text-xs font-medium border focus:outline-none transition-colors cursor-pointer ${filterDistrict !== 'All Districts' ? 'bg-green-100 text-green-800 border-green-200' : 'bg-stone-100 text-stone-700 border-stone-200 hover:bg-stone-200'}`}>
                {uniqueDistricts.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
              <select value={filterCategory} onChange={(e) => { setFilterCategory(e.target.value); setPanelView('results') }} className={`px-3 py-1.5 rounded-lg text-xs font-medium border focus:outline-none transition-colors cursor-pointer ${filterCategory !== 'All Categories' ? 'bg-green-100 text-green-800 border-green-200' : 'bg-stone-100 text-stone-700 border-stone-200 hover:bg-stone-200'}`}>
                {uniqueCategories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          {/* Panel Content Area */}
          <div className="flex-1 overflow-y-auto bg-stone-50">
            {panelView === 'search' && !searchQuery && filterDistrict === 'All Districts' && filterCategory === 'All Categories' && (
              <div className="p-4 space-y-6">
                <div>
                  <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-3">📍 Choose Location</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <button onClick={() => setLocationMode('manual')} className={`p-3 rounded-lg border text-sm font-medium flex flex-col items-center gap-2 transition-colors ${locationMode === 'manual' ? 'bg-green-50 border-green-600 text-green-800' : 'bg-white border-stone-200 text-stone-700 hover:border-green-600/50'}`}>
                      <span className="text-xl">⌨️</span> Enter Location
                    </button>
                    <button onClick={() => { setLocationMode('map'); setIsMobilePanelOpen(false) }} className={`p-3 rounded-lg border text-sm font-medium flex flex-col items-center gap-2 transition-colors ${locationMode === 'map' ? 'bg-green-50 border-green-600 text-green-800' : 'bg-white border-stone-200 text-stone-700 hover:border-green-600/50'}`}>
                      <span className="text-xl">🎯</span> Select on Map
                    </button>
                  </div>
                </div>

                {locationMode === 'manual' && (
                  <div>
                    <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-3">Suggested Destinations</h3>
                    <div className="space-y-1">
                      {destinationService.getAllPublished().slice(0, 5).map(dest => (
                        <button key={dest.name} onClick={() => { setSearchQuery(dest.name); setPanelView('results') }} className="w-full text-left px-3 py-2.5 hover:bg-stone-100 rounded-lg text-sm text-stone-700 flex items-center gap-3">
                          <span className="text-stone-400">📍</span> {dest.name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                
                {locationMode === 'map' && (
                  <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg text-center">
                    <div className="text-2xl mb-2">🎯</div>
                    <h4 className="font-bold text-blue-900 text-sm mb-1">Point anywhere on the map</h4>
                    <p className="text-xs text-blue-700">Tap/click a location on the interactive map to select it.</p>
                  </div>
                )}
              </div>
            )}

            {(panelView === 'results' || searchQuery || filterDistrict !== 'All Districts' || filterCategory !== 'All Categories') && renderDestinations()}
            
            {panelView === 'filters' && (
              <div className="p-4 space-y-6">
                <div className="flex justify-between items-center pb-2 border-b border-stone-200">
                  <h2 className="font-bold text-stone-900">Filters</h2>
                  <button className="text-sm text-green-700 font-medium hover:underline" onClick={() => setPanelView('results')}>Done</button>
                </div>
                
                <div className="flex gap-2 mb-4">
                  <button onClick={handleResetFilters} className="w-full py-2 bg-stone-200 text-stone-700 text-sm font-bold rounded-lg hover:bg-stone-300 transition-colors">
                    Reset All Filters
                  </button>
                </div>

                <div>
                  <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-3">District</h3>
                  <select 
                    value={filterDistrict} 
                    onChange={(e) => { setFilterDistrict(e.target.value); setPanelView('results') }} 
                    className="w-full p-2 border border-stone-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="All Districts">All Districts</option>
                    {destinationService.getUniqueDistricts().map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>

                <div>
                  <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-3">Category</h3>
                  <select 
                    value={filterCategory} 
                    onChange={(e) => { setFilterCategory(e.target.value); setPanelView('results') }} 
                    className="w-full p-2 border border-stone-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="All Categories">All Categories</option>
                    {destinationService.getUniqueCategories().map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                
                <div>
                  <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-3">Distance</h3>
                  <div className="space-y-2">
                    {['Within 5 km', 'Within 10 km', 'Within 25 km', 'Any Distance'].map(dist => (
                      <label key={dist} className="flex items-center gap-3 text-sm text-stone-700 cursor-pointer">
                        <input type="radio" name="distance" defaultChecked={dist === 'Any Distance'} className="text-green-600 focus:ring-green-500" />
                        {dist}
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* CENTER PANEL (Interactive Map) */}
        <section className="flex-1 relative bg-stone-200 h-full overflow-hidden">
          {/* Map Mockup Background */}
          <div className="absolute inset-0">
            <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2000&auto=format&fit=crop" className="w-full h-full object-cover opacity-80 mix-blend-multiply" alt="Map Base" />
            <div className="absolute inset-0 bg-green-900/10"></div>
          </div>

          {/* Map Controls */}
          <div className="absolute top-4 right-4 lg:right-auto lg:left-4 flex flex-col gap-2 z-20">
            <button className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg w-10 h-10 bg-white rounded-lg shadow-md border border-stone-200 flex items-center justify-center text-stone-700 hover:text-green-700 font-bold text-lg">+</button>
            <button className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg w-10 h-10 bg-white rounded-lg shadow-md border border-stone-200 flex items-center justify-center text-stone-700 hover:text-green-700 font-bold text-lg">−</button>
            <button className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg w-10 h-10 bg-white rounded-lg shadow-md border border-stone-200 flex items-center justify-center text-stone-700 hover:text-green-700 mt-2" title="My Location">◎</button>
          </div>

          {/* Location Mode Crosshair */}
          {locationMode === 'map' && (
            <div className="absolute inset-0 z-30 pointer-events-none flex items-center justify-center">
              <div className="relative">
                <div className="w-12 h-12 border-2 border-stone-800 rounded-full flex items-center justify-center opacity-50 bg-stone-900/10"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-red-600 rounded-full"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[24px] bg-stone-900 text-white text-[10px] font-bold px-2 py-1 rounded shadow-lg pointer-events-auto cursor-pointer flex gap-2 items-center" onClick={() => { setLocationMode('manual'); handleSelectFeature({id: 'custom', name: 'Selected Point', category: 'User Dropped Pin', latitude: '23.3441° N', longitude: '85.3096° E', verified: false}) }}>
                  <span>📍 Select Point</span>
                </div>
              </div>
            </div>
          )}

        </section>

        {/* RIGHT PANEL (Place Details & Routing) */}
        {showRightPanel && (
          <aside className="absolute z-50 lg:relative top-0 right-0 h-full w-full lg:w-[400px] bg-white border-l border-stone-200 shadow-2xl lg:shadow-none flex flex-col transform transition-transform duration-300 translate-x-0 overflow-hidden shrink-0">
            
            {/* Panel Header */}
            <div className="flex justify-between items-center p-4 border-b border-stone-200 bg-white">
              <div className="flex items-center gap-2">
                <button onClick={() => {
                  if (panelView === 'directions') setPanelView('details')
                  else { setShowRightPanel(false); setSelectedFeature(null) }
                }} className="text-stone-500 hover:text-stone-800 font-medium">← Back</button>
              </div>
              <div className="flex gap-2">
                <button onClick={(e) => toggleFavorite(e, selectedFeature?.id || '')} className={`p-2 transition-colors ${favorites.has(selectedFeature?.id || '') ? 'text-red-500' : 'text-stone-400 hover:text-red-500'}`}>
                  {favorites.has(selectedFeature?.id || '') ? '♥' : '♡'}
                </button>
                <button onClick={() => { setShowRightPanel(false); setSelectedFeature(null) }} className="text-stone-400 hover:text-stone-800 p-2 lg:hidden">✕</button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto bg-stone-50">
              {panelView === 'details' && selectedFeature && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-300 pb-20">
                  {/* Hero Image */}
                  <div className="h-48 bg-stone-200 w-full relative">
                    <img 
                      src={selectedFeature && 'latitude' in selectedFeature ? getDestinationImage(selectedFeature as Destination) : getDestinationImage({ category: selectedFeature.category } as any)} 
                      className="w-full h-full object-cover" 
                      alt={selectedFeature.name} 
                      onError={(e) => { 
                        e.currentTarget.style.display = 'none';
                        if (e.currentTarget.nextElementSibling) {
                          (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'flex';
                        }
                      }}
                    />
                    <div className={`hidden w-full h-full flex-col items-center justify-center bg-gradient-to-br ${selectedFeature && 'latitude' in selectedFeature ? getFallbackGradient(selectedFeature as Destination) : 'from-stone-600 to-stone-400'} text-white p-2 text-center`}>
                      <span className="text-4xl mb-2">📍</span>
                      <span className="text-xl font-bold">{selectedFeature.name}</span>
                    </div>
                  </div>
                  
                  <div className="p-5 space-y-5">
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <h2 className="text-2xl font-serif text-stone-900">{selectedFeature.name}</h2>
                      </div>
                      <div className="flex flex-wrap gap-2 text-xs mb-3">
                        <span className="bg-stone-200 text-stone-700 px-2 py-1 rounded font-medium">{selectedFeature.category}</span>
                        {(selectedFeature as any).verified !== false ? (
                          <span className="bg-green-100 text-green-800 px-2 py-1 rounded font-medium border border-green-200 flex items-center gap-1">✓ Verified Destination</span>
                        ) : (
                          <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded font-medium border border-orange-200 flex items-center gap-1">📍 User Selected Point</span>
                        )}
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3 mb-2">
                        <div className="text-sm">
                          <span className="text-stone-500 block text-xs">Coordinates</span>
                          <span className="font-mono text-stone-800 text-xs">{(selectedFeature as any).latitude}, {(selectedFeature as any).longitude}</span>
                        </div>
                        {(selectedFeature as any).rating && (
                          <div className="text-sm">
                            <span className="text-stone-500 block text-xs">Rating</span>
                            <span className="font-medium text-stone-800 flex items-center gap-1">⭐ {(selectedFeature as any).rating}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-2 border-y border-stone-200 py-3">
                      <button onClick={handleOpenTripModal} className="flex-1 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold rounded-lg transition-colors text-sm flex items-center justify-center gap-2">
                        <span>➕</span> Trip
                      </button>
                      <button onClick={() => setPanelView('directions')} className="flex-1 py-2.5 bg-green-700 hover:bg-green-800 text-white font-bold rounded-lg transition-colors shadow-sm text-sm flex items-center justify-center gap-2">
                        <span>🗺️</span> Route
                      </button>
                      <button onClick={() => onNavigate(`/destination?id=${selectedFeature.id}`)} className="flex-1 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold rounded-lg transition-colors text-sm flex items-center justify-center gap-2">
                        <span>📋</span> Details
                      </button>
                    </div>

                    {(selectedFeature as any).verified !== false && (
                      <div className="space-y-4">
                        <div>
                          <h3 className="font-bold text-stone-900 text-sm mb-1">About</h3>
                          <p className="text-sm text-stone-600 leading-relaxed">
                            {selectedFeature.description || 'Explore the natural and cultural beauty of this destination in Jharkhand.'}
                          </p>
                        </div>
                        
                        {(selectedFeature as any).facilities && Array.isArray((selectedFeature as any).facilities) && (selectedFeature as any).facilities.length > 0 && (
                          <div>
                            <h3 className="font-bold text-stone-900 text-sm mb-2">Facilities</h3>
                            <div className="flex flex-wrap gap-2 text-xs text-stone-600">
                              {(selectedFeature as any).facilities.map((fac: string) => (
                                <span key={fac} className="px-2 py-1 border border-stone-200 rounded bg-white flex items-center gap-1">{fac}</span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {panelView === 'directions' && selectedFeature && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-300 p-4 space-y-6">
                  <h2 className="text-xl font-serif text-stone-900">🧭 Directions</h2>
                  
                  <div className="transition-all duration-300 bg-white p-4 rounded-xl border border-stone-200 shadow-sm relative">
                    <div className="absolute left-6 top-7 bottom-7 w-0.5 bg-stone-200"></div>
                    <div className="space-y-4 relative">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded-full bg-blue-500 border-2 border-white shadow-sm z-10 flex-shrink-0"></div>
                        <input type="text" defaultValue="Current Location" className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-lg text-sm focus:outline-none focus:border-green-500" />
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded-full bg-red-500 border-2 border-white shadow-sm z-10 flex-shrink-0"></div>
                        <input type="text" value={selectedFeature.name} readOnly className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-lg text-sm font-medium text-stone-800" />
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button className="flex-1 py-2 bg-green-50 border border-green-600 text-green-800 rounded-lg font-medium text-sm flex flex-col items-center gap-1">
                      <span className="text-lg">🚗</span> Maps
                    </button>
                  </div>

                  <div className="transition-all duration-300 bg-white rounded-xl border border-green-200 shadow-sm overflow-hidden">
                    <div className="bg-green-50 px-4 py-2 border-b border-green-200 flex justify-between items-center text-sm">
                      <span className="font-bold text-green-900">Open in Maps</span>
                    </div>
                    <div className="p-4">
                      <div className="flex items-start gap-4">
                        <div className="flex-1 pb-4">
                          <h3 className="font-bold text-stone-900">{selectedFeature.name}</h3>
                          <button onClick={() => {
                            const lat = (selectedFeature as any).latitude;
                            const lng = (selectedFeature as any).longitude;
                            window.open(`https://www.google.com/maps/search/?api=1&query=${String(lat).replace(/[^0-9.-]/g, '')},${String(lng).replace(/[^0-9.-]/g, '')}`, '_blank');
                          }} className="w-full mt-3 py-2 bg-green-700 hover:bg-green-800 text-white font-bold rounded-lg transition-colors text-sm">
                            Start Navigation
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <button onClick={() => onNavigate(`/destination?id=${selectedFeature.id}`)} className="w-full py-3 bg-white hover:bg-stone-50 border border-stone-200 text-stone-700 font-bold rounded-lg transition-colors text-sm flex items-center justify-center gap-2 mt-4">
                    <span>📋</span> View Full Details
                  </button>

                </div>
              )}
            </div>
          </aside>
        )}
      </main>
    </div>

      {/* Add to Trip Modal */}
      {showTripModal && (
        <div className="fixed inset-0 bg-stone-900/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm overflow-hidden flex flex-col max-h-[80vh]">
            <div className="p-4 border-b border-stone-100 flex justify-between items-center bg-stone-50">
              <h3 className="font-bold text-lg text-stone-900">Add to Trip</h3>
              <button onClick={() => setShowTripModal(false)} className="text-stone-400 hover:text-stone-900">✕</button>
            </div>
            <div className="p-4 space-y-3 overflow-y-auto">
              {userTrips.length === 0 ? (
                <div className="text-center py-6">
                  <p className="text-stone-500 mb-4 text-sm">You haven't created any trips yet.</p>
                  <button onClick={() => { setShowTripModal(false); onNavigate('/my-trips'); }} className="text-green-700 font-bold hover:underline text-sm">
                    Go to My Trips to create one
                  </button>
                </div>
              ) : (
                userTrips.map(trip => (
                  <button
                    key={trip.id}
                    onClick={() => handleAddToTrip(trip.id)}
                    disabled={addingToTrip === trip.id}
                    className="w-full text-left p-3 rounded-lg border border-stone-200 hover:border-green-600 hover:bg-green-50 transition-colors flex justify-between items-center"
                  >
                    <div>
                      <div className="font-bold text-stone-900 text-sm">{trip.name}</div>
                      <div className="text-xs text-stone-500">{new Date(trip.start_date).toLocaleDateString()}</div>
                    </div>
                    {addingToTrip === trip.id && <span className="text-xs text-green-700 font-bold">Adding...</span>}
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
