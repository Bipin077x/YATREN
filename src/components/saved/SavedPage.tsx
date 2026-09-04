import { useState, useEffect } from 'react';
import { api } from '../../lib/api';
import { getValidImageUrl, FALLBACK_IMAGE } from '../../lib/imageUtils';

export interface SavedPageProps {
  onNavigate: (href: string) => void
}

export function SavedPage({ onNavigate }: SavedPageProps) {
  const [activeTab, setActiveTab] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [savedItems, setSavedItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [removingId, setRemovingId] = useState<string | null>(null);

  useEffect(() => {
    const fetchSaved = async () => {
      try {
        const { supabase } = await import('../../lib/supabase');
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) {
          setLoading(false);
          return;
        }

        const { data: favs, error: favsError } = await supabase.from('favorites').select('*').eq('user_id', session.user.id);
        if (favsError) {
          console.error('Failed to load favorites from Supabase', favsError);
        }
        
        if (favs && favs.length > 0) {
           const destinationIds = favs
             .filter(f => f.target_type === 'DESTINATION' || f.target_type === 'Destination')
             .map(f => f.destination_id || f.target_id)
             .filter(Boolean);
             
           if (destinationIds.length > 0) {
              const { data: dests } = await supabase.from('Yatren').select('*').in('id', destinationIds);
              setSavedItems(dests || []);
           } else {
              setSavedItems([]);
           }
        } else {
           setSavedItems([]);
        }

      } catch (err) {
        console.error('Failed to load saved items:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchSaved();
  }, []);

  const handleRemoveFavorite = async (e: React.MouseEvent, destId: string) => {
    e.stopPropagation();
    if (removingId) return;
    setRemovingId(destId);
    try {
      const { supabase } = await import('../../lib/supabase');
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;
      
      // Try to delete using destination_id
      const { error } = await supabase
        .from('favorites')
        .delete()
        .eq('user_id', session.user.id)
        .in('target_type', ['DESTINATION', 'Destination'])
        .eq('destination_id', destId);
        
      if (!error) {
         setSavedItems(prev => prev.filter(item => item.id !== destId));
      } else {
         console.error("Failed to remove favorite", error);
         alert("Unable to update favorites. Please try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Unable to update favorites. Please try again.");
    } finally {
      setRemovingId(null);
    }
  };

  const tabs = [
    { id: 'all', label: 'All', count: savedItems.length },
    { id: 'destinations', label: 'Destinations', count: savedItems.length },
  ]

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-800 pb-24 lg:pb-0 flex flex-col">
      
      {/* Header & Search */}
      <div className="bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-serif text-green-950 mb-2">Saved</h1>
              <p className="text-stone-500 font-medium max-w-2xl">Keep the places, experiences, stays, crafts, and trips you want to revisit.</p>
            </div>
            <button className="bg-green-700 hover:bg-green-800 text-white font-bold py-3 px-6 rounded-xl transition-colors shadow-sm whitespace-nowrap shrink-0">
              + Create Collection
            </button>
          </div>

          <div className="relative mb-6">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 text-xl">🔍</span>
            <input 
              type="text" 
              placeholder="Search saved destinations, experiences, stays, products..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-stone-100 border border-stone-200 rounded-xl py-4 pl-12 pr-4 text-stone-900 font-medium focus:outline-none focus:border-green-500 focus:bg-white transition-colors"
            />
          </div>

          <div className="flex gap-6 overflow-x-auto hide-scrollbar">
            {tabs.map(tab => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`pb-4 text-sm font-bold capitalize whitespace-nowrap transition-colors border-b-2 ${activeTab === tab.id ? 'text-green-700 border-green-700' : 'text-stone-500 border-transparent hover:text-stone-800'}`}
              >
                {tab.label} <span className="text-[10px] ml-1 bg-stone-100 text-stone-500 px-1.5 py-0.5 rounded-full">{tab.count}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1">
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar / Filters */}
          <aside className="w-full lg:w-64 shrink-0 space-y-8 hidden lg:block">
            {/* Custom Collections */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-stone-900">Collections</h3>
              </div>
              <div className="space-y-3">
                <button className="w-full flex items-center justify-between p-3 bg-white rounded-xl border border-stone-200 shadow-sm hover:border-green-300 transition-colors group">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-700 font-bold">🌊</div>
                    <span className="font-bold text-stone-700 text-sm group-hover:text-stone-900">Waterfalls</span>
                  </div>
                  <span className="text-xs font-bold text-stone-400">8</span>
                </button>
                <button className="w-full flex items-center justify-between p-3 bg-white rounded-xl border border-stone-200 shadow-sm hover:border-green-300 transition-colors group">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center text-amber-700 font-bold">🧺</div>
                    <span className="font-bold text-stone-700 text-sm group-hover:text-stone-900">Craft Shopping</span>
                  </div>
                  <span className="text-xs font-bold text-stone-400">12</span>
                </button>
                <button className="w-full flex items-center justify-between p-3 bg-white rounded-xl border border-stone-200 shadow-sm hover:border-green-300 transition-colors group">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold">🏡</div>
                    <span className="font-bold text-stone-700 text-sm group-hover:text-stone-900">Weekend Stays</span>
                  </div>
                  <span className="text-xs font-bold text-stone-400">2</span>
                </button>
              </div>
            </div>

            {/* AI Insights */}
            <div className="bg-blue-50 border border-blue-200 p-5 rounded-2xl shadow-sm">
              <h3 className="font-bold text-blue-900 text-sm flex items-center gap-2 mb-3">
                <span>🤖</span> Your Travel Ideas
              </h3>
              <p className="text-xs text-blue-800 mb-3 leading-relaxed">
                You have saved 6 nature destinations in Ranchi and Khunti. You could combine these into a 3-day weekend itinerary.
              </p>
              <button className="w-full bg-white text-blue-700 text-xs font-bold py-2 rounded-lg border border-blue-200 shadow-sm hover:bg-blue-100 transition-colors">
                Build Trip From Saved
              </button>
            </div>

            {/* General Filters */}
            <div>
              <h3 className="font-bold text-stone-900 mb-4">Filters</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">Location</h4>
                  <select className="w-full bg-white border border-stone-200 text-sm rounded-lg p-2 focus:outline-none focus:border-green-500">
                    <option>All Jharkhand</option>
                    <option>Ranchi</option>
                    <option>Khunti</option>
                  </select>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">Sort By</h4>
                  <select className="w-full bg-white border border-stone-200 text-sm rounded-lg p-2 focus:outline-none focus:border-green-500">
                    <option>Recently Saved</option>
                    <option>Alphabetical</option>
                    <option>Price: Low to High</option>
                  </select>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content Grid */}
          <div className="flex-1">
            
            {/* Toolbar */}
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <input type="checkbox" className="rounded border-stone-300 text-green-600 focus:ring-green-500" />
                <span className="text-sm font-bold text-stone-600">Select All</span>
              </div>
              <div className="flex gap-2">
                <button className="text-xs font-bold text-stone-500 bg-white border border-stone-200 px-3 py-1.5 rounded-lg shadow-sm hover:bg-stone-50">Add to Trip</button>
                <button className="text-xs font-bold text-stone-500 bg-white border border-stone-200 px-3 py-1.5 rounded-lg shadow-sm hover:bg-stone-50">Add to Collection</button>
              </div>
            </div>

            {/* Empty State Fallback (simulated) */}
            {activeTab === 'maps' && (
              <div className="bg-white border-2 border-dashed border-stone-200 rounded-3xl p-12 text-center animate-in fade-in">
                <div className="text-5xl mb-4">🗺️</div>
                <h2 className="text-2xl font-serif text-stone-900 mb-2">No Saved Maps</h2>
                <p className="text-stone-500 mb-6">Save offline map areas to navigate without internet.</p>
                <button onClick={() => onNavigate('/explore')} className="bg-green-700 text-white font-bold px-6 py-3 rounded-xl shadow-sm hover:bg-green-800">
                  Explore Map
                </button>
              </div>
            )}

            {/* Grid for Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
              
              {savedItems.length === 0 ? (
                <div className="col-span-full py-12 text-center text-stone-500 bg-white border border-stone-200 rounded-xl">
                  <div className="text-4xl mb-4">♥</div>
                  <h3 className="text-xl font-bold text-stone-900 mb-2">No favorites yet.</h3>
                  <button onClick={() => onNavigate('/explore')} className="mt-4 bg-green-700 hover:bg-green-800 text-white font-bold py-2 px-6 rounded-lg transition-colors shadow-sm">
                    Explore Destinations
                  </button>
                </div>
              ) : (
                savedItems.map((item) => (
                  <div key={item.id} className="bg-white rounded-xl border border-stone-200 overflow-hidden shadow-sm group flex flex-col relative animate-in fade-in">
                    <div className="absolute top-3 left-3 z-10">
                      <input type="checkbox" className="w-5 h-5 rounded border-white shadow bg-white text-green-600 focus:ring-green-500 opacity-0 group-hover:opacity-100 checked:opacity-100 transition-opacity cursor-pointer" />
                    </div>
                    <div className="h-48 relative overflow-hidden bg-stone-100 cursor-pointer" onClick={() => onNavigate(`/destination?id=${item.id}`)}>
                      <img src={getValidImageUrl(item)} onError={(e) => { e.currentTarget.src = FALLBACK_IMAGE }} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={item.name} />
                      <button onClick={(e) => handleRemoveFavorite(e, item.id)} disabled={removingId === item.id} className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-red-500 shadow-sm transition-colors text-lg disabled:opacity-50" title="Remove from Saved">
                        {removingId === item.id ? (
                          <div className="w-4 h-4 border-2 border-red-500 border-t-transparent rounded-full animate-spin"></div>
                        ) : '♥'}
                      </button>
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-stone-900/80 to-transparent p-3">
                        <span className="text-white text-[10px] font-bold uppercase tracking-wider">📍 Destination</span>
                      </div>
                    </div>
                    <div className="p-4 flex flex-col flex-1">
                      <h3 className="font-bold text-stone-900 leading-tight group-hover:text-green-700 transition-colors line-clamp-1 mb-1 cursor-pointer" onClick={() => onNavigate(`/destination?id=${item.id}`)}>{item.name}</h3>
                      <div className="text-xs text-stone-500 mb-2">{item.district}</div>
                      
                      {/* Rating Snippet */}
                      <div className="flex items-center gap-2 mb-3 text-xs font-bold text-stone-600">
                        <span>⭐ {item.rating || '4.5'}</span>
                        <span className="text-stone-300">|</span>
                        <span>{item.categories?.[0] || 'Nature'}</span>
                      </div>

                      <div className="mt-auto pt-3 border-t border-stone-100 flex items-center justify-between">
                        <div className="text-xs text-stone-400 font-medium">Saved</div>
                        <div className="flex gap-2">
                          <button onClick={() => onNavigate(`/checkout?id=${item.id}`)} className="text-xs font-bold text-stone-500 border border-stone-200 px-3 py-1.5 rounded-lg hover:bg-stone-50">Book</button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            
          </div>
        </div>
      </main>

      {/* Delete Confirmation Modal (simulated) */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center animate-in fade-in duration-200">
          <div className="absolute inset-0 bg-stone-900/40 backdrop-blur-sm" onClick={() => setShowDeleteConfirm(false)}></div>
          <div className="relative bg-white rounded-2xl shadow-2xl border border-stone-200 p-6 max-w-sm w-full mx-4">
            <h3 className="text-xl font-bold text-stone-900 mb-2">Remove Selected Items?</h3>
            <p className="text-sm text-stone-600 mb-6">This will permanently remove 3 items from your Saved list.</p>
            <div className="flex gap-3">
              <button onClick={() => setShowDeleteConfirm(false)} className="flex-1 bg-stone-100 text-stone-700 font-bold py-2.5 rounded-lg hover:bg-stone-200 transition-colors">Cancel</button>
              <button onClick={() => setShowDeleteConfirm(false)} className="flex-1 bg-red-600 text-white font-bold py-2.5 rounded-lg hover:bg-red-700 transition-colors">Remove</button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Sticky Action Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 p-3 pb-safe z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] flex items-center justify-between gap-3">
        <button onClick={() => onNavigate('/home')} className="flex flex-col items-center gap-1 text-stone-500 w-16">
          <span className="text-xl">🏠</span>
          <span className="text-[10px] font-bold">Home</span>
        </button>
        <button onClick={() => onNavigate('/explore')} className="flex flex-col items-center gap-1 text-stone-500 w-16">
          <span className="text-xl">🗺️</span>
          <span className="text-[10px] font-bold">Explore</span>
        </button>
        <button onClick={() => onNavigate('/ai-planner')} className="flex flex-col items-center gap-1 text-stone-500 w-16">
          <span className="text-xl">🤖</span>
          <span className="text-[10px] font-bold">Plan</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-green-700 w-16">
          <span className="text-xl">♥</span>
          <span className="text-[10px] font-bold">Saved</span>
        </button>
        <button onClick={() => onNavigate('/profile')} className="flex flex-col items-center gap-1 text-stone-500 w-16">
          <span className="text-xl">👤</span>
          <span className="text-[10px] font-bold">Profile</span>
        </button>
      </div>

    </div>
  )
}
