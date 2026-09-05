import { useState, useEffect } from 'react'
import { api } from '../../lib/api'
import { MapCanvas } from '../gis/MapCanvas'

export interface AdminEcoStaysPageProps {
  onNavigate: (href: string) => void
}

type TabId = 'overview' | 'properties' | 'hosts' | 'rooms' | 'availability' | 'verification' | 'bookings' | 'reviews' | 'analytics'

export function AdminEcoStaysPage({ onNavigate }: AdminEcoStaysPageProps) {
  const [activeTab, setActiveTab] = useState<TabId>('properties')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [viewState, setViewState] = useState<'list'|'form'>('list')
  const [editingStay, setEditingStay] = useState<any>(null)
  
  const [stays, setStays] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState({text:'', type:''})
  const [searchQuery, setSearchQuery] = useState('')

  const [formData, setFormData] = useState({
    name: '', description: '', category: 'Eco Stay',
    district: '', latitude: '', longitude: '', price: '',
    capacity: 2, status: 'PUBLISHED', amenities: '',
    media_url: '', rating: 4.5, ecoScore: 88
  })

  const fetchStays = async () => {
    setLoading(true)
    try {
      const data = await api.get('/ecostays')
      setStays(data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStays()
  }, [])

  const openForm = (stay: any = null) => {
    setSaveMessage({text:'', type:''})
    if (stay) {
      setEditingStay(stay)
      setFormData({
        name: stay.name || '',
        description: stay.description || '',
        category: stay.seo_metadata?.category || 'Eco Stay',
        district: stay.location || '',
        latitude: stay.latitude?.toString() || '',
        longitude: stay.longitude?.toString() || '',
        price: stay.price?.toString() || '',
        capacity: stay.capacity || 2,
        status: stay.status || 'PUBLISHED',
        amenities: stay.amenities?.join(', ') || '',
        media_url: stay.media?.[0]?.url || stay.media?.[0] || '',
        rating: stay.seo_metadata?.rating || 4.5,
        ecoScore: stay.seo_metadata?.ecoScore || 88
      })
    } else {
      setEditingStay(null)
      setFormData({
        name: '', description: '', category: 'Eco Stay',
        district: '', latitude: '', longitude: '', price: '',
        capacity: 2, status: 'PUBLISHED', amenities: '',
        media_url: '', rating: 4.5, ecoScore: 88
      })
    }
    setViewState('form')
  }

  const handleSave = async () => {
    setIsSaving(true)
    setSaveMessage({text: 'Saving...', type: 'info'})
    try {
      const payload = {
        name: formData.name,
        description: formData.description,
        location: formData.district,
        latitude: parseFloat(formData.latitude) || 0,
        longitude: parseFloat(formData.longitude) || 0,
        price: parseFloat(formData.price) || 0,
        capacity: parseInt(formData.capacity as any) || 2,
        status: formData.status,
        amenities: formData.amenities.split(',').map(s => s.trim()).filter(Boolean),
        media: formData.media_url ? [{ url: formData.media_url }] : [],
        seo_metadata: {
          category: formData.category,
          rating: parseFloat(formData.rating as any) || 4.5,
          ecoScore: parseInt(formData.ecoScore as any) || 88
        }
      }
      
      if (editingStay) {
        await api.put(`/ecostays/${editingStay.id}`, payload)
        setSaveMessage({text: 'Stay updated successfully', type: 'success'})
      } else {
        await api.post('/ecostays', payload)
        setSaveMessage({text: 'Stay created successfully', type: 'success'})
      }
      fetchStays()
      setTimeout(() => setViewState('list'), 1500)
    } catch (err: any) {
      setSaveMessage({text: err.message || 'Unable to save stay', type: 'error'})
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!editingStay) return
    if (!confirm('Are you sure you want to delete this stay? Dependent bookings may be affected.')) return
    setIsSaving(true)
    try {
      await api.delete(`/ecostays/${editingStay.id}`)
      fetchStays()
      setViewState('list')
    } catch (err: any) {
      alert(err.message || 'Unable to delete')
    } finally {
      setIsSaving(false)
    }
  }

  const filteredStays = stays.filter(stay => {
    if (!searchQuery) return true
    const q = searchQuery.toLowerCase()
    return (stay.name?.toLowerCase().includes(q) || stay.location?.toLowerCase().includes(q))
  })

  const TABS = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊', route: '/admin' },
    { id: 'destinations', label: 'Destinations', icon: '🗺️', route: '/admin-destinations' },
    { id: 'eco', label: 'Eco Tourism', icon: '🌿', route: '/admin-eco' },
    { id: 'culture', label: 'Culture & Heritage', icon: '🏺', route: '/admin-culture' },
    { id: 'experiences', label: 'Experiences', icon: '🏘️', route: '/admin-experiences' },
    { id: 'marketplace', label: 'Marketplace', icon: '🛍️', route: '/admin-marketplace' },
    { id: 'stays', label: 'Eco Stays', icon: '🏡', route: '/admin-eco-stays' },
  ]

  const OP_TABS = [
    { id: 'bookings', label: 'Bookings', icon: '📅', route: '/admin-bookings' },
    { id: 'users', label: 'Users', icon: '👥', route: '/admin-users' },
    { id: 'notifications', label: 'Notifications', icon: '🔔', route: '/admin-notifications' },
    { id: 'sos', label: 'SOS / Emergency', icon: '🚨', route: '/admin-sos' },
    { id: 'reviews', label: 'Reviews & Moderation', icon: '⭐', route: '/admin-reviews' },
  ]

  const ANALYTICS_TABS = [
    { id: 'analytics', label: 'Analytics', icon: '📈', route: '/admin-analytics' },
    { id: 'ai', label: 'AI Intelligence', icon: '🤖', route: '/admin-ai' },
  ]
  
  const SYS_TABS = [
    { id: 'settings', label: 'Settings', icon: '⚙️', route: '/admin-settings' },
  ]

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col md:flex-row font-sans">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed md:sticky top-0 left-0 h-screen w-64 bg-green-950 text-stone-300 flex flex-col z-50 transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'} overflow-y-auto`}>
        <div className="p-6">
          <div className="flex items-center gap-2 text-white text-xl font-serif mb-8">
            <span className="text-2xl">🌿</span>
            <span>YATREN</span>
          </div>

          <div className="space-y-6">
            <div>
              <div className="text-xs font-bold text-green-700/50 uppercase tracking-wider mb-3 px-3">MAIN</div>
              <div className="space-y-1">
                {TABS.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      onNavigate(tab.route)
                      setSidebarOpen(false)
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                      tab.id === 'stays'
                        ? 'bg-green-900/50 text-white font-medium'
                        : 'hover:bg-green-900/30 hover:text-white'
                    }`}
                  >
                    <span className="text-lg">{tab.icon}</span>
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-bold text-green-700/50 uppercase tracking-wider mb-3 px-3">OPERATIONS</div>
              <div className="space-y-1">
                {OP_TABS.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      onNavigate(tab.route)
                      setSidebarOpen(false)
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors hover:bg-green-900/30 hover:text-white`}
                  >
                    <span className="text-lg">{tab.icon}</span>
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-bold text-green-700/50 uppercase tracking-wider mb-3 px-3">ANALYTICS</div>
              <div className="space-y-1">
                {ANALYTICS_TABS.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      onNavigate(tab.route)
                      setSidebarOpen(false)
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors hover:bg-green-900/30 hover:text-white`}
                  >
                    <span className="text-lg">{tab.icon}</span>
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <div className="text-xs font-bold text-green-700/50 uppercase tracking-wider mb-3 px-3">SYSTEM</div>
              <div className="space-y-1">
                {SYS_TABS.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      onNavigate(tab.route)
                      setSidebarOpen(false)
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors hover:bg-green-900/30 hover:text-white`}
                  >
                    <span className="text-lg">{tab.icon}</span>
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-stone-200 p-4 md:p-6 sticky top-0 z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <button 
                className="md:hidden p-2 -ml-2 text-stone-600 hover:bg-stone-100 rounded-lg"
                onClick={() => setSidebarOpen(true)}
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <div>
                <h1 className="text-2xl font-serif text-green-950">Eco Stay Management</h1>
                <p className="text-stone-500 text-sm mt-1">Manage verified homestays, eco lodges, rooms, availability, and sustainability information.</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 border border-stone-200 hover:bg-stone-50 text-stone-700 font-medium rounded-lg text-sm transition-colors">
                Refresh
              </button>
              <button className="px-4 py-2 border border-stone-200 hover:bg-stone-50 text-stone-700 font-medium rounded-lg text-sm transition-colors">
                Export
              </button>
              <button onClick={() => openForm()} className="px-4 py-2 bg-green-700 hover:bg-green-800 text-white font-medium rounded-lg text-sm transition-colors shadow-sm flex items-center gap-2">
                <span>+</span> Add Eco Stay
              </button>
            </div>
          </div>

          {/* Nav Tabs */}
          <div className="mt-6 -mb-6 overflow-x-auto hide-scrollbar">
            <div className="flex gap-6 border-b border-stone-200 min-w-max px-2">
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'properties', label: 'Properties' },
                { id: 'hosts', label: 'Hosts' },
                { id: 'rooms', label: 'Rooms' },
                { id: 'availability', label: 'Availability' },
                { id: 'verification', label: 'Verification' },
                { id: 'bookings', label: 'Bookings' },
                { id: 'reviews', label: 'Reviews' },
                { id: 'analytics', label: 'Analytics' },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as TabId)}
                  className={`pb-3 text-sm font-medium transition-colors relative whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'text-green-700'
                      : 'text-stone-500 hover:text-stone-800'
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-green-700 rounded-t-full"></span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            
            {/* KPIs */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
                <span className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">🏡 Total Properties</span>
                <span className="text-2xl font-serif text-green-950">126</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
                <span className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">🟢 Active</span>
                <span className="text-2xl font-serif text-green-950">112</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-yellow-200 shadow-sm flex flex-col justify-between bg-yellow-50/50">
                <span className="text-yellow-700 text-xs font-medium uppercase tracking-wider mb-1">🟡 Pending</span>
                <span className="text-2xl font-serif text-yellow-900">8</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-red-200 shadow-sm flex flex-col justify-between bg-red-50/50">
                <span className="text-red-700 text-xs font-medium uppercase tracking-wider mb-1">🔴 Suspended</span>
                <span className="text-2xl font-serif text-red-900">3</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
                <span className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">🛏️ Available Rooms</span>
                <span className="text-2xl font-serif text-green-950">284</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
                <span className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">⭐ Average Rating</span>
                <span className="text-2xl font-serif text-green-950">4.8</span>
              </div>
            </div>

            {/* Properties Tab */}
            {activeTab === 'properties' && (
              <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden flex flex-col">
                {/* Search & Filters */}
                <div className="p-4 border-b border-stone-200 flex flex-col md:flex-row gap-4 items-center bg-stone-50/50">
                  <div className="relative flex-1 w-full">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400">🔍</span>
                    <input 
                      type="text" 
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      placeholder="Property name, host, district, ID..." 
                      className="w-full pl-10 pr-4 py-2 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-green-600/20 focus:border-green-600 text-sm"
                    />
                  </div>
                  <div className="flex gap-2 w-full md:w-auto overflow-x-auto hide-scrollbar pb-2 md:pb-0">
                    <select className="px-3 py-2 bg-white border border-stone-200 rounded-lg text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-green-600/20">
                      <option>Property Type</option>
                      <option>Homestay</option>
                      <option>Eco Lodge</option>
                      <option>Nature Resort</option>
                      <option>Farm Stay</option>
                      <option>Community Stay</option>
                    </select>
                    <select className="px-3 py-2 bg-white border border-stone-200 rounded-lg text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-green-600/20">
                      <option>Status</option>
                      <option>Active</option>
                      <option>Draft</option>
                      <option>Pending Review</option>
                      <option>Suspended</option>
                      <option>Archived</option>
                    </select>
                    <select className="px-3 py-2 bg-white border border-stone-200 rounded-lg text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-green-600/20">
                      <option>Verification</option>
                      <option>Verified</option>
                      <option>Pending</option>
                      <option>Expired</option>
                    </select>
                    <select className="px-3 py-2 bg-white border border-stone-200 rounded-lg text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-green-600/20">
                      <option>Eco Score</option>
                      <option>90–100</option>
                      <option>80–89</option>
                      <option>70–79</option>
                      <option>Below 70</option>
                    </select>
                    <select className="px-3 py-2 bg-white border border-stone-200 rounded-lg text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-green-600/20">
                      <option>District</option>
                      <option>Latehar</option>
                      <option>Netarhat</option>
                    </select>
                    <button className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium rounded-lg text-sm transition-colors whitespace-nowrap">
                      Apply Filters
                    </button>
                  </div>
                </div>

                {/* Content Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-stone-100 text-stone-500 font-medium">
                      <tr>
                        <th className="px-4 py-3">Property</th>
                        <th className="px-4 py-3">Host</th>
                        <th className="px-4 py-3">Location</th>
                        <th className="px-4 py-3 text-right">Rooms</th>
                        <th className="px-4 py-3 text-right">Eco Score</th>
                        <th className="px-4 py-3 text-right">Rating</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3">Verification</th>
                        <th className="px-4 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200 text-stone-700">
                      {loading ? (
                        <tr><td colSpan={9} className="text-center py-8">Loading stays...</td></tr>
                      ) : filteredStays.map(stay => (
                        <tr key={stay.id} className="hover:bg-stone-50 transition-colors">
                          <td className="px-4 py-3 font-medium text-stone-900 cursor-pointer hover:text-green-700" onClick={() => openForm(stay)}>{stay.name}</td>
                          <td className="px-4 py-3 text-stone-500">{stay.host_id ? 'Host Assigned' : 'No Host'}</td>
                          <td className="px-4 py-3">{stay.location}</td>
                          <td className="px-4 py-3 text-right">{stay.capacity}</td>
                          <td className="px-4 py-3 text-right font-bold text-green-700">{stay.seo_metadata?.ecoScore || '-'}</td>
                          <td className="px-4 py-3 text-right">⭐ {stay.seo_metadata?.rating || '-'}</td>
                          <td className="px-4 py-3">
                            <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium border ${stay.status === 'PUBLISHED' ? 'bg-green-50 text-green-700 border-green-200/50' : 'bg-stone-50 text-stone-600 border-stone-200'}`}>
                              <span className={`w-1.5 h-1.5 rounded-full ${stay.status === 'PUBLISHED' ? 'bg-green-500' : 'bg-stone-400'}`}></span> {stay.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-stone-600">₹{stay.price}</td>
                          <td className="px-4 py-3 text-right">
                            <div className="flex justify-end gap-2">
                              <button className="text-green-700 hover:text-green-800 font-medium text-xs px-2 py-1 bg-green-50 rounded border border-green-200" onClick={() => openForm(stay)}>Edit</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Other Tabs Placeholder */}
            {['hosts', 'rooms', 'availability', 'verification', 'bookings', 'reviews', 'analytics', 'overview'].includes(activeTab) && (
              <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden p-12 text-center text-stone-500">
                <div className="text-stone-400 mb-2">Detailed {activeTab} view requires additional components.</div>
                <button 
                  onClick={() => setActiveTab('properties')}
                  className="px-4 py-2 mt-4 bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium rounded-lg text-sm transition-colors"
                >
                  Return to Properties
                </button>
              </div>
            )}
            
          </div>
        </div>
      </main>

      {/* Add Eco Stay Drawer */}
      {viewState === 'form' && (
        <>
          <div className="fixed inset-0 bg-black/30 z-50 transition-opacity" onClick={() => setViewState('list')} />
          <div className="fixed inset-y-0 right-0 w-full md:w-[700px] bg-white z-50 shadow-2xl flex flex-col transform transition-transform duration-300">
            <div className="px-6 py-4 border-b border-stone-200 flex justify-between items-center bg-stone-50">
              <div>
                <h2 className="text-2xl font-serif text-stone-800">{editingStay ? "Edit Eco Stay" : "Add Eco Stay"}</h2>
                <p className="text-sm text-stone-500">Register a new sustainable accommodation property.</p>
              </div>
              <button onClick={() => setViewState('list')} className="text-stone-400 hover:text-stone-600 text-2xl font-light">&times;</button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              {/* Basic Details */}
              <section className="space-y-4">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider border-b border-stone-200 pb-2">Property Details</h3>
                <div className="space-y-4 text-sm">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-medium text-stone-700 mb-1">Property Name</label>
                      <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20" />
                    </div>
                    <div>
                      <label className="block font-medium text-stone-700 mb-1">Property Type</label>
                      <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20 bg-white">
                        <option>Homestay</option>
                        <option>Eco Lodge</option>
                        <option>Nature Resort</option>
                        <option>Farm Stay</option>
                        <option>Community Stay</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block font-medium text-stone-700 mb-1">Host</label>
                    <select className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20 bg-white">
                      <option>Select Verified Host...</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-medium text-stone-700 mb-1">Description</label>
                    <textarea rows={3} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} placeholder="About this stay..." className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20"></textarea>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-medium text-stone-700 mb-1">Check-in Time</label>
                      <input type="time" defaultValue="14:00" className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20" />
                    </div>
                    <div>
                      <label className="block font-medium text-stone-700 mb-1">Check-out Time</label>
                      <input type="time" defaultValue="11:00" className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20" />
                    </div>
                  </div>
                </div>
              </section>

              {/* Location & Map */}
              <section className="space-y-4">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider border-b border-stone-200 pb-2">Location & GIS Editor</h3>
                <div className="space-y-4 text-sm">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-medium text-stone-700 mb-1">Latitude</label>
                      <input type="text" value={formData.latitude} onChange={e => setFormData({...formData, latitude: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20" />
                    </div>
                    <div>
                      <label className="block font-medium text-stone-700 mb-1">Longitude</label>
                      <input type="text" value={formData.longitude} onChange={e => setFormData({...formData, longitude: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20" />
                    </div>
                  </div>
                  
                  <div className="rounded-lg h-64 border border-stone-200 overflow-hidden relative">
                    <MapCanvas 
                      layer="satellite"
                      selectMode={true}
                      onMapClick={(lat, lng) => setFormData({...formData, latitude: lat.toString(), longitude: lng.toString()})}
                      selectedLocation={formData.latitude && formData.longitude && !isNaN(parseFloat(formData.latitude)) && !isNaN(parseFloat(formData.longitude)) ? { name: 'Selected Point', location: '', lat: parseFloat(formData.latitude), lng: parseFloat(formData.longitude), confirmed: true } : null}
                    />
                    <div className="absolute top-2 right-2 bg-stone-900/80 backdrop-blur text-white text-xs px-2 py-1 rounded font-medium z-[1000] pointer-events-none">
                      Click map to set location
                    </div>
                  </div>

                  <div>
                    <label className="block font-medium text-stone-700 mb-1">District / Location Name</label>
                    <input type="text" value={formData.district} onChange={e => setFormData({...formData, district: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20" />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-medium text-stone-700 mb-1">Price per Night (₹)</label>
                      <input type="number" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20" />
                    </div>
                    <div>
                      <label className="block font-medium text-stone-700 mb-1">Capacity (Guests)</label>
                      <input type="number" value={formData.capacity} onChange={e => setFormData({...formData, capacity: parseInt(e.target.value) || 2})} className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-medium text-stone-700 mb-1">Status</label>
                      <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20 bg-white">
                        <option value="PUBLISHED">Published</option>
                        <option value="DRAFT">Draft (Unpublished)</option>
                        <option value="ARCHIVED">Archived</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-medium text-stone-700 mb-1">Image URL</label>
                      <input type="text" value={formData.media_url} onChange={e => setFormData({...formData, media_url: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20" placeholder="https://..." />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block font-medium text-stone-700 mb-1">Amenities (Comma separated)</label>
                    <input type="text" value={formData.amenities} onChange={e => setFormData({...formData, amenities: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20" placeholder="WiFi, Parking, Hot Water" />
                  </div>
                </div>
              </section>

              {/* Sustainability Profile */}
              <section className="space-y-4">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider border-b border-stone-200 pb-2">Sustainability Profile</h3>
                <p className="text-xs text-stone-500 mb-2">Check practices that are actively implemented and verifiable.</p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="space-y-2">
                    <h4 className="font-bold text-stone-800">Energy</h4>
                    <label className="flex items-center gap-2"><input type="checkbox" className="rounded text-green-600" /> Solar Power</label>
                    <label className="flex items-center gap-2"><input type="checkbox" className="rounded text-green-600" /> Energy Efficient Lighting</label>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-bold text-stone-800">Water</h4>
                    <label className="flex items-center gap-2"><input type="checkbox" className="rounded text-green-600" /> Rainwater Harvesting</label>
                    <label className="flex items-center gap-2"><input type="checkbox" className="rounded text-green-600" /> Low-flow Fixtures</label>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-bold text-stone-800">Waste</h4>
                    <label className="flex items-center gap-2"><input type="checkbox" className="rounded text-green-600" /> Waste Segregation</label>
                    <label className="flex items-center gap-2"><input type="checkbox" className="rounded text-green-600" /> Composting</label>
                    <label className="flex items-center gap-2"><input type="checkbox" className="rounded text-green-600" /> No Single-Use Plastics</label>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-bold text-stone-800">Community</h4>
                    <label className="flex items-center gap-2"><input type="checkbox" className="rounded text-green-600" /> Local Employees</label>
                    <label className="flex items-center gap-2"><input type="checkbox" className="rounded text-green-600" /> Local Sourced Food</label>
                  </div>
                </div>
              </section>
            </div>
            
            <div className="p-4 border-t border-stone-200 bg-white flex justify-between items-center gap-3">
              <div>
                {editingStay && (
                  <button onClick={handleDelete} disabled={isSaving} className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-700 font-medium rounded-lg text-sm transition-colors shadow-sm border border-red-200">
                    Delete Stay
                  </button>
                )}
              </div>
              <div className="flex items-center gap-3">
                {saveMessage.text && <span className={`text-sm ${saveMessage.type === 'error' ? 'text-red-600' : 'text-green-600'}`}>{saveMessage.text}</span>}
                <button onClick={() => setViewState('list')} disabled={isSaving} className="px-4 py-2 border border-stone-200 hover:bg-stone-50 text-stone-700 font-medium rounded-lg text-sm transition-colors">
                  Cancel
                </button>
                <button onClick={handleSave} disabled={isSaving} className="px-6 py-2 bg-green-700 hover:bg-green-800 text-white font-medium rounded-lg text-sm transition-colors shadow-sm">
                  {isSaving ? 'Saving...' : 'Save Property'}
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Property Details Drawer */}
      
    </div>
  )
}
