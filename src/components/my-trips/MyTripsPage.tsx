import { useState, useEffect } from 'react';
import { api } from '../../lib/api';
import { getValidImageUrl, FALLBACK_IMAGE } from '../../lib/imageUtils';

export interface MyTripsPageProps {
  onNavigate: (href: string) => void
}

export function MyTripsPage({ onNavigate }: MyTripsPageProps) {
  // State for navigating between trip list and trip details
  const [activeTrip, setActiveTrip] = useState<string | null>(null)
  // State for tabs inside the active trip view
  const [tripTab, setTripTab] = useState<'overview' | 'itinerary' | 'map' | 'bookings' | 'budget' | 'documents' | 'notes'>('overview')
  // Main tabs on the trips list page
  const [listTab, setListTab] = useState<'upcoming' | 'planning' | 'completed' | 'cancelled'>('upcoming')
  const [trips, setTrips] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorState, setErrorState] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Modals and form state
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [tripForm, setTripForm] = useState({ name: '', start_date: '', end_date: '', notes: '' });
  const [isSaving, setIsSaving] = useState(false);

  const [tripDestinations, setTripDestinations] = useState<any[]>([]);
  const [loadingDestinations, setLoadingDestinations] = useState(false);

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const { supabase } = await import('../../lib/supabase');
        const { data: { session } } = await supabase.auth.getSession();
        
        if (!session) {
          setTrips([]);
          setLoading(false);
          return;
        }

        const { data, error } = await supabase
          .from('trips')
          .select('*')
        if (error) throw error;
        setTrips(data || []);
      } catch (err) {
        console.error('Failed to load trips:', err);
        setErrorState("Unable to load your trips. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchTrips();
  }, [activeTrip]); // Refresh list if activeTrip goes back to null

  useEffect(() => {
    const fetchDestinations = async () => {
      if (!activeTrip) return;
      setLoadingDestinations(true);
      try {
        const { supabase } = await import('../../lib/supabase');
        const { data: tdData, error: tdError } = await supabase
          .from('trip_destinations')
          .select('*, destination_id')
          .eq('trip_id', activeTrip);

        if (tdError) throw tdError;

        if (tdData && tdData.length > 0) {
          const destIds = tdData.map(td => td.destination_id);
          const { data: yatrenData, error: yError } = await supabase
            .from('Yatren')
            .select('id, name, image_url, category')
            .in('id', destIds);
          
          if (yError) throw yError;

          const enriched = tdData.map(td => {
            const dest = yatrenData?.find(y => y.id.toString() === td.destination_id.toString());
            return { ...td, destination: dest };
          });
          setTripDestinations(enriched);
        } else {
          setTripDestinations([]);
        }
      } catch (err) {
        console.error('Failed to load destinations:', err);
      } finally {
        setLoadingDestinations(false);
      }
    };
    fetchDestinations();
  }, [activeTrip]);

  const handleDeleteTrip = async (tripId: string) => {
    if (!window.confirm("Are you sure you want to delete this trip?")) return;
    setIsDeleting(true);
    try {
      const { supabase } = await import('../../lib/supabase');
      // Delete trip destinations first, or rely on cascade if configured. Manually deleting to be safe.
      await supabase.from('trip_destinations').delete().eq('trip_id', tripId);
      const { error } = await supabase.from('trips').delete().eq('id', tripId);
      if (error) throw error;
      setTrips(trips.filter(t => t.id !== tripId));
      if (activeTrip === tripId) setActiveTrip(null);
    } catch (err: any) {
      console.error(err);
      alert("Failed to delete trip: " + err.message);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleRemoveDestination = async (destId: string) => {
    if (!activeTrip) return;
    try {
      const { supabase } = await import('../../lib/supabase');
      const { error } = await supabase
        .from('trip_destinations')
        .delete()
        .eq('id', destId);
      
      if (error) throw error;
      setTripDestinations(prev => prev.filter(d => d.id !== destId));
    } catch (err) {
      console.error(err);
      alert("Failed to remove destination");
    }
  };

  const handleSaveTrip = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tripForm.name) return alert("Trip name is required");
    if (tripForm.start_date && tripForm.end_date && new Date(tripForm.start_date) > new Date(tripForm.end_date)) {
      return alert("End date cannot be before start date");
    }

    setIsSaving(true);
    try {
      const { supabase } = await import('../../lib/supabase');
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) throw new Error("Authentication required");

      if (showEditModal && activeTrip) {
        const { error } = await supabase.from('trips').update({
          name: tripForm.name,
          start_date: tripForm.start_date || null,
          end_date: tripForm.end_date || null,
        }).eq('id', activeTrip);
        if (error) throw error;
        
        setTrips(trips.map(t => t.id === activeTrip ? { ...t, name: tripForm.name, start_date: tripForm.start_date, end_date: tripForm.end_date } : t));
        setShowEditModal(false);
      } else if (showCreateModal) {
        const { data, error } = await supabase.from('trips').insert({
          user_id: session.user.id,
          name: tripForm.name,
          start_date: tripForm.start_date || null,
          end_date: tripForm.end_date || null,
          status: 'PLANNING'
        }).select().single();
        if (error) throw error;
        
        setTrips([...trips, data]);
        setShowCreateModal(false);
      }
    } catch (err: any) {
      console.error(err);
      alert("Failed to save trip: " + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const openCreateModal = () => {
    setTripForm({ name: '', start_date: '', end_date: '', notes: '' });
    setShowCreateModal(true);
  };

  const openEditModal = () => {
    const t = trips.find(trip => trip.id === activeTrip);
    if (t) {
      setTripForm({
        name: t.name || '',
        start_date: t.start_date ? t.start_date.split('T')[0] : '',
        end_date: t.end_date ? t.end_date.split('T')[0] : '',
        notes: ''
      });
      setShowEditModal(true);
    }
  };

  // Removed redundant TopNav

  // -------------------------
  // LIST VIEW
  // -------------------------
  if (!activeTrip) {
    return (
      <div className="min-h-screen bg-stone-50 font-sans text-stone-800 pb-24 md:pb-0 flex flex-col">
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 w-full flex-1">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-serif text-green-950 mb-2">My Trips</h1>
              <p className="text-stone-500 font-medium">Plan, manage, and experience your Jharkhand journeys.</p>
            </div>
            <button onClick={openCreateModal} className="bg-green-700 hover:bg-green-800 text-white font-bold py-3 px-6 rounded-xl transition-colors shadow-sm whitespace-nowrap">
              + Create New Trip
            </button>
          </div>

          <div className="flex gap-6 border-b border-stone-200 mb-8 overflow-x-auto hide-scrollbar">
            {['upcoming', 'planning', 'completed', 'cancelled'].map(tab => (
              <button 
                key={tab}
                onClick={() => setListTab(tab as any)}
                className={`pb-4 text-sm font-bold capitalize whitespace-nowrap transition-colors border-b-2 ${listTab === tab ? 'text-green-700 border-green-700' : 'text-stone-500 border-transparent hover:text-stone-800'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          {listTab === 'upcoming' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {loading ? (
                <div className="col-span-full py-12 text-center text-stone-500 font-medium">Loading your trips...</div>
              ) : errorState ? (
                <div className="col-span-full py-12 text-center text-red-500 font-medium bg-red-50 rounded-xl border border-red-100">{errorState}</div>
              ) : trips.length === 0 ? (
                <div className="col-span-full py-12 text-center text-stone-500 bg-white border border-stone-200 rounded-xl">
                  <div className="text-4xl mb-4">✈️</div>
                  <h3 className="text-xl font-bold text-stone-900 mb-2">No trips yet.</h3>
                  <p className="mb-4">You haven't created a trip yet.</p>
                  <button onClick={() => onNavigate('/explore')} className="bg-green-700 hover:bg-green-800 text-white font-bold py-2 px-6 rounded-lg transition-colors shadow-sm">
                    Plan Your First Trip
                  </button>
                </div>
              ) : trips.map(trip => (
                <div key={trip.id} className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow group flex flex-col cursor-pointer" onClick={() => setActiveTrip(trip.id)}>
                  <div className="h-48 relative overflow-hidden bg-stone-200">
                    <img src="https://images.unsplash.com/photo-1596422846543-75c6fc198f07?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Cover" />
                    <div className="absolute top-4 left-4">
                      <span className="bg-green-500 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded shadow-sm flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-white rounded-full"></span> Upcoming
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-xl font-bold text-stone-900 mb-1 group-hover:text-green-700 transition-colors">{trip.name}</h3>
                    <p className="text-sm text-stone-500 font-medium mb-4">{trip.start_date ? new Date(trip.start_date).toLocaleDateString() : 'Dates pending'}</p>
                    
                    <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-stone-700 font-bold mb-6">
                      <span className="flex items-center gap-1">👥 2 Travelers</span>
                    </div>

                    <div className="mt-auto pt-4 border-t border-stone-100">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">Trip Readiness</span>
                        <span className="text-xs font-bold text-green-700">78%</span>
                      </div>
                      <div className="w-full bg-stone-100 rounded-full h-1.5 mb-3">
                        <div className="bg-green-600 h-1.5 rounded-full" style={{ width: '78%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    )
  }

  // -------------------------
  // DETAIL VIEW
  // -------------------------
  const currentTripData = trips.find(t => t.id === activeTrip) || {
    name: 'Unknown Trip',
    start_date: new Date().toISOString(),
    status: 'PLANNING'
  };

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-800 pb-24 lg:pb-0 flex flex-col">
      
      {/* Trip Header Banner */}
      <div className="bg-stone-900 relative overflow-hidden shrink-0">
        <img src="https://images.unsplash.com/photo-1596422846543-75c6fc198f07?q=80&w=2000&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-40" alt="Cover" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <button onClick={() => setActiveTrip(null)} className="text-white/70 hover:text-white font-bold text-sm flex items-center gap-2 mb-6 transition-colors">
            ← Back to My Trips
          </button>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex gap-2 mb-3">
                <span className="bg-green-500 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded shadow-sm flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-white rounded-full"></span> {currentTripData.status}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-serif text-white mb-2">{currentTripData.name}</h1>
              
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-6 text-sm text-white/90 font-bold">
                <span className="flex items-center gap-2">📅 {new Date(currentTripData.start_date).toLocaleDateString()}</span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
                <button onClick={openEditModal} className="px-6 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold rounded-lg transition-colors">Edit Trip</button>
                <button onClick={() => handleDeleteTrip(activeTrip)} disabled={isDeleting} className="px-6 py-2 bg-red-50 text-red-700 hover:bg-red-100 font-bold rounded-lg transition-colors disabled:opacity-50">
                  {isDeleting ? 'Deleting...' : 'Delete Trip'}
                </button>
              </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-stone-200 sticky top-[72px] md:top-[73px] z-40 shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-6 overflow-x-auto hide-scrollbar">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'itinerary', label: 'Itinerary' },
              { id: 'map', label: 'Map' },
              { id: 'bookings', label: 'Bookings' },
              { id: 'budget', label: 'Budget' },
              { id: 'documents', label: 'Documents' },
              { id: 'notes', label: 'Notes' }
            ].map(tab => (
              <button 
                key={tab.id}
                onClick={() => setTripTab(tab.id as any)}
                className={`py-4 text-sm font-bold capitalize whitespace-nowrap transition-colors border-b-2 ${tripTab === tab.id ? 'text-green-700 border-green-700' : 'text-stone-500 border-transparent hover:text-stone-800'}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1">
        
        {/* ===================== OVERVIEW TAB ===================== */}
        {tripTab === 'overview' && (
          <div className="flex flex-col lg:flex-row gap-8 animate-in fade-in duration-300">
            <div className="lg:w-2/3 space-y-8">
              {/* Weather Alert */}
              <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl flex items-start gap-3 shadow-sm">
                <span className="text-xl">⚠️</span>
                <div className="flex-1">
                  <div className="font-bold text-amber-900 text-sm">Weather Alert for Day 2 (Netarhat)</div>
                  <div className="text-xs text-amber-800 mt-1">Heavy rain predicted (80% probability). May affect outdoor activities.</div>
                  <div className="mt-3 bg-white p-3 rounded-lg border border-amber-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                    <div>
                      <div className="text-xs font-bold text-indigo-700 flex items-center gap-1 mb-1"><span>🤖</span> AI Suggested Change</div>
                      <div className="text-sm text-stone-700 font-medium">Swap Sunrise View with Local Museum Visit.</div>
                    </div>
                    <div className="flex gap-2 shrink-0 w-full sm:w-auto">
                      <button className="flex-1 sm:flex-none text-xs font-bold bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded hover:bg-indigo-100 transition-colors">Review Change</button>
                      <button className="flex-1 sm:flex-none text-xs font-bold text-stone-500 px-3 py-1.5 hover:bg-stone-100 rounded transition-colors">Dismiss</button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Progress Checklist */}
              <section className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-serif text-green-950">Trip Readiness</h2>
                  <span className="text-sm font-bold text-stone-500">3 Tasks Left</span>
                </div>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 opacity-60">
                    <input type="checkbox" checked readOnly className="rounded border-stone-300 text-green-600 focus:ring-green-500" />
                    <span className="text-sm font-medium text-stone-700 line-through">Confirm Stay Bookings</span>
                  </label>
                  <label className="flex items-center gap-3 opacity-60">
                    <input type="checkbox" checked readOnly className="rounded border-stone-300 text-green-600 focus:ring-green-500" />
                    <span className="text-sm font-medium text-stone-700 line-through">Add Itinerary Activities</span>
                  </label>
                  <label className="flex items-center gap-3">
                    <input type="checkbox" className="rounded border-stone-300 text-green-600 focus:ring-green-500" />
                    <span className="text-sm font-medium text-stone-900">Book Intercity Transport (Ranchi to Netarhat)</span>
                  </label>
                  <label className="flex items-center gap-3">
                    <input type="checkbox" className="rounded border-stone-300 text-green-600 focus:ring-green-500" />
                    <span className="text-sm font-medium text-stone-900">Save Emergency Contacts</span>
                  </label>
                  <label className="flex items-center gap-3">
                    <input type="checkbox" className="rounded border-stone-300 text-green-600 focus:ring-green-500" />
                    <span className="text-sm font-medium text-stone-900">Download Offline Maps</span>
                  </label>
                </div>
              </section>

              {/* Quick Look: Bookings */}
              <section>
                <div className="flex justify-between items-end mb-4">
                  <h2 className="text-xl font-serif text-green-950">Upcoming Bookings</h2>
                  <button onClick={() => setTripTab('bookings')} className="text-xs font-bold text-green-700 hover:underline">View All</button>
                </div>
                <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm">
                  <div className="p-4 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                    <div className="flex gap-4 items-center">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-xl">🏡</div>
                      <div>
                        <div className="font-bold text-stone-900 text-sm">Netarhat Eco Retreat</div>
                        <div className="text-xs text-stone-500">13–15 Sep • 2 Nights</div>
                      </div>
                    </div>
                    <div className="text-[10px] font-bold text-green-700 bg-green-50 px-2 py-1 rounded border border-green-200">🟢 Confirmed</div>
                  </div>
                </div>
              </section>
            </div>

            {/* Sidebar */}
            <div className="lg:w-1/3 space-y-6">
              {/* Quick Actions */}
              <div className="grid grid-cols-2 gap-3">
                <button className="bg-white border border-stone-200 p-4 rounded-xl shadow-sm hover:border-green-300 hover:bg-green-50 flex flex-col items-center justify-center gap-2 transition-colors">
                  <span className="text-2xl">⬇️</span>
                  <span className="text-xs font-bold text-stone-700">Offline Trip</span>
                </button>
                <button className="bg-white border border-stone-200 p-4 rounded-xl shadow-sm hover:border-green-300 hover:bg-green-50 flex flex-col items-center justify-center gap-2 transition-colors">
                  <span className="text-2xl">🤖</span>
                  <span className="text-xs font-bold text-stone-700 text-center">Optimize AI</span>
                </button>
              </div>

              {/* Weather Widget */}
              <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm">
                <h3 className="font-bold text-stone-900 text-sm mb-4">🌦️ Trip Weather</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">☀️</span>
                      <div>
                        <div className="text-xs font-bold text-stone-900">Day 1 (Ranchi)</div>
                        <div className="text-[10px] text-stone-500">Clear • 10% Rain</div>
                      </div>
                    </div>
                    <div className="font-bold text-stone-900 text-sm">28°C</div>
                  </div>
                  <div className="flex justify-between items-center bg-amber-50 p-2 -mx-2 rounded-lg border border-amber-100">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">🌧️</span>
                      <div>
                        <div className="text-xs font-bold text-stone-900">Day 2 (Netarhat)</div>
                        <div className="text-[10px] text-amber-700 font-medium">Storms • 80% Rain</div>
                      </div>
                    </div>
                    <div className="font-bold text-stone-900 text-sm">22°C</div>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">⛅</span>
                      <div>
                        <div className="text-xs font-bold text-stone-900">Day 3 (Betla)</div>
                        <div className="text-[10px] text-stone-500">Cloudy • 20% Rain</div>
                      </div>
                    </div>
                    <div className="font-bold text-stone-900 text-sm">26°C</div>
                  </div>
                </div>
                <div className="mt-4 text-[9px] text-stone-400 text-right">Live data updated 5m ago</div>
              </div>

              {/* Budget Widget */}
              <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-stone-900 text-sm">💰 Trip Budget</h3>
                  <button onClick={() => setTripTab('budget')} className="text-xs font-bold text-stone-400 hover:text-green-700">Details</button>
                </div>
                <div className="mb-2 flex justify-between items-end">
                  <div>
                    <div className="text-2xl font-bold text-stone-900">₹11,200</div>
                    <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider">Booked & Paid</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-stone-500">/ ₹18,500</div>
                    <div className="text-[10px] text-stone-400 font-medium">Estimated Total</div>
                  </div>
                </div>
                <div className="w-full bg-stone-100 rounded-full h-2 mb-3 overflow-hidden">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: '60%' }}></div>
                </div>
              </div>

              {/* SOS Emergency */}
              <div className="bg-red-50 rounded-2xl border border-red-200 p-5 shadow-sm">
                <h3 className="font-bold text-red-900 text-sm mb-2 flex items-center gap-2"><span>🚨</span> Emergency Support</h3>
                <p className="text-xs text-red-800 mb-4">Quick access to local authorities and saved emergency contacts.</p>
                <button className="w-full bg-white border border-red-200 text-red-700 font-bold py-2 rounded-lg hover:bg-red-50 text-sm transition-colors">
                  View Emergency Info
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ===================== ITINERARY TAB ===================== */}
        {tripTab === 'itinerary' && (
          <div className="animate-in fade-in duration-300">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
              <div>
                <h2 className="text-2xl font-serif text-green-950 mb-1">Day-by-Day Itinerary</h2>
                <p className="text-sm text-stone-500 font-medium">Manage your schedule and activities.</p>
              </div>
              <div className="flex gap-2 w-full sm:w-auto shrink-0">
                <button className="flex-1 sm:flex-none bg-white border border-stone-300 text-stone-700 px-4 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-stone-50">Optimize AI 🤖</button>
                <button onClick={() => onNavigate('/explore')} className="flex-1 sm:flex-none bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-green-800">+ Add Activity</button>
              </div>
            </div>

            <div className="space-y-6">
              {loadingDestinations ? (
                <div className="text-stone-500">Loading your itinerary...</div>
              ) : tripDestinations.length === 0 ? (
                <div className="py-12 text-center text-stone-500 bg-white border border-stone-200 rounded-xl">
                  <div className="text-4xl mb-4">🗺️</div>
                  <h3 className="text-xl font-bold text-stone-900 mb-2">Itinerary is Empty</h3>
                  <p className="mb-4">Add destinations to build your perfect trip.</p>
                  <button onClick={() => onNavigate('/explore')} className="bg-green-700 hover:bg-green-800 text-white font-bold py-2 px-6 rounded-lg transition-colors shadow-sm">
                    Explore Destinations
                  </button>
                </div>
              ) : (
                <div className="relative border-l-2 border-stone-200 ml-4 space-y-6 pb-4">
                  {tripDestinations.map((td, index) => (
                    <div key={td.id} className="relative pl-8 group">
                      <div className="absolute -left-[9px] top-4 w-4 h-4 rounded-full bg-white border-4 border-stone-300 group-hover:border-green-500 transition-colors shadow-sm"></div>
                      <div className="bg-white rounded-xl border border-stone-200 p-4 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-4">
                          <div className="flex gap-4 flex-1 cursor-pointer" onClick={() => onNavigate(`/destination?id=${td.destination_id}`)}>
                            <img src={td.destination ? getValidImageUrl(td.destination) : FALLBACK_IMAGE} onError={(e) => { e.currentTarget.src = FALLBACK_IMAGE }} className="w-16 h-16 rounded-lg object-cover hidden sm:block" alt="Experience" />
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <span className="text-xs font-bold text-stone-500 bg-stone-100 px-2 py-1 rounded">Stop {index + 1}</span>
                              </div>
                              <h4 className="font-bold text-stone-900 mb-1 group-hover:text-green-700 transition-colors">{td.destination?.name || 'Unknown Destination'}</h4>
                              <p className="text-xs text-stone-500">{td.destination?.category || 'Attraction'}</p>
                            </div>
                          </div>
                          <div className="flex sm:flex-col gap-2 shrink-0 w-full sm:w-auto">
                            <button onClick={() => handleRemoveDestination(td.id)} className="flex-1 sm:flex-none text-xs font-bold bg-red-50 border border-red-200 text-red-700 px-3 py-1.5 rounded hover:bg-red-100 transition-colors">Remove</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ===================== MAP TAB ===================== */}
        {tripTab === 'map' && (
          <div className="animate-in fade-in duration-300 flex flex-col h-[600px]">
            <div className="flex justify-between items-center mb-4 shrink-0">
              <h2 className="text-2xl font-serif text-green-950">Trip Route</h2>
              <div className="flex gap-2">
                <span className="text-sm font-bold text-stone-600 bg-white border border-stone-200 px-3 py-1.5 rounded-lg shadow-sm flex items-center gap-2">🚗 Total: 184 km (5h 20m)</span>
              </div>
            </div>
            <div className="flex-1 bg-stone-200 rounded-2xl relative overflow-hidden border border-stone-200 shadow-sm">
              <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2000&auto=format&fit=crop" className="w-full h-full object-cover opacity-80 mix-blend-multiply" alt="Map View" />
              <div className="absolute inset-0 bg-stone-900/10"></div>
              
              {/* GIS Overlay Elements */}
              <div className="absolute top-[30%] left-[30%] w-32 h-1 bg-amber-500 rotate-12 origin-left shadow-lg"></div>
              <div className="absolute top-[38%] left-[45%] w-40 h-1 bg-amber-500 -rotate-12 origin-left shadow-lg"></div>

              <div className="absolute top-[30%] left-[30%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="bg-stone-900 text-white font-bold w-8 h-8 rounded-full flex items-center justify-center border-2 border-white shadow-lg z-10">1</div>
                <div className="mt-1 bg-white px-2 py-0.5 rounded text-[10px] font-bold text-stone-700 shadow-sm">Ranchi</div>
              </div>
              
              <div className="absolute top-[40%] left-[46%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="bg-green-600 text-white font-bold w-8 h-8 rounded-full flex items-center justify-center border-2 border-white shadow-lg z-10">2</div>
                <div className="mt-1 bg-white px-2 py-0.5 rounded text-[10px] font-bold text-stone-700 shadow-sm">Netarhat</div>
              </div>

              {/* Map Controls */}
              <div className="absolute top-4 right-4 flex flex-col gap-2 z-20">
                <button className="w-10 h-10 bg-white rounded-lg shadow-md border border-stone-200 flex items-center justify-center text-stone-700 hover:text-green-700 transition-colors font-bold text-lg">+</button>
                <button className="w-10 h-10 bg-white rounded-lg shadow-md border border-stone-200 flex items-center justify-center text-stone-700 hover:text-green-700 transition-colors font-bold text-lg">−</button>
              </div>

              <div className="absolute bottom-4 left-4 bg-white p-3 rounded-xl shadow-lg border border-stone-200 text-xs text-stone-600 max-w-xs">
                <strong>Offline Ready:</strong> Map area cached for offline navigation.
              </div>
            </div>
          </div>
        )}

        {/* ===================== BUDGET TAB ===================== */}
        {tripTab === 'budget' && (
          <div className="animate-in fade-in duration-300">
            <h2 className="text-2xl font-serif text-green-950 mb-6">Trip Budget</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
                <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">Estimated Target</div>
                <div className="text-3xl font-bold text-stone-900">₹18,500</div>
              </div>
              <div className="bg-green-50 p-6 rounded-2xl border border-green-200 shadow-sm">
                <div className="text-xs font-bold text-green-800 uppercase tracking-wider mb-1">Booked & Paid</div>
                <div className="text-3xl font-bold text-green-900">₹11,200</div>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
                <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">Remaining to Spend</div>
                <div className="text-3xl font-bold text-stone-900">₹7,300</div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm">
              <div className="p-6 border-b border-stone-100 flex justify-between items-center bg-stone-50">
                <h3 className="font-bold text-stone-900">Breakdown</h3>
                <button className="text-xs font-bold text-green-700 hover:underline flex items-center gap-1"><span>🤖</span> Optimize Budget</button>
              </div>
              <table className="w-full text-sm text-left">
                <thead className="bg-white border-b border-stone-100 text-xs font-bold text-stone-500 uppercase tracking-wider">
                  <tr>
                    <th className="py-3 px-6">Category</th>
                    <th className="py-3 px-6 text-right">Estimated</th>
                    <th className="py-3 px-6 text-right">Actual Paid</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  <tr className="hover:bg-stone-50 transition-colors">
                    <td className="py-4 px-6 font-medium text-stone-900">🏡 Stays</td>
                    <td className="py-4 px-6 text-right text-stone-500">₹8,000</td>
                    <td className="py-4 px-6 text-right font-bold text-stone-900">₹8,500</td>
                  </tr>
                  <tr className="hover:bg-stone-50 transition-colors">
                    <td className="py-4 px-6 font-medium text-stone-900">🎟️ Experiences</td>
                    <td className="py-4 px-6 text-right text-stone-500">₹3,000</td>
                    <td className="py-4 px-6 text-right font-bold text-stone-900">₹2,700</td>
                  </tr>
                  <tr className="hover:bg-stone-50 transition-colors">
                    <td className="py-4 px-6 font-medium text-stone-900">🚗 Transport</td>
                    <td className="py-4 px-6 text-right text-stone-500">₹4,000</td>
                    <td className="py-4 px-6 text-right text-stone-400 italic">Not booked</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Fallbacks for other tabs */}
        {['bookings', 'documents', 'notes'].includes(tripTab) && (
          <div className="animate-in fade-in duration-300 py-12 text-center text-stone-500 border-2 border-dashed border-stone-200 rounded-2xl">
            <span className="text-4xl mb-4 block text-stone-300">
              {tripTab === 'bookings' ? '🎟️' : tripTab === 'documents' ? '📄' : '📝'}
            </span>
            <p className="font-bold text-stone-900 capitalize text-lg">{tripTab} Workspace</p>
            <p className="text-sm mt-1">Component structure mapped. Fully accessible in production.</p>
          </div>
        )}

      </main>
      
      {/* Mobile Sticky Trip Nav (Optional, if desired for quick access) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 p-2 pb-safe z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] flex overflow-x-auto hide-scrollbar gap-2">
        <button onClick={openEditModal} className="flex-1 bg-stone-100 text-stone-700 py-3 rounded-xl text-xs font-bold text-center whitespace-nowrap px-4 shrink-0">Edit Trip</button>
        <button className="flex-1 bg-green-700 text-white py-3 rounded-xl text-xs font-bold text-center whitespace-nowrap px-4 shrink-0">Optimize AI</button>
        <button className="flex-1 bg-stone-100 text-stone-700 py-3 rounded-xl text-xs font-bold text-center whitespace-nowrap px-4 shrink-0">Download</button>
      </div>

      {/* Modals for Create/Edit */}
      {(showCreateModal || showEditModal) && (
        <div className="fixed inset-0 bg-stone-900/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-stone-100 flex justify-between items-center bg-stone-50">
              <h3 className="font-bold text-xl text-stone-900">{showEditModal ? 'Edit Trip' : 'Create New Trip'}</h3>
              <button onClick={() => { setShowCreateModal(false); setShowEditModal(false); }} className="text-stone-400 hover:text-stone-900">✕</button>
            </div>
            <form onSubmit={handleSaveTrip} className="p-6 space-y-4 overflow-y-auto">
              <div>
                <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">Trip Name *</label>
                <input required type="text" value={tripForm.name} onChange={e => setTripForm({...tripForm, name: e.target.value})} className="w-full border border-stone-300 rounded-lg p-3 text-stone-900 focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600" placeholder="e.g. Jharkhand Weekend Getaway" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">Start Date</label>
                  <input type="date" value={tripForm.start_date} onChange={e => setTripForm({...tripForm, start_date: e.target.value})} className="w-full border border-stone-300 rounded-lg p-3 text-stone-900 focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">End Date</label>
                  <input type="date" value={tripForm.end_date} onChange={e => setTripForm({...tripForm, end_date: e.target.value})} className="w-full border border-stone-300 rounded-lg p-3 text-stone-900 focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600" />
                </div>
              </div>
              {tripForm.start_date && tripForm.end_date && new Date(tripForm.start_date) > new Date(tripForm.end_date) && (
                <div className="text-red-500 text-xs font-bold mt-1">Validation error: End date cannot be before start date.</div>
              )}
            </form>
            <div className="p-6 border-t border-stone-100 flex justify-end gap-3 bg-stone-50">
              <button onClick={() => { setShowCreateModal(false); setShowEditModal(false); }} className="px-6 py-2 rounded-lg font-bold text-stone-600 hover:bg-stone-200 transition-colors">Cancel</button>
              <button onClick={handleSaveTrip} disabled={isSaving || (!!tripForm.start_date && !!tripForm.end_date && new Date(tripForm.start_date) > new Date(tripForm.end_date))} className="px-6 py-2 rounded-lg font-bold text-white bg-green-700 hover:bg-green-800 transition-colors disabled:opacity-50">
                {isSaving ? 'Saving...' : 'Save Trip'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
    </div>
  )
}
