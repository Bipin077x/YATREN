import { useState, useEffect } from 'react';
import { api } from '../../lib/api';
import { MapCanvas } from '../gis/MapCanvas';
import { YatrenMap } from '../map/YatrenMap';

export interface AdminDestinationsPageProps {
  onNavigate: (href: string) => void
}

type ViewState = 'list' | 'add' | 'edit'

export function AdminDestinationsPage({ onNavigate }: AdminDestinationsPageProps) {
  const [viewState, setViewState] = useState<ViewState>('list')
  const [editingId, setEditingId] = useState<number | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [destinations, setDestinations] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)

  // Filters
  const [searchQuery, setSearchQuery] = useState('')
  const [filterCategory, setFilterCategory] = useState('All Categories')
  const [filterDistrict, setFilterDistrict] = useState('All Districts')
  const [filterStatus, setFilterStatus] = useState('All Status')

  const fetchDestinations = async () => {
    try {
      setLoading(true);
      const { supabase } = await import('../../lib/supabase');
      const { data, error } = await supabase.from('Yatren').select('*').order('name');
      if (error) throw error;
      setDestinations(data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDestinations();
  }, []);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    district: '',
    latitude: '',
    longitude: '',
    image_url: '',
    image_source: '',
    image_status: 'AUTO',
    admin_image_url: '',
    best_time_to_visit: '',
    entry_fee: '',
    opening_hours: '',
    state: 'Jharkhand'
  });

  const [ecoScore, setEcoScore] = useState(88);

  // Geocoding State
  const [locationSearchQuery, setLocationSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState('');

  useEffect(() => {
    if (!locationSearchQuery.trim()) {
      setSearchResults([]);
      setSearchError('');
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      setSearchError('');
      try {
        const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(locationSearchQuery)}&limit=5`, {
          headers: {
            'Accept': 'application/json',
            'User-Agent': 'YatrenAdmin/1.0'
          }
        });
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        setSearchResults(data);
        if (data.length === 0) {
          setSearchError('No matching locations found.');
        }
      } catch (err) {
        console.error(err);
        setSearchError('Location search is temporarily unavailable.');
        setSearchResults([]);
      } finally {
        setIsSearching(false);
      }
    }, 800);

    return () => clearTimeout(timer);
  }, [locationSearchQuery]);

  const handleSelectSearchResult = (result: any) => {
    setFormData(prev => ({
      ...prev,
      latitude: parseFloat(result.lat).toFixed(4),
      longitude: parseFloat(result.lon).toFixed(4)
    }));
    setSearchResults([]);
  };

  const handleClearSearch = () => {
    setLocationSearchQuery('');
    setSearchResults([]);
    setSearchError('');
  };

  const handleCreate = async () => {
    if (!formData.name) return alert('Destination Name is required.');
    
    let parsedLat = null;
    let parsedLng = null;
    
    if (formData.latitude) {
      parsedLat = parseFloat(formData.latitude.toString());
      if (isNaN(parsedLat) || parsedLat < -90 || parsedLat > 90) {
        return alert('Latitude must be a valid number between -90 and 90.');
      }
    }
    
    if (formData.longitude) {
      parsedLng = parseFloat(formData.longitude.toString());
      if (isNaN(parsedLng) || parsedLng < -180 || parsedLng > 180) {
        return alert('Longitude must be a valid number between -180 and 180.');
      }
    }

    try {
      setIsSaving(true);
      const { supabase } = await import('../../lib/supabase');
      
      const slug = formData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

      const payload = {
        name: formData.name,
        slug: slug,
        description: formData.description,
        category: formData.category || null,
        district: formData.district || null,
        state: formData.state,
        latitude: parsedLat,
        longitude: parsedLng,
        best_time_to_visit: formData.best_time_to_visit || null,
        entry_fee: formData.entry_fee || null,
        opening_hours: formData.opening_hours || null,
        image_url: formData.image_url || null,
        image_source: formData.image_source || null,
        image_status: formData.image_status,
        admin_image_url: formData.admin_image_url || null,
        is_published: viewState === 'edit' ? undefined : false // New default
      };

      if (viewState === 'edit' && editingId) {
        const { error } = await supabase.from('Yatren').update(payload).eq('id', editingId);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('Yatren').insert([payload]);
        if (error) throw error;
      }
      setViewState('list');
      setEditingId(null);
      fetchDestinations();
    } catch (err: any) {
      console.error(err);
      alert('Unable to save destination. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleEdit = (dest: any) => {
    setFormData({
      name: dest.name || '',
      description: dest.description || '',
      category: dest.category || dest.categories?.[0] || '',
      district: dest.district || '',
      latitude: dest.latitude || '',
      longitude: dest.longitude || '',
      image_url: dest.image_url || '',
      image_source: dest.image_source || '',
      image_status: dest.image_status || 'AUTO',
      admin_image_url: dest.admin_image_url || '',
      best_time_to_visit: dest.best_time_to_visit || '',
      entry_fee: dest.entry_fee || '',
      opening_hours: dest.opening_hours || '',
      state: dest.state || 'Jharkhand'
    });
    setEditingId(dest.id);
    setViewState('edit');
  };

  const handleSearchImage = async () => {
    if (!formData.name) return alert('Enter destination name first');
    try {
      const searchTitle = encodeURIComponent(`${formData.name} ${formData.district || ''}`);
      const res = await fetch(`https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&format=json&piprop=original&titles=${encodeURIComponent(formData.name)}&origin=*`);
      const data = await res.json();
      const pages = data.query.pages;
      const page = Object.values(pages)[0] as any;
      
      if (page && page.original && page.original.source) {
        const url = page.original.source;
        setFormData(prev => ({
          ...prev,
          image_url: url,
          image_source: 'Wikipedia',
          image_status: 'AUTO'
        }));
        
        alert('Image auto-sourced for preview. Click "Save Changes" to persist.');
      } else {
        alert('No suitable image found on Wikipedia. Try manually uploading.');
      }
    } catch (err) {
      console.error(err);
      alert('Error searching for image');
    }
  };

  const handleCustomImage = async () => {
    const url = prompt('Enter image URL (Storage not configured):');
    if (!url) return;
    setFormData(prev => ({
      ...prev,
      admin_image_url: url,
      image_status: 'VERIFIED'
    }));
    alert('Custom image loaded for preview. Click "Save Changes" to persist.');
  };

  const handleVerifyImage = async () => {
    setFormData(prev => ({ ...prev, image_status: 'VERIFIED' }));
    alert('Image marked as verified in preview. Click "Save Changes" to persist.');
  };

  const handleMapClick = (lat: number, lng: number) => {
    setFormData(prev => ({...prev, latitude: lat.toFixed(4), longitude: lng.toFixed(4)}));
  };

  const handlePublish = async (id: number, isPublished: boolean) => {
    try {
      const { supabase } = await import('../../lib/supabase');
      await supabase.from('Yatren').update({ is_published: !isPublished }).eq('id', id);
      fetchDestinations();
    } catch (err) {
      console.error(err);
      alert('Error updating status.');
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this destination? This action cannot be undone.')) return;
    
    try {
      const { supabase } = await import('../../lib/supabase');
      
      // Safety Checks
      const [bookings, reviews] = await Promise.all([
        supabase.from('Booking').select('id', { count: 'exact', head: true }).eq('resource_id', id.toString()),
        supabase.from('Review').select('id', { count: 'exact', head: true }).eq('destination_id', id)
      ]);

      if ((bookings.count && bookings.count > 0) || (reviews.count && reviews.count > 0)) {
        alert('Cannot delete: This destination is referenced by existing bookings or reviews. Please unpublish it instead to preserve customer records.');
        return;
      }

      const { error } = await supabase.from('Yatren').delete().eq('id', id);
      if (error) throw error;
      
      alert('Destination successfully deleted.');
      fetchDestinations();
      if (viewState === 'edit') {
        setViewState('list');
      }
    } catch (err: any) {
      console.error(err);
      alert('Unable to delete destination. Please try again.');
    }
  };

  const filteredDestinations = destinations.filter(d => {
    const matchesSearch = d.name?.toLowerCase().includes(searchQuery.toLowerCase()) || d.district?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === 'All Categories' || d.category === filterCategory;
    const matchesDistrict = filterDistrict === 'All Districts' || d.district === filterDistrict;
    
    let matchesStatus = true;
    if (filterStatus === 'Published') matchesStatus = d.is_published === true;
    if (filterStatus === 'Draft') matchesStatus = d.is_published === false || d.is_published === null;

    return matchesSearch && matchesCategory && matchesDistrict && matchesStatus;
  });

  const TABS = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊', route: '/admin' },
    { id: 'destinations', label: 'Destinations', icon: '📍', route: '/admin-destinations' },
    { id: 'gis', label: 'GIS Management', icon: '🗺️', route: '/admin' },
    { id: 'eco', label: 'Eco Tourism', icon: '🌿', route: '/admin' },
    { id: 'culture', label: 'Culture & Heritage', icon: '🏺', route: '/admin' },
    { id: 'experiences', label: 'Local Experiences', icon: '🏘️', route: '/admin' },
    { id: 'hosts', label: 'Hosts & Communities', icon: '👥', route: '/admin' },
    { id: 'marketplace', label: 'Marketplace', icon: '🛍️', route: '/admin' },
    { id: 'users', label: 'Users', icon: '👤', route: '/admin' },
    { id: 'bookings', label: 'Bookings', icon: '📅', route: '/admin' },
    { id: 'reviews', label: 'Reviews', icon: '⭐', route: '/admin' },
    { id: 'notifications', label: 'Notifications', icon: '🔔', route: '/admin' },
    { id: 'sos', label: 'Safety & SOS', icon: '🚨', route: '/admin' },
    { id: 'analytics', label: 'Analytics', icon: '📈', route: '/admin' },
    { id: 'settings', label: 'Settings', icon: '⚙️', route: '/admin' },
  ]

  return (
    <div className="min-h-screen bg-[#f4f7f5] font-sans flex text-[#1a3d2b]">
      
      {/* 1. Admin Layout - Left Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)}></div>
      )}
      
      <aside className={`fixed inset-y-0 left-0 w-64 bg-white border-r border-[#ebe4d6] flex flex-col z-50 transform transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:static lg:flex-shrink-0`}>
        <div className="p-6 border-b border-[#ebe4d6]">
          <div className="flex items-center gap-2 mb-1 cursor-pointer" onClick={() => onNavigate('/home')}>
            <span className="text-xl">🌿</span>
            <span className="font-bold text-lg text-[#1a3d2b] tracking-tight">YATREN</span>
          </div>
          <div className="text-[10px] font-bold text-[#c4a35a] uppercase tracking-wider ml-8">Admin Console</div>
        </div>
        
        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1 custom-scrollbar">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => { onNavigate(tab.route); setSidebarOpen(false) }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${tab.id === 'destinations' ? 'bg-[#1a3d2b] text-white' : 'text-[#5a4538] hover:bg-[#faf8f4]'}`}
            >
              <span className="text-lg opacity-90">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>
        
        <div className="p-4 border-t border-[#ebe4d6] bg-[#faf8f4]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-full bg-[#245c3a] text-white flex items-center justify-center font-bold text-xs">AD</div>
            <div>
              <div className="text-sm font-bold text-[#1a3d2b]">Admin User</div>
              <div className="text-xs text-[#5a4538]">System Admin</div>
            </div>
          </div>
          <button className="w-full flex items-center gap-2 text-sm font-semibold text-red-600 hover:text-red-700 transition-colors" onClick={() => onNavigate('/home')}>
            <span className="text-lg">🚪</span> Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        
        <header className="bg-white border-b border-[#ebe4d6] h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 flex-shrink-0 z-30">
          <div className="flex items-center gap-4">
            <button className="lg:hidden text-2xl text-[#1a3d2b]" onClick={() => setSidebarOpen(true)}>☰</button>
            <h1 className="text-lg font-bold text-[#1a3d2b] hidden sm:block">
              {viewState === 'list' ? 'Destinations' : 'Add New Destination'}
            </h1>
          </div>
          
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="hidden md:flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 text-emerald-700 px-2 py-1 rounded text-xs font-bold shadow-sm">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div> Production
            </div>
            
            <div className="flex items-center gap-3 text-lg">
              <button className="w-8 h-8 flex items-center justify-center text-[#5a4538] hover:bg-[#faf8f4] rounded-full transition-colors">🔍</button>
              <button className="w-8 h-8 flex items-center justify-center text-[#5a4538] hover:bg-[#faf8f4] rounded-full transition-colors relative">
                🔔<span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
              </button>
              <button className="w-8 h-8 flex items-center justify-center text-[#5a4538] hover:bg-[#faf8f4] rounded-full transition-colors">🌐</button>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 custom-scrollbar">
          
          {viewState === 'list' && (
            <div className="max-w-[1400px] mx-auto space-y-6 animate-in fade-in duration-300">
              
              {/* 1. Page Header */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-2">
                <div>
                  <div className="text-xs font-bold text-[#c4a35a] uppercase tracking-wider mb-1">📍 DESTINATION MANAGEMENT</div>
                  <h1 className="text-3xl font-bold text-[#1a3d2b] tracking-tight">Destinations</h1>
                  <p className="text-[#5a4538] font-medium mt-1 max-w-xl">
                    Manage tourism destinations, geographic locations, categories, sustainability data, and public visibility.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                  <button className="bg-white border border-[#ebe4d6] text-[#1a3d2b] font-bold px-4 py-2 rounded-xl text-sm shadow-sm hover:bg-[#faf8f4] transition-colors">Import Data</button>
                  <button className="bg-white border border-[#ebe4d6] text-[#1a3d2b] font-bold px-4 py-2 rounded-xl text-sm shadow-sm hover:bg-[#faf8f4] transition-colors">Export</button>
                  <button onClick={() => setViewState('add')} className="bg-[#1a3d2b] hover:bg-[#245c3a] text-white font-bold px-5 py-2.5 rounded-xl shadow transition-colors text-sm whitespace-nowrap">
                    + Add Destination
                  </button>
                </div>
              </div>

              {/* 2. Destination Overview */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { l: 'Total Destinations', i: '📍', v: destinations.length },
                  { l: 'Published', i: '🟢', v: destinations.filter(d => d.is_published === true).length },
                  { l: 'Drafts', i: '🟡', v: destinations.filter(d => !d.is_published).length },
                  { l: 'Pending Review', i: '🟠', v: 0 }
                ].map(stat => (
                  <div key={stat.l} className="bg-white rounded-2xl p-5 border border-[#ebe4d6] shadow-sm">
                    <div className="text-lg mb-2">{stat.i}</div>
                    <div className="text-2xl font-bold text-[#1a3d2b] mb-1">{stat.v}</div>
                    <div className="text-xs font-bold text-[#5a4538] uppercase tracking-wider">{stat.l}</div>
                  </div>
                ))}
              </div>

              {/* 3. Destination Search & Filters */}
              <div className="bg-white rounded-2xl p-5 border border-[#ebe4d6] shadow-sm flex flex-col xl:flex-row gap-4 items-end">
                <div className="w-full xl:w-1/3">
                  <label className="block text-xs font-bold text-[#5a4538] uppercase tracking-wider mb-2">Search</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
                    <input 
                      type="text" 
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      placeholder="Search destination..." 
                      className="w-full bg-[#faf8f4] border border-[#ebe4d6] rounded-xl pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:border-[#245c3a]/50 font-medium" 
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full xl:w-2/3">
                  <div>
                    <label className="block text-xs font-bold text-[#5a4538] uppercase tracking-wider mb-2">Category</label>
                    <select 
                      value={filterCategory}
                      onChange={e => setFilterCategory(e.target.value)}
                      className="w-full bg-[#faf8f4] border border-[#ebe4d6] rounded-xl px-3 py-2.5 text-sm font-medium focus:outline-none focus:border-[#245c3a]/50"
                    >
                      <option>All Categories</option>
                      <option>Waterfall</option>
                      <option>Wildlife</option>
                      <option>Heritage</option>
                      <option>Nature</option>
                      <option>Adventure</option>
                      <option>Culture</option>
                      <option>Eco Tourism</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#5a4538] uppercase tracking-wider mb-2">District</label>
                    <select 
                      value={filterDistrict}
                      onChange={e => setFilterDistrict(e.target.value)}
                      className="w-full bg-[#faf8f4] border border-[#ebe4d6] rounded-xl px-3 py-2.5 text-sm font-medium focus:outline-none focus:border-[#245c3a]/50"
                    >
                      <option>All Districts</option>
                      <option>Ranchi</option>
                      <option>Latehar</option>
                      <option>Khunti</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#5a4538] uppercase tracking-wider mb-2">Status</label>
                    <select 
                      value={filterStatus}
                      onChange={e => setFilterStatus(e.target.value)}
                      className="w-full bg-[#faf8f4] border border-[#ebe4d6] rounded-xl px-3 py-2.5 text-sm font-medium focus:outline-none focus:border-[#245c3a]/50"
                    >
                      <option>All Status</option>
                      <option>Published</option>
                      <option>Draft</option>
                      <option>Pending</option>
                      <option>Rejected</option>
                    </select>
                  </div>
                  <div className="flex flex-col justify-end">
                    <button 
                      onClick={() => { setSearchQuery(''); setFilterCategory('All Categories'); setFilterDistrict('All Districts'); setFilterStatus('All Status'); }}
                      className="w-full bg-white border border-[#ebe4d6] text-[#5a4538] font-bold py-2.5 rounded-xl text-sm shadow-sm hover:bg-gray-50 transition-colors"
                    >
                      Reset Filters
                    </button>
                  </div>
                </div>
              </div>

              {/* 4. Destination Table */}
              <div className="bg-white rounded-2xl border border-[#ebe4d6] shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-[#faf8f4] text-[#5a4538] font-bold text-xs uppercase tracking-wider border-b border-[#ebe4d6]">
                      <tr>
                        <th className="px-6 py-4">Image</th>
                        <th className="px-6 py-4">Destination</th>
                        <th className="px-6 py-4">Category</th>
                        <th className="px-6 py-4">District</th>
                        <th className="px-6 py-4">Eco Score</th>
                        <th className="px-6 py-4">Rating</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Updated</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#ebe4d6] font-medium text-[#1a3d2b]">
                      {loading ? (
                        <tr><td colSpan={9} className="px-6 py-4 text-center">Loading...</td></tr>
                      ) : filteredDestinations.length === 0 ? (
                        <tr><td colSpan={9} className="px-6 py-4 text-center">No destinations found.</td></tr>
                      ) : filteredDestinations.map((row, i) => (
                        <tr key={i} className="hover:bg-[#faf8f4] transition-colors group">
                          <td className="px-6 py-3">
                            {row.image_url || row.admin_image_url ? (
                              <img src={row.image_url || row.admin_image_url} alt={row.name} className="w-10 h-10 rounded-lg object-cover" />
                            ) : (
                              <div className="w-10 h-10 rounded-lg bg-gray-100 border border-[#ebe4d6] flex items-center justify-center text-gray-400">📷</div>
                            )}
                          </td>
                          <td className="px-6 py-3 font-bold text-base">{row.name}</td>
                          <td className="px-6 py-3 text-[#5a4538]">{row.category || '-'}</td>
                          <td className="px-6 py-3 text-[#5a4538]">{row.district || '-'}</td>
                          <td className="px-6 py-3 text-emerald-700 font-bold">—</td>
                          <td className="px-6 py-3 text-[#c4a35a] font-bold">—</td>
                          <td className="px-6 py-3">
                            <span className={`px-2.5 py-1 rounded text-xs font-bold ${row.is_published ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                              {row.is_published ? 'PUBLISHED' : 'DRAFT'}
                            </span>
                          </td>
                          <td className="px-6 py-3 text-[#5a4538] text-xs">{row.created_at ? new Date(row.created_at).toLocaleDateString() : '-'}</td>
                          <td className="px-6 py-3 text-right">
                            <div className="flex items-center justify-end gap-3 text-sm font-bold text-[#5a4538]">
                              <button onClick={() => window.open(`/destination?id=${row.id}`, '_blank')} className="hover:text-blue-600">View</button>
                              <button onClick={() => handleEdit(row)} className="hover:text-[#1a3d2b]">Edit</button>
                              <button onClick={() => handlePublish(row.id, row.is_published || false)} className={row.is_published ? "text-amber-600 hover:underline" : "text-emerald-600 hover:underline"}>
                                {row.is_published ? 'Unpublish' : 'Publish'}
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                <div className="p-4 border-t border-[#ebe4d6] flex items-center justify-between text-sm font-semibold text-[#5a4538] bg-[#faf8f4]">
                  <div>Showing 1 to 4 of 342 entries</div>
                  <div className="flex gap-1">
                    <button className="px-3 py-1 bg-white border border-[#ebe4d6] rounded shadow-sm text-gray-400 cursor-not-allowed">Previous</button>
                    <button className="px-3 py-1 bg-[#1a3d2b] text-white rounded shadow-sm">1</button>
                    <button className="px-3 py-1 bg-white border border-[#ebe4d6] rounded shadow-sm hover:bg-gray-50">2</button>
                    <button className="px-3 py-1 bg-white border border-[#ebe4d6] rounded shadow-sm hover:bg-gray-50">3</button>
                    <button className="px-3 py-1 bg-white border border-[#ebe4d6] rounded shadow-sm hover:bg-gray-50">Next</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {(viewState === 'add' || viewState === 'edit') && (
            <div className="max-w-[1000px] mx-auto space-y-8 animate-in fade-in duration-300 pb-20">
              
              <div className="flex items-center gap-4 mb-2">
                <button onClick={() => setViewState('list')} className="w-10 h-10 bg-white border border-[#ebe4d6] rounded-xl flex items-center justify-center text-xl shadow-sm hover:bg-gray-50 transition-colors text-[#5a4538]">←</button>
                <h1 className="text-3xl font-bold text-[#1a3d2b] tracking-tight">{viewState === 'edit' ? 'Edit Destination' : 'Add New Destination'}</h1>
              </div>

              {/* 6. Basic Information */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#ebe4d6] shadow-sm">
                <h2 className="text-xl font-bold text-[#1a3d2b] mb-6">Basic Information</h2>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-[#5a4538] uppercase tracking-wider mb-2">Destination Name</label>
                      <input 
                        type="text" 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        placeholder="Enter destination name" 
                        className="w-full bg-[#faf8f4] border border-[#ebe4d6] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#245c3a]/50 font-semibold" 
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#5a4538] uppercase tracking-wider mb-2">Category</label>
                      <select 
                        value={formData.category}
                        onChange={(e) => setFormData({...formData, category: e.target.value})}
                        className="w-full bg-[#faf8f4] border border-[#ebe4d6] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#245c3a]/50 font-semibold">
                        <option value="" disabled>Select category...</option>
                        <option value="Waterfall">Waterfall</option>
                        <option value="Wildlife">Wildlife</option>
                        <option value="Heritage">Heritage</option>
                        <option value="Nature">Nature</option>
                        <option value="Adventure">Adventure</option>
                        <option value="Culture">Culture</option>
                        <option value="Eco Tourism">Eco Tourism</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#5a4538] uppercase tracking-wider mb-2">District</label>
                      <select 
                        value={formData.district}
                        onChange={(e) => setFormData({...formData, district: e.target.value})}
                        className="w-full bg-[#faf8f4] border border-[#ebe4d6] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#245c3a]/50 font-semibold">
                        <option value="" disabled>Select district...</option>
                        <option value="Ranchi">Ranchi</option>
                        <option value="Latehar">Latehar</option>
                        <option value="Khunti">Khunti</option>
                        <option value="East Singhbhum">East Singhbhum</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#5a4538] uppercase tracking-wider mb-2">Description</label>
                    <textarea 
                      rows={4} 
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      placeholder="Write a compelling description for this destination..." 
                      className="w-full bg-[#faf8f4] border border-[#ebe4d6] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#245c3a]/50 font-medium resize-none"
                    ></textarea>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#5a4538] uppercase tracking-wider mb-2 flex justify-between">
                      <span>Full Description</span>
                      <span className="text-gray-400">Rich Text Format</span>
                    </label>
                    <div className="border border-[#ebe4d6] rounded-xl overflow-hidden">
                      <div className="bg-[#faf8f4] border-b border-[#ebe4d6] p-2 flex gap-2 text-gray-500 text-sm">
                        <button className="px-2 py-1 hover:bg-gray-200 rounded font-bold">B</button>
                        <button className="px-2 py-1 hover:bg-gray-200 rounded italic">I</button>
                        <button className="px-2 py-1 hover:bg-gray-200 rounded underline">U</button>
                        <div className="w-px h-6 bg-gray-300 mx-1"></div>
                        <button className="px-2 py-1 hover:bg-gray-200 rounded">🔗</button>
                        <button className="px-2 py-1 hover:bg-gray-200 rounded">📷</button>
                      </div>
                      <textarea rows={6} className="w-full p-4 text-sm focus:outline-none font-medium resize-y" placeholder="Write comprehensive details about the destination..."></textarea>
                    </div>
                  </div>
                </div>
              </div>

              {/* Location Section */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#ebe4d6] shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-bold text-[#1a3d2b] flex items-center gap-2">📍 Location</h2>
                    <p className="text-[#5a4538] text-sm font-medium mt-1">Enter coordinates manually or select a precise location on the map.</p>
                  </div>
                  <button type="button" onClick={() => setFormData(prev => ({...prev, latitude: '', longitude: ''}))} className="text-xs font-bold text-red-600 hover:text-red-800 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition-colors">
                    Clear Location
                  </button>
                </div>
                
                <div className="space-y-6">
                  {/* Location Search */}
                  <div className="relative">
                    <label className="block text-xs font-bold text-[#5a4538] uppercase tracking-wider mb-2">Search Location</label>
                    <div className="relative">
                      <input 
                        type="text" 
                        value={locationSearchQuery}
                        onChange={(e) => setLocationSearchQuery(e.target.value)}
                        placeholder="Search address, landmark, city..." 
                        className="w-full bg-white border border-[#ebe4d6] rounded-xl pl-10 pr-10 py-3 text-sm focus:outline-none focus:border-[#245c3a]/50 font-semibold shadow-sm"
                      />
                      <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</div>
                      {locationSearchQuery && (
                        <button type="button" onClick={handleClearSearch} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                          ✕
                        </button>
                      )}
                    </div>
                    {isSearching && <div className="absolute w-full mt-1 text-xs text-emerald-600 font-bold px-2">Searching locations...</div>}
                    {searchError && <div className="absolute w-full mt-1 text-xs text-red-500 font-bold px-2">{searchError}</div>}
                    
                    {searchResults.length > 0 && (
                      <div className="absolute z-10 w-full mt-2 bg-white border border-[#ebe4d6] rounded-xl shadow-lg max-h-60 overflow-y-auto">
                        {searchResults.map((result, idx) => (
                          <button 
                            key={idx}
                            type="button"
                            onClick={() => handleSelectSearchResult(result)}
                            className="w-full text-left px-4 py-3 hover:bg-[#faf8f4] border-b border-[#ebe4d6] last:border-0 transition-colors"
                          >
                            <div className="font-bold text-[#1a3d2b] text-sm truncate">{result.display_name.split(',')[0]}</div>
                            <div className="text-xs text-[#5a4538] truncate">{result.display_name}</div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-xs font-bold text-[#5a4538] uppercase tracking-wider mb-2">Latitude</label>
                        <input 
                          type="text" 
                          value={formData.latitude}
                          onChange={(e) => setFormData({...formData, latitude: e.target.value})}
                          placeholder="e.g. 23.3441" 
                          className="w-full bg-[#faf8f4] border border-[#ebe4d6] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#245c3a]/50 font-semibold font-mono" 
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-[#5a4538] uppercase tracking-wider mb-2">Longitude</label>
                        <input 
                          type="text" 
                          value={formData.longitude}
                          onChange={(e) => setFormData({...formData, longitude: e.target.value})}
                          placeholder="e.g. 85.3096" 
                          className="w-full bg-[#faf8f4] border border-[#ebe4d6] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#245c3a]/50 font-semibold font-mono" 
                        />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-xs font-bold text-[#5a4538] uppercase tracking-wider mb-2">Location Picker <span className="text-gray-400 font-normal normal-case">(Click map to set coordinates)</span></label>
                    <div className="h-[400px] border border-[#ebe4d6] rounded-xl overflow-hidden shadow-sm relative z-0">
                      <YatrenMap 
                        latitude={parseFloat(formData.latitude) || null}
                        longitude={parseFloat(formData.longitude) || null}
                        zoom={12}
                        fallbackOnMissing={false}
                        onMapClick={(lat, lng) => setFormData(prev => ({...prev, latitude: lat.toFixed(4), longitude: lng.toFixed(4)}))}
                        markers={(formData.latitude && formData.longitude && !isNaN(parseFloat(formData.latitude)) && !isNaN(parseFloat(formData.longitude))) ? [{
                          lat: parseFloat(formData.latitude),
                          lng: parseFloat(formData.longitude),
                          name: formData.name || 'Selected Location'
                        }] : []}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* 12. Destination Media */}
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#ebe4d6] shadow-sm">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-[#1a3d2b]">Destination Image</h2>
                    <button onClick={handleSearchImage} type="button" className="bg-[#1a3d2b] text-white px-4 py-2 text-xs rounded-lg shadow font-bold hover:bg-[#245c3a]">
                      Auto-Source Image
                    </button>
                  </div>
                  
                  {formData.admin_image_url || formData.image_url ? (
                    <div className="mb-6">
                      <div className="aspect-video bg-gray-200 rounded-xl relative overflow-hidden group border-2 border-emerald-500 mb-2">
                        <img src={formData.admin_image_url || formData.image_url} className="w-full h-full object-cover" alt="Preview" />
                        <div className="absolute top-0 left-0 bg-emerald-500 text-white text-[10px] font-bold px-2 py-1 rounded-br-lg">{formData.image_status}</div>
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                          <button onClick={() => setFormData({...formData, image_url: '', image_source: '', admin_image_url: ''})} type="button" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-red-500 hover:bg-red-50 text-lg shadow">🗑️</button>
                        </div>
                      </div>
                      <div className="text-xs font-semibold text-[#5a4538] flex justify-between items-center">
                        <span>Source: {formData.admin_image_url ? 'Admin Upload' : (formData.image_source || 'Unknown')}</span>
                        {formData.image_status !== 'VERIFIED' && (
                          <button onClick={handleVerifyImage} type="button" className="text-emerald-600 hover:underline">Mark as Verified</button>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="border-2 border-dashed border-[#ebe4d6] rounded-2xl p-8 flex flex-col items-center justify-center text-center bg-[#faf8f4] hover:bg-gray-50 transition-colors cursor-pointer mb-6">
                      <div className="text-4xl mb-3">📸</div>
                      <div className="font-bold text-[#1a3d2b] mb-1">No Image Found</div>
                      <div className="text-xs font-semibold text-[#5a4538] mb-4">Upload or Auto-Source</div>
                      <button type="button" onClick={handleCustomImage} className="bg-white border border-[#ebe4d6] text-[#1a3d2b] font-bold px-4 py-2 rounded-xl text-sm shadow-sm hover:bg-gray-50">Upload Custom Image</button>
                    </div>
                  )}
                </div>

                {/* 13. Eco Tourism Data */}
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#ebe4d6] shadow-sm">
                  <h2 className="text-xl font-bold text-[#1a3d2b] mb-2 flex items-center gap-2">🌿 Sustainability Information</h2>
                  <p className="text-[#5a4538] text-sm font-medium mb-6">Quantify the destination's environmental impact.</p>

                  <div className="bg-[#faf8f4] p-5 rounded-2xl border border-[#ebe4d6] mb-6">
                    <div className="flex justify-between items-end mb-4">
                      <div className="text-sm font-bold text-[#1a3d2b]">Overall Eco Score</div>
                      <div className="text-3xl font-bold text-emerald-600 leading-none">{ecoScore} <span className="text-sm text-[#5a4538] font-medium">/ 100</span></div>
                    </div>
                    
                    <input 
                      type="range" min="0" max="100" 
                      value={ecoScore} onChange={e => setEcoScore(parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-600 mb-6"
                    />

                    <div className="space-y-3">
                      {[
                        { l: 'Environmental Practices', v: 92 },
                        { l: 'Waste Management', v: 86 },
                        { l: 'Conservation', v: 94 },
                        { l: 'Community Participation', v: 95 },
                        { l: 'Sustainable Infrastructure', v: 88 }
                      ].map(m => (
                        <div key={m.l} className="flex justify-between items-center text-xs">
                          <span className="font-bold text-[#5a4538]">{m.l}</span>
                          <div className="flex items-center gap-2">
                            <div className="w-24 h-1.5 bg-gray-200 rounded-full overflow-hidden"><div className="h-full bg-emerald-500 rounded-full" style={{width: `${m.v}%`}}></div></div>
                            <span className="font-bold text-[#1a3d2b] w-4 text-right">{m.v}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <button className="w-full bg-white border border-emerald-200 text-emerald-700 font-bold py-3 rounded-xl text-sm shadow-sm hover:bg-emerald-50 transition-colors">
                    Save Eco Score
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* 14. Visitor Information */}
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#ebe4d6] shadow-sm">
                  <h2 className="text-xl font-bold text-[#1a3d2b] mb-6">Visitor Information</h2>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-[10px] font-bold text-[#5a4538] uppercase tracking-wider mb-1">Opening Hours</label>
                      <input 
                        type="text" 
                        value={formData.opening_hours}
                        onChange={e => setFormData({...formData, opening_hours: e.target.value})}
                        placeholder="e.g. 08:00 AM - 05:00 PM" 
                        className="w-full bg-[#faf8f4] border border-[#ebe4d6] rounded-xl px-3 py-2.5 text-sm focus:outline-none font-medium" 
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-[#5a4538] uppercase tracking-wider mb-1">Entry Fee (₹)</label>
                      <input 
                        type="text" 
                        value={formData.entry_fee}
                        onChange={e => setFormData({...formData, entry_fee: e.target.value})}
                        placeholder="e.g. Free or 50" 
                        className="w-full bg-[#faf8f4] border border-[#ebe4d6] rounded-xl px-3 py-2.5 text-sm focus:outline-none font-medium" 
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-[#5a4538] uppercase tracking-wider mb-1">Best Time</label>
                      <input 
                        type="text" 
                        value={formData.best_time_to_visit}
                        onChange={e => setFormData({...formData, best_time_to_visit: e.target.value})}
                        placeholder="e.g. Oct - Feb" 
                        className="w-full bg-[#faf8f4] border border-[#ebe4d6] rounded-xl px-3 py-2.5 text-sm focus:outline-none font-medium" 
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-4 pt-4 border-t border-[#ebe4d6]">
                    <div>
                      <label className="block text-[10px] font-bold text-[#5a4538] uppercase tracking-wider mb-2">Accessibility</label>
                      <select className="w-full bg-[#faf8f4] border border-[#ebe4d6] rounded-xl px-3 py-2.5 text-sm focus:outline-none font-medium">
                        <option>Unknown</option>
                        <option>Wheelchair Accessible</option>
                        <option>Partially Accessible</option>
                        <option>Not Accessible</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-[#5a4538] uppercase tracking-wider mb-2">Parking</label>
                      <select className="w-full bg-[#faf8f4] border border-[#ebe4d6] rounded-xl px-3 py-2.5 text-sm focus:outline-none font-medium">
                        <option>Unknown</option>
                        <option>Available</option>
                        <option>Not Available</option>
                      </select>
                    </div>
                  </div>
                  <p className="text-[10px] text-gray-400 font-bold mt-4 italic">* Leave fields blank if information is unavailable.</p>
                </div>

                <div className="space-y-8">
                  {/* 15. Nearby Facilities */}
                  <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#ebe4d6] shadow-sm">
                    <h2 className="text-xl font-bold text-[#1a3d2b] mb-4">Nearby Facilities</h2>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { i: '🏥', l: 'Hospital', active: true },
                        { i: '👮', l: 'Police', active: false },
                        { i: '🅿️', l: 'Parking', active: true },
                        { i: '🚻', l: 'Restroom', active: true },
                        { i: '🍛', l: 'Food', active: true },
                        { i: '🏨', l: 'Accommodation', active: false },
                        { i: '⛽', l: 'Fuel', active: false },
                        { i: '📶', l: 'Connectivity', active: true },
                      ].map(f => (
                        <button key={f.l} className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors flex items-center gap-1.5 ${f.active ? 'bg-[#1a3d2b] text-white border-[#1a3d2b]' : 'bg-white text-[#5a4538] border-[#ebe4d6] hover:bg-[#faf8f4]'}`}>
                          <span className="text-sm">{f.i}</span> {f.l}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 16. Related Content */}
                  <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#ebe4d6] shadow-sm">
                    <h2 className="text-xl font-bold text-[#1a3d2b] mb-4">Related Content</h2>
                    <div className="space-y-2">
                      {[
                        'Local Experiences', 'Eco Stays', 'Cultural Sites', 'Marketplace', 'Nearby Destinations'
                      ].map(c => (
                        <div key={c} className="flex justify-between items-center p-3 bg-[#faf8f4] border border-[#ebe4d6] rounded-xl cursor-pointer hover:bg-gray-50 transition-colors group">
                          <span className="text-sm font-bold text-[#1a3d2b]">{c}</span>
                          <span className="text-xs font-bold text-[#245c3a] group-hover:underline">Select +</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* 17. Publishing Controls & 18. Preview & 19. Audit */}
              <div className="bg-[#faf8f4] rounded-3xl p-6 sm:p-8 border border-[#ebe4d6] shadow-sm flex flex-col lg:flex-row gap-8 items-start">
                
                <div className="w-full lg:w-1/2 space-y-6">
                  <h2 className="text-xl font-bold text-[#1a3d2b]">Publishing</h2>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-[#5a4538] uppercase tracking-wider mb-2">Status</label>
                      <select className="w-full bg-white border border-[#ebe4d6] rounded-xl px-4 py-3 text-sm focus:outline-none font-bold text-[#1a3d2b]">
                        <option>Draft</option>
                        <option>Pending Review</option>
                        <option>Published</option>
                        <option>Unpublished</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-[#5a4538] uppercase tracking-wider mb-2">Visibility</label>
                      <select className="w-full bg-white border border-[#ebe4d6] rounded-xl px-4 py-3 text-sm focus:outline-none font-bold text-[#1a3d2b]">
                        <option>Public</option>
                        <option>Private</option>
                      </select>
                    </div>
                  </div>

                  <div className="bg-white p-4 rounded-xl border border-[#ebe4d6]">
                    <div className="text-xs font-bold text-[#5a4538] uppercase tracking-wider mb-3">Validation Checklist</div>
                    <ul className="space-y-2 text-sm font-bold text-[#1a3d2b]">
                      <li className="flex items-center gap-2"><span className="text-emerald-500">✓</span> Basic information</li>
                      <li className="flex items-center gap-2"><span className="text-emerald-500">✓</span> Location</li>
                      <li className="flex items-center gap-2"><span className="text-emerald-500">✓</span> Cover image</li>
                      <li className="flex items-center gap-2"><span className="text-emerald-500">✓</span> Category</li>
                      <li className="flex items-center gap-2 text-gray-400"><span>○</span> Required metadata</li>
                      <li className="flex items-center gap-2 text-gray-400"><span>○</span> Content review</li>
                    </ul>
                  </div>
                </div>

                <div className="w-full lg:w-1/2 flex flex-col justify-between h-full">
                  
                  {/* 19. Audit Information */}
                  <div className="bg-white p-4 rounded-xl border border-[#ebe4d6] mb-6">
                    <div className="text-[10px] font-bold text-[#5a4538] uppercase tracking-wider mb-2 border-b border-[#ebe4d6] pb-1">Record Information</div>
                    <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs">
                      <div className="text-gray-500 font-semibold">Created By</div><div className="font-bold text-[#1a3d2b] text-right">Admin</div>
                      <div className="text-gray-500 font-semibold">Created On</div><div className="font-bold text-[#1a3d2b] text-right">Today, 10:42 AM</div>
                      <div className="text-gray-500 font-semibold">Last Updated</div><div className="font-bold text-[#1a3d2b] text-right">-</div>
                      <div className="text-gray-500 font-semibold">Last Updated By</div><div className="font-bold text-[#1a3d2b] text-right">-</div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 mt-auto">
                    <button onClick={() => setViewState('list')} className="flex-1 bg-white text-[#1a3d2b] border border-[#ebe4d6] font-bold py-3 rounded-xl shadow-sm hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                      Cancel
                    </button>
                    <button 
                      onClick={handleCreate} 
                      disabled={isSaving}
                      className="flex-1 bg-[#1a3d2b] text-white font-bold py-3 rounded-xl shadow hover:bg-[#245c3a] transition-colors disabled:opacity-50"
                    >
                      {isSaving ? 'Saving...' : (viewState === 'edit' ? 'Update Destination' : 'Save as Draft')}
                    </button>
                  </div>
                </div>
              </div>

              {/* 20. Delete / Archive */}
              {viewState === 'edit' && editingId && (
                <div className="flex justify-center gap-6 pt-10 pb-6">
                  <button className="text-sm font-bold text-gray-500 hover:text-gray-700 transition-colors">Archive Destination</button>
                  <button 
                    className="text-sm font-bold text-red-500 hover:text-red-700 transition-colors" 
                    onClick={() => handleDelete(editingId)}
                  >
                    Delete Destination
                  </button>
                </div>
              )}

            </div>
          )}

        </main>
      </div>
    </div>
  )
}
