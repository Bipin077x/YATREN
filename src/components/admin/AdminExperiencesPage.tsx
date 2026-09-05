import { useState, useEffect } from 'react';
import { api } from '../../lib/api';
import { localExperienceApi } from '../../services/api/localExperiences';

export interface AdminExperiencesPageProps {
  onNavigate: (href: string) => void
}

type TabId = 'overview' | 'experiences' | 'hosts' | 'schedules' | 'bookings' | 'verification' | 'reviews' | 'analytics'

export function AdminExperiencesPage({ onNavigate }: AdminExperiencesPageProps) {
  const [activeTab, setActiveTab] = useState<TabId>('experiences')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [showAddExperience, setShowAddExperience] = useState(false)
  const [selectedExperience, setSelectedExperience] = useState<string | null>(null)
  const [experiences, setExperiences] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    duration_mins: 60,
    capacity: 10,
    price: 500,
    destination_id: ''
  })

  const handleCreate = async () => {
    try {
      await api.post('/admin/experiences', formData);
      setShowAddExperience(false);
      fetchExperiences();
    } catch (err) {
      console.error(err);
    }
  }

  const fetchExperiences = async () => {
    try {
      setLoading(true);
      const res = await localExperienceApi.list({ limit: 100 });
      setExperiences(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExperiences();
  }, []);

  const handlePublish = async (id: string) => {
    try {
      await api.post(`/admin/experiences/${id}/publish`);
      fetchExperiences();
    } catch (err) {
      console.error(err);
    }
  };

  const handleUnpublish = async (id: string) => {
    try {
      await api.post(`/admin/experiences/${id}/unpublish`);
      fetchExperiences();
    } catch (err) {
      console.error(err);
    }
  };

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
                      tab.id === 'experiences'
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
                <h1 className="text-2xl font-serif text-green-950">Local Experiences</h1>
                <p className="text-stone-500 text-sm mt-1">Manage authentic community-led tourism experiences across Jharkhand.</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 border border-stone-200 hover:bg-stone-50 text-stone-700 font-medium rounded-lg text-sm transition-colors">
                Refresh
              </button>
              <button className="px-4 py-2 border border-stone-200 hover:bg-stone-50 text-stone-700 font-medium rounded-lg text-sm transition-colors">
                Export
              </button>
              <button onClick={() => setShowAddExperience(true)} className="px-4 py-2 bg-green-700 hover:bg-green-800 text-white font-medium rounded-lg text-sm transition-colors shadow-sm flex items-center gap-2">
                <span>+</span> Add Experience
              </button>
            </div>
          </div>

          {/* Nav Tabs */}
          <div className="mt-6 -mb-6 overflow-x-auto hide-scrollbar">
            <div className="flex gap-6 border-b border-stone-200 min-w-max px-2">
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'experiences', label: 'Experiences' },
                { id: 'hosts', label: 'Hosts & Guides' },
                { id: 'schedules', label: 'Schedules' },
                { id: 'bookings', label: 'Bookings' },
                { id: 'verification', label: 'Verification' },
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
                <span className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">🏘️ Experiences</span>
                <span className="text-2xl font-serif text-green-950">{experiences.length}</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
                <span className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">🟢 Active</span>
                <span className="text-2xl font-serif text-green-950">{experiences.filter(e => e.is_published).length}</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-yellow-200 shadow-sm flex flex-col justify-between bg-yellow-50/50">
                <span className="text-yellow-700 text-xs font-medium uppercase tracking-wider mb-1">🟡 Drafts</span>
                <span className="text-2xl font-serif text-yellow-900">{experiences.filter(e => !e.is_published).length}</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
                <span className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">👥 Active Hosts</span>
                <span className="text-2xl font-serif text-green-950">—</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
                <span className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">📅 Bookings Today</span>
                <span className="text-2xl font-serif text-green-950">—</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
                <span className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">⭐ Average Rating</span>
                <span className="text-2xl font-serif text-green-950">—</span>
              </div>
            </div>

            {/* Experiences Tab */}
            {activeTab === 'experiences' && (
              <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden flex flex-col">
                {/* Search & Filters */}
                <div className="p-4 border-b border-stone-200 flex flex-col md:flex-row gap-4 items-center bg-stone-50/50">
                  <div className="relative flex-1 w-full">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400">🔍</span>
                    <input 
                      type="text" 
                      placeholder="Search experience, host, location..." 
                      className="w-full pl-10 pr-4 py-2 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-green-600/20 focus:border-green-600 text-sm"
                    />
                  </div>
                  <div className="flex gap-2 w-full md:w-auto overflow-x-auto hide-scrollbar pb-2 md:pb-0">
                    <select className="px-3 py-2 bg-white border border-stone-200 rounded-lg text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-green-600/20">
                      <option>Experience Type</option>
                      <option>Village Tour</option>
                      <option>Craft Workshop</option>
                      <option>Food Experience</option>
                      <option>Nature Walk</option>
                      <option>Tribal Experience</option>
                      <option>Adventure</option>
                      <option>Cultural Performance</option>
                      <option>Farm Experience</option>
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
                      <option>Needs Review</option>
                    </select>
                    <select className="px-3 py-2 bg-white border border-stone-200 rounded-lg text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-green-600/20">
                      <option>District</option>
                      <option>Ranchi</option>
                      <option>Khunti</option>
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
                        <th className="px-4 py-3">Experience</th>
                        <th className="px-4 py-3">Host</th>
                        <th className="px-4 py-3">Type</th>
                        <th className="px-4 py-3">Location</th>
                        <th className="px-4 py-3 text-right">Price</th>
                        <th className="px-4 py-3 text-right">Rating</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3">Verification</th>
                        <th className="px-4 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200 text-stone-700">
                      {loading ? (
                        <tr><td colSpan={9} className="px-4 py-8 text-center text-stone-500">Loading...</td></tr>
                      ) : experiences.length === 0 ? (
                        <tr><td colSpan={9} className="px-4 py-8 text-center text-stone-500">No experiences found</td></tr>
                      ) : experiences.map((exp) => (
                        <tr key={exp.id} className="hover:bg-stone-50 transition-colors">
                          <td className="px-4 py-3 font-medium text-stone-900 cursor-pointer hover:text-green-700" onClick={() => setSelectedExperience(exp.id)}>{exp.name}</td>
                          <td className="px-4 py-3">{exp.host_name || 'N/A'}</td>
                          <td className="px-4 py-3 text-stone-600">{exp.category}</td>
                          <td className="px-4 py-3">{exp.location}, {exp.district}</td>
                          <td className="px-4 py-3 text-right">₹{exp.price}</td>
                          <td className="px-4 py-3 text-right">{exp.review_count > 0 ? exp.rating.toFixed(1) : '—'}</td>
                          <td className="px-4 py-3">
                            <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium border ${exp.is_published ? 'bg-green-50 text-green-700 border-green-200/50' : 'bg-yellow-50 text-yellow-700 border-yellow-200/50'}`}>
                              <span className={`w-1.5 h-1.5 rounded-full ${exp.is_published ? 'bg-green-500' : 'bg-yellow-500'}`}></span> {exp.is_published ? 'PUBLISHED' : 'DRAFT'}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <span className="inline-flex items-center gap-1 text-stone-500 font-medium text-xs">
                              {exp.is_recommended ? 'Verified' : 'Pending'}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <div className="flex justify-end gap-2">
                              {!exp.is_published && (
                                <button className="text-green-700 hover:text-green-800 font-medium text-xs px-2 py-1 bg-green-50 rounded" onClick={() => handlePublish(exp.id)}>Publish</button>
                              )}
                              {exp.is_published && (
                                <button className="text-stone-500 hover:text-stone-700 font-medium text-xs px-2 py-1 bg-stone-100 rounded" onClick={() => handleUnpublish(exp.id)}>Unpublish</button>
                              )}
                              <button className="text-stone-500 hover:text-stone-700 font-medium text-xs px-2 py-1 bg-stone-100 rounded">⋯</button>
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
            {['hosts', 'schedules', 'bookings', 'verification', 'reviews', 'analytics', 'overview'].includes(activeTab) && (
              <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden p-12 text-center text-stone-500">
                <div className="text-stone-400 mb-2">Detailed {activeTab} view requires additional components.</div>
                <button 
                  onClick={() => setActiveTab('experiences')}
                  className="px-4 py-2 mt-4 bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium rounded-lg text-sm transition-colors"
                >
                  Return to Experiences
                </button>
              </div>
            )}
            
          </div>
        </div>
      </main>

      {/* Add Experience Drawer */}
      {showAddExperience && (
        <>
          <div className="fixed inset-0 bg-black/30 z-50 transition-opacity" onClick={() => setShowAddExperience(false)} />
          <div className="fixed inset-y-0 right-0 w-full md:w-[700px] bg-white z-50 shadow-2xl flex flex-col transform transition-transform duration-300">
            <div className="px-6 py-4 border-b border-stone-200 flex justify-between items-center bg-stone-50">
              <div>
                <h2 className="text-2xl font-serif text-stone-800">Add New Experience</h2>
                <p className="text-sm text-stone-500">Empower community hosts by accurately representing their experiences.</p>
              </div>
              <button onClick={() => setShowAddExperience(false)} className="text-stone-400 hover:text-stone-600 text-2xl font-light">&times;</button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              {/* Basic Details */}
              <section className="space-y-4">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider border-b border-stone-200 pb-2">Basic Information</h3>
                <div className="space-y-4 text-sm">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-medium text-stone-700 mb-1">Experience Name</label>
                      <input 
                        type="text" 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20" 
                      />
                    </div>
                    <div>
                      <label className="block font-medium text-stone-700 mb-1">Experience Type</label>
                      <select className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20 bg-white">
                        <option>Village Tour</option>
                        <option>Craft Workshop</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block font-medium text-stone-700 mb-1">Short Description</label>
                    <textarea 
                      rows={2} 
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20"
                    ></textarea>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-medium text-stone-700 mb-1">Host</label>
                      <select className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20 bg-white">
                        <option>Select Verified Host...</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-medium text-stone-700 mb-1">Duration (Hours)</label>
                      <input 
                        type="number" 
                        value={formData.duration_mins / 60}
                        onChange={(e) => setFormData({...formData, duration_mins: parseFloat(e.target.value) * 60})}
                        className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20" 
                      />
                    </div>
                  </div>
                </div>
              </section>

              {/* Location & Map */}
              <section className="space-y-4">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider border-b border-stone-200 pb-2">Meeting Point & Location</h3>
                <div className="space-y-4 text-sm">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-medium text-stone-700 mb-1">Latitude</label>
                      <input type="text" className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20" />
                    </div>
                    <div>
                      <label className="block font-medium text-stone-700 mb-1">Longitude</label>
                      <input type="text" className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20" />
                    </div>
                  </div>
                  <div className="bg-stone-100 rounded-lg h-40 border border-stone-200 flex items-center justify-center text-stone-500">
                    <div className="text-center">
                      <div className="text-2xl mb-1">🗺️</div>
                      Interactive GIS Map Component<br/>
                      <span className="text-xs">Click to place meeting marker</span>
                    </div>
                  </div>
                  <p className="text-xs text-stone-500">Do not silently alter submitted coordinates. Exact location will only be shared with confirmed guests.</p>
                </div>
              </section>

              {/* Pricing & Group Size */}
              <section className="space-y-4">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider border-b border-stone-200 pb-2">Pricing & Capacity</h3>
                <div className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm">
                  <div>
                    <label className="block font-medium text-stone-700 mb-1">Adult Price (₹)</label>
                    <input 
                      type="number" 
                      value={formData.price}
                      onChange={(e) => setFormData({...formData, price: parseFloat(e.target.value)})}
                      className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20" 
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-stone-700 mb-1">Minimum Guests</label>
                    <input type="number" className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20" />
                  </div>
                  <div>
                    <label className="block font-medium text-stone-700 mb-1">Child Price (₹)</label>
                    <input type="number" className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20" />
                  </div>
                  <div>
                    <label className="block font-medium text-stone-700 mb-1">Maximum Group Size</label>
                    <input 
                      type="number" 
                      value={formData.capacity}
                      onChange={(e) => setFormData({...formData, capacity: parseInt(e.target.value)})}
                      className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20" 
                    />
                  </div>
                </div>
                <div className="bg-green-50 rounded-lg p-4 border border-green-100 mt-2">
                  <h4 className="text-xs font-bold text-green-900 mb-2 uppercase">Price Breakdown Preview</h4>
                  <div className="flex justify-between text-sm text-green-800 mb-1">
                    <span>Host Earnings (85%)</span>
                    <span className="font-medium">₹680</span>
                  </div>
                  <div className="flex justify-between text-sm text-green-800">
                    <span>Platform Fee (15%)</span>
                    <span>₹120</span>
                  </div>
                  <div className="border-t border-green-200/50 mt-2 pt-2 flex justify-between text-sm font-bold text-green-900">
                    <span>Customer Price</span>
                    <span>₹800</span>
                  </div>
                </div>
              </section>

              {/* Safety & Guidelines */}
              <section className="space-y-4">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider border-b border-stone-200 pb-2">Safety & Accessibility</h3>
                <div className="space-y-4 text-sm">
                  <div>
                    <label className="block font-medium text-stone-700 mb-1">🛡️ Safety Instructions</label>
                    <textarea rows={2} placeholder="Verified safety information and emergency procedures..." className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20"></textarea>
                  </div>
                  <div>
                    <label className="block font-medium text-stone-700 mb-1">What Guests Need to Bring</label>
                    <input type="text" placeholder="e.g. Walking shoes, water bottle, ID" className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-medium text-stone-700 mb-1">Weather Sensitivity</label>
                      <select className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20 bg-white">
                        <option>Low</option>
                        <option>Medium</option>
                        <option>High</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-medium text-stone-700 mb-1">Accessibility</label>
                      <select className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20 bg-white">
                        <option>Not Wheelchair Accessible</option>
                        <option>Fully Accessible</option>
                        <option>Unknown</option>
                      </select>
                    </div>
                  </div>
                </div>
              </section>

            </div>
            
            <div className="p-4 border-t border-stone-200 bg-white flex justify-end gap-3">
              <button onClick={() => setShowAddExperience(false)} className="px-4 py-2 border border-stone-200 hover:bg-stone-50 text-stone-700 font-medium rounded-lg text-sm transition-colors">
                Cancel
              </button>
              <button onClick={handleCreate} className="px-6 py-2 bg-green-700 hover:bg-green-800 text-white font-medium rounded-lg text-sm transition-colors shadow-sm">
                Save & Submit for Verification
              </button>
            </div>
          </div>
        </>
      )}

      {/* Experience Details Drawer */}
      {selectedExperience && (
        <>
          <div className="fixed inset-0 bg-black/30 z-50 transition-opacity" onClick={() => setSelectedExperience(null)} />
          <div className="fixed inset-y-0 right-0 w-full md:w-[600px] bg-white z-50 shadow-2xl flex flex-col transform transition-transform duration-300">
            <div className="px-6 py-4 border-b border-stone-200 flex justify-between items-start bg-stone-50">
              <div>
                <h2 className="text-2xl font-serif text-stone-800">{selectedExperience}</h2>
                <div className="flex items-center gap-3 mt-1 text-sm text-stone-500">
                  <span className="font-medium text-stone-700">Craft Workshop</span>
                  <span>📍 Ranchi</span>
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-green-50 text-green-700 text-xs font-medium border border-green-200/50">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Active
                  </span>
                </div>
              </div>
              <button onClick={() => setSelectedExperience(null)} className="text-stone-400 hover:text-stone-600 text-2xl font-light">&times;</button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              
              {/* Host Information */}
              <section className="space-y-4">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider border-b border-stone-200 pb-2">Host Information</h3>
                <div className="bg-stone-50 rounded-xl p-4 border border-stone-200 flex justify-between items-center">
                  <div className="flex gap-4 items-center">
                    <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center text-xl overflow-hidden border border-stone-300">
                      👩🏽‍🎨
                    </div>
                    <div>
                      <div className="font-medium text-stone-900 flex items-center gap-2">
                        Sunita Devi
                        <span className="inline-flex items-center text-green-700 text-xs" title="Verified Host">✓</span>
                      </div>
                      <div className="text-xs text-stone-500 mt-0.5">Master Artisan | Languages: Hindi, Kurukh</div>
                    </div>
                  </div>
                  <button className="text-xs font-medium text-green-700 border border-green-200 px-3 py-1.5 rounded hover:bg-green-50">View Host Profile</button>
                </div>
              </section>

              {/* Experience Verification Checklist */}
              <section className="space-y-4">
                <div className="flex justify-between items-end border-b border-stone-200 pb-2">
                  <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider">Verification Status</h3>
                  <button className="text-xs text-stone-500 hover:text-stone-700">View Audit Log</button>
                </div>
                <div className="space-y-2 text-sm text-stone-700">
                  <div className="flex items-center justify-between p-2">
                    <span className="flex items-center gap-2"><span className="text-green-600">✓</span> Host Verified</span>
                    <span className="text-xs text-stone-400">Sep 12</span>
                  </div>
                  <div className="flex items-center justify-between p-2">
                    <span className="flex items-center gap-2"><span className="text-green-600">✓</span> Location Verified</span>
                    <span className="text-xs text-stone-400">Sep 12</span>
                  </div>
                  <div className="flex items-center justify-between p-2">
                    <span className="flex items-center gap-2"><span className="text-green-600">✓</span> Safety Reviewed</span>
                    <span className="text-xs text-stone-400">Sep 13</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-stone-50 rounded border border-stone-200">
                    <span className="flex items-center gap-2 font-medium"><span className="text-green-600">✓</span> Approved for Publication</span>
                    <span className="text-xs text-stone-400">Sep 15 (Admin: VR)</span>
                  </div>
                </div>
              </section>

              {/* Price Breakdown */}
              <section className="space-y-4">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider border-b border-stone-200 pb-2">Experience Pricing</h3>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="bg-stone-50 p-4 rounded-lg border border-stone-200">
                    <div className="text-xs text-stone-500 uppercase tracking-wider mb-1">Customer Pays</div>
                    <div className="text-xl font-medium text-stone-900">₹800</div>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg border border-green-200/50">
                    <div className="text-xs text-green-700 uppercase tracking-wider mb-1">Host Earnings</div>
                    <div className="text-xl font-medium text-green-900">₹680</div>
                  </div>
                  <div className="bg-stone-50 p-4 rounded-lg border border-stone-200">
                    <div className="text-xs text-stone-500 uppercase tracking-wider mb-1">Platform Fee</div>
                    <div className="text-xl font-medium text-stone-900">₹120</div>
                  </div>
                </div>
              </section>

              {/* Today's Schedule & Attendance */}
              <section className="space-y-4">
                <div className="flex justify-between items-end border-b border-stone-200 pb-2">
                  <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider">Today's Schedule</h3>
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded font-medium">1 Session</span>
                </div>
                <div className="bg-white border border-stone-200 rounded-lg p-4 shadow-sm">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="font-medium text-stone-900">10:00 AM — 1:00 PM</div>
                      <div className="text-sm text-stone-500 mt-0.5">Capacity: 6 / 8 Guests</div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-stone-100 text-stone-700 text-xs font-medium">
                      Upcoming
                    </span>
                  </div>
                  <div className="space-y-2 mb-4">
                    {/* Guest list mockup */}
                    <div className="flex justify-between items-center p-2 bg-stone-50 rounded text-sm">
                      <div><span className="font-medium">Amit K.</span> (2 Guests)</div>
                      <div className="flex items-center gap-3 text-xs">
                        <span className="text-yellow-600 font-medium">Expected</span>
                        <button className="text-green-700 underline">Check-In</button>
                      </div>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-green-50 border border-green-100 rounded text-sm">
                      <div><span className="font-medium">Priya S.</span> (4 Guests)</div>
                      <div className="flex items-center gap-3 text-xs">
                        <span className="text-green-700 font-medium">✓ Checked In</span>
                      </div>
                    </div>
                  </div>
                  <button className="w-full py-2 bg-stone-800 hover:bg-stone-900 text-white rounded text-sm font-medium">
                    Manage Full Schedule
                  </button>
                </div>
              </section>

              {/* Cultural Sensitivity Guidelines */}
              <section className="space-y-4">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider border-b border-stone-200 pb-2">Cultural & Safety Guidelines</h3>
                <div className="bg-stone-50 p-4 rounded-lg border border-stone-200 text-sm text-stone-700 space-y-3">
                  <p><strong>Cultural Etiquette:</strong> Always ask permission before photographing local residents or their homes.</p>
                  <p><strong>Accessibility:</strong> Ground may be uneven. Not suitable for wheelchairs. Moderate walking required.</p>
                  <p><strong>Safety:</strong> First aid kit available with host. Nearest clinic is 4km away in Main Town.</p>
                </div>
              </section>
            </div>
            
            <div className="p-4 border-t border-stone-200 bg-white flex justify-end gap-3">
              <button className="px-4 py-2 text-red-600 hover:bg-red-50 font-medium rounded-lg text-sm transition-colors border border-transparent hover:border-red-100">
                Suspend Experience
              </button>
              <button className="px-6 py-2 bg-stone-100 hover:bg-stone-200 text-stone-800 font-medium rounded-lg text-sm transition-colors shadow-sm">
                Edit Details
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
