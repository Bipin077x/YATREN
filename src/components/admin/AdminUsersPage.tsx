import { useState, useEffect } from 'react'

export interface AdminUsersPageProps {
  onNavigate: (href: string) => void
}

export function AdminUsersPage({ onNavigate }: AdminUsersPageProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<'all' | 'TRAVELER' | 'HOST' | 'ADMIN' | 'PENDING' | 'SUSPENDED'>('all')
  const [selectedUser, setSelectedUser] = useState<any | null>(null)
  
  // Data states
  const [users, setUsers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [roleFilter, setRoleFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')

  // Modals state
  const [showSuspendModal, setShowSuspendModal] = useState(false)
  const [showRoleModal, setShowRoleModal] = useState(false)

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

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    setLoading(true)
    setError(null)
    try {
      const { supabase } = await import('../../lib/supabase');
      // Fetch only non-sensitive fields from User table to avoid exposing password hashes
      const { data, error: dbError } = await supabase
        .from('User')
        .select('id, email, phone, status, roles, created_at')
        .order('created_at', { ascending: false });

      if (dbError) throw dbError;

      // We attempt to get TravelerProfiles to display names. (Gracefully fail if they don't exist)
      let profilesMap = new Map();
      try {
        const userIds = data?.map(u => u.id) || [];
        if (userIds.length > 0) {
          const { data: profData } = await supabase.from('TravelerProfile').select('user_id, display_name').in('user_id', userIds);
          if (profData) {
            profData.forEach(p => profilesMap.set(p.user_id, p.display_name));
          }
        }
      } catch (err) {
         // Ignore profile fetch errors
      }

      const enhancedUsers = data?.map(u => ({
        ...u,
        display_name: profilesMap.get(u.id) || null
      })) || [];

      setUsers(enhancedUsers);
    } catch (err: any) {
      console.error('Failed to load users:', err);
      setError('Unable to load users. Please try again.');
    } finally {
      setLoading(false)
    }
  }

  // Filter users
  const filteredUsers = users.filter(user => {
    // Tab filtering
    if (activeTab === 'PENDING' && user.status !== 'PENDING') return false;
    if (activeTab === 'SUSPENDED' && user.status === 'SUSPENDED') return true; // Keep
    if (activeTab === 'SUSPENDED' && user.status !== 'SUSPENDED') return false;
    
    if (['TRAVELER', 'HOST', 'ADMIN'].includes(activeTab)) {
      if (!user.roles?.includes(activeTab)) return false;
    }

    // Dropdown filters
    if (roleFilter !== 'All' && !user.roles?.includes(roleFilter.toUpperCase())) return false;
    if (statusFilter !== 'All' && user.status !== statusFilter.toUpperCase()) return false;

    // Search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const emailMatch = user.email?.toLowerCase().includes(query);
      const nameMatch = user.display_name?.toLowerCase().includes(query);
      const idMatch = user.id.toLowerCase().includes(query);
      if (!emailMatch && !nameMatch && !idMatch) return false;
    }

    return true;
  });

  // Calculate Metrics
  const totalUsers = users.length;
  const activeUsers = users.filter(u => u.status === 'ACTIVE').length;
  const pendingUsers = users.filter(u => u.status === 'PENDING').length;
  const suspendedUsers = users.filter(u => u.status === 'SUSPENDED').length;
  const hostUsers = users.filter(u => u.roles?.includes('HOST')).length;
  const adminUsers = users.filter(u => u.roles?.includes('ADMIN')).length;

  const handlePrivilegedAction = (actionName: string) => {
    window.alert(`Backend API Required: Modifying roles/status or deleting a user requires a secure server-side endpoint (e.g., Supabase Edge Function) with service-role privileges. This action cannot be safely performed from the frontend without exposing secrets.`);
    setShowRoleModal(false);
    setShowSuspendModal(false);
  }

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
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors hover:bg-green-900/30 hover:text-white`}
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
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                      tab.id === 'users'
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
                <h1 className="text-2xl font-serif text-green-950">User Management</h1>
                <p className="text-stone-500 text-sm mt-1">Manage users, verification, roles, permissions, and account status.</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={fetchUsers} className="px-4 py-2 border border-stone-200 hover:bg-stone-50 text-stone-700 font-medium rounded-lg text-sm transition-colors">
                Refresh
              </button>
            </div>
          </div>

          {/* Nav Tabs */}
          <div className="mt-6 -mb-6 overflow-x-auto hide-scrollbar">
            <div className="flex gap-6 border-b border-stone-200 min-w-max px-2">
              {[
                { id: 'all', label: 'All Users' },
                { id: 'TRAVELER', label: 'Travelers' },
                { id: 'HOST', label: 'Hosts' },
                { id: 'ADMIN', label: 'Admins' },
                { id: 'PENDING', label: 'Pending Verification' },
                { id: 'SUSPENDED', label: 'Suspended' },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`pb-3 text-sm font-medium transition-colors relative whitespace-nowrap flex items-center gap-2 ${
                    activeTab === tab.id
                      ? 'text-green-700'
                      : 'text-stone-500 hover:text-stone-800'
                  }`}
                >
                  {tab.id === 'SUSPENDED' && <span className="text-red-500">🔴</span>}
                  {tab.id === 'PENDING' && <span className="text-yellow-600">🟡</span>}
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
            
            {loading ? (
               <div className="text-center py-12">
                 <div className="w-12 h-12 border-4 border-stone-200 border-t-green-600 rounded-full animate-spin mx-auto mb-4"></div>
                 <p className="text-stone-500 font-bold">Loading users...</p>
               </div>
            ) : error ? (
               <div className="bg-red-50 text-red-700 p-6 rounded-xl border border-red-200/50 text-center font-bold">
                 {error}
               </div>
            ) : (
               <>
                 {/* KPIs */}
                 <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                   <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
                     <span className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">👥 Total Users</span>
                     <span className="text-2xl font-serif text-green-950">{totalUsers}</span>
                   </div>
                   <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
                     <span className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">🟢 Active</span>
                     <span className="text-2xl font-serif text-green-700">{activeUsers}</span>
                   </div>
                   <div className="bg-white p-4 rounded-xl border border-yellow-200 shadow-sm flex flex-col justify-between bg-yellow-50/50">
                     <span className="text-yellow-700 text-xs font-medium uppercase tracking-wider mb-1">🟡 Pending</span>
                     <span className="text-2xl font-serif text-yellow-900">{pendingUsers}</span>
                   </div>
                   <div className="bg-white p-4 rounded-xl border border-red-200 shadow-sm flex flex-col justify-between bg-red-50/50">
                     <span className="text-red-700 text-xs font-medium uppercase tracking-wider mb-1">🔴 Suspended</span>
                     <span className="text-2xl font-serif text-red-900">{suspendedUsers}</span>
                   </div>
                   <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
                     <span className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">🏘️ Hosts</span>
                     <span className="text-2xl font-serif text-stone-900">{hostUsers}</span>
                   </div>
                   <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
                     <span className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">🛡️ Admins</span>
                     <span className="text-2xl font-serif text-stone-900">{adminUsers}</span>
                   </div>
                 </div>

                 {/* Users Table */}
                 <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden flex flex-col">
                   {/* Search & Filters */}
                   <div className="p-4 border-b border-stone-200 flex flex-col md:flex-row gap-4 items-center bg-stone-50/50">
                     <div className="relative flex-1 w-full">
                       <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400">🔍</span>
                       <input 
                         type="text" 
                         placeholder="Name, email, user ID..." 
                         value={searchQuery}
                         onChange={(e) => setSearchQuery(e.target.value)}
                         className="w-full pl-10 pr-4 py-2 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-green-600/20 focus:border-green-600 text-sm"
                       />
                     </div>
                     <div className="flex gap-2 w-full md:w-auto overflow-x-auto hide-scrollbar pb-2 md:pb-0">
                       <select 
                         value={roleFilter} 
                         onChange={(e) => setRoleFilter(e.target.value)}
                         className="px-3 py-2 bg-white border border-stone-200 rounded-lg text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-green-600/20"
                       >
                         <option>All</option>
                         <option>Traveler</option>
                         <option>Host</option>
                         <option>Admin</option>
                       </select>
                       <select 
                         value={statusFilter} 
                         onChange={(e) => setStatusFilter(e.target.value)}
                         className="px-3 py-2 bg-white border border-stone-200 rounded-lg text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-green-600/20"
                       >
                         <option>All</option>
                         <option>Active</option>
                         <option>Pending</option>
                         <option>Suspended</option>
                       </select>
                     </div>
                   </div>

                   {/* Content Table */}
                   <div className="overflow-x-auto">
                     {filteredUsers.length === 0 ? (
                       <div className="text-center py-12">
                         <div className="text-4xl mb-4">👥</div>
                         <h3 className="text-lg font-bold text-stone-900">No users found.</h3>
                         <p className="text-stone-500">Try adjusting your filters or search query.</p>
                       </div>
                     ) : (
                       <table className="w-full text-left text-sm whitespace-nowrap">
                         <thead className="bg-stone-100 text-stone-500 font-medium">
                           <tr>
                             <th className="px-4 py-3">User / Email</th>
                             <th className="px-4 py-3">Roles</th>
                             <th className="px-4 py-3">Status</th>
                             <th className="px-4 py-3">Joined</th>
                             <th className="px-4 py-3 text-right">Actions</th>
                           </tr>
                         </thead>
                         <tbody className="divide-y divide-stone-200 text-stone-700">
                           {filteredUsers.map(u => (
                             <tr key={u.id} className="hover:bg-stone-50 transition-colors">
                               <td className="px-4 py-3">
                                 <div className="flex items-center gap-3">
                                   <div className="w-8 h-8 rounded-full bg-green-100 text-green-700 flex items-center justify-center font-bold">
                                     {u.display_name ? u.display_name.charAt(0).toUpperCase() : u.email.charAt(0).toUpperCase()}
                                   </div>
                                   <div>
                                     <div className="font-medium text-stone-900 cursor-pointer hover:text-green-700" onClick={() => setSelectedUser(u)}>
                                       {u.display_name || u.email.split('@')[0]}
                                     </div>
                                     <div className="text-xs text-stone-500">{u.email}</div>
                                   </div>
                                 </div>
                               </td>
                               <td className="px-4 py-3 text-stone-600">
                                 {u.roles?.join(', ') || 'TRAVELER'}
                               </td>
                               <td className="px-4 py-3">
                                 {u.status === 'ACTIVE' ? (
                                   <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-green-50 text-green-700 text-xs font-medium border border-green-200/50">🟢 Active</span>
                                 ) : u.status === 'PENDING' ? (
                                   <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-yellow-50 text-yellow-700 text-xs font-medium border border-yellow-200/50">🟡 Pending</span>
                                 ) : (
                                   <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-red-50 text-red-700 text-xs font-medium border border-red-200/50">🔴 {u.status}</span>
                                 )}
                               </td>
                               <td className="px-4 py-3 text-stone-500">{new Date(u.created_at).toLocaleDateString()}</td>
                               <td className="px-4 py-3 text-right">
                                 <button className="text-green-700 hover:text-green-800 font-medium text-xs px-3 py-1.5 bg-green-50 rounded" onClick={() => setSelectedUser(u)}>View</button>
                               </td>
                             </tr>
                           ))}
                         </tbody>
                       </table>
                     )}
                   </div>
                 </div>
               </>
            )}

          </div>
        </div>
      </main>

      {/* User Profile Detail Drawer */}
      {selectedUser && (
        <>
          <div className="fixed inset-0 bg-black/30 z-50 transition-opacity" onClick={() => setSelectedUser(null)} />
          <div className="fixed inset-y-0 right-0 w-full md:w-[600px] bg-white z-50 shadow-2xl flex flex-col transform transition-transform duration-300">
            <div className="px-6 py-4 border-b border-stone-200 flex justify-between items-start bg-stone-50">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-green-100 text-green-700 flex items-center justify-center font-bold text-xl">
                   {selectedUser.display_name ? selectedUser.display_name.charAt(0).toUpperCase() : selectedUser.email.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h2 className="text-xl font-serif text-stone-800">
                     {selectedUser.display_name || selectedUser.email.split('@')[0]}
                  </h2>
                  <div className="text-sm font-mono text-stone-500">{selectedUser.id}</div>
                </div>
              </div>
              <button onClick={() => setSelectedUser(null)} className="text-stone-400 hover:text-stone-600 text-2xl font-light">&times;</button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              
              {selectedUser.status === 'SUSPENDED' && (
                <div className="bg-red-50 p-4 rounded-xl border border-red-200/50 space-y-2">
                  <div className="flex items-center gap-2 text-red-700 font-bold text-sm">
                    <span>🔴</span> Account Suspended
                  </div>
                  <div className="text-sm text-red-900">
                    <strong>Note:</strong> User account is marked as suspended.
                  </div>
                </div>
              )}

              {/* Core Info */}
              <section className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-stone-100 flex justify-between items-center bg-stone-50">
                  <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider">Contact & Account</h3>
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded font-medium border border-green-200">{selectedUser.roles?.[0] || 'TRAVELER'}</span>
                </div>
                <div className="p-4 grid grid-cols-2 gap-4 text-sm text-stone-600">
                  <div>
                    <span className="block text-xs text-stone-400 uppercase tracking-wider mb-1">Email</span>
                    <span className="font-medium text-stone-800">{selectedUser.email}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-stone-400 uppercase tracking-wider mb-1">Phone</span>
                    <span className="font-medium text-stone-800">{selectedUser.phone || 'Not provided'}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-stone-400 uppercase tracking-wider mb-1">Status</span>
                    <span className="font-medium text-stone-800">{selectedUser.status}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-stone-400 uppercase tracking-wider mb-1">Joined</span>
                    <span className="font-medium text-stone-800">{new Date(selectedUser.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
              </section>

              {/* Security Note */}
              <section className="space-y-4">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider border-b border-stone-200 pb-2">Security Notice</h3>
                <div className="bg-stone-50 p-4 rounded-lg border border-stone-200 text-sm space-y-3">
                  <div className="text-stone-600">
                    Passwords and authentication secrets are heavily protected by Supabase Auth and cannot be exposed to the frontend.
                  </div>
                </div>
              </section>
            </div>
            
            {/* Actions Bar */}
            <div className="p-4 border-t border-stone-200 bg-stone-50 flex justify-between items-center gap-3">
              <button className="px-4 py-2 text-stone-600 bg-white border border-stone-200 hover:bg-red-50 hover:text-red-700 hover:border-red-200 font-medium rounded-lg text-sm transition-colors" onClick={() => handlePrivilegedAction('Delete')}>
                Delete User
              </button>
              <div className="flex gap-2">
                <button onClick={() => setShowRoleModal(true)} className="px-4 py-2 text-stone-600 bg-white border border-stone-200 hover:bg-stone-100 font-medium rounded-lg text-sm transition-colors">
                  Assign Role
                </button>
                <button onClick={() => setShowSuspendModal(true)} className="px-4 py-2 text-red-700 bg-red-50 border border-red-200 hover:bg-red-100 font-medium rounded-lg text-sm transition-colors">
                  Suspend Account
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Suspend Modal */}
      {showSuspendModal && (
        <div className="fixed inset-0 bg-black/60 z-[60] flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center gap-3 mb-4 text-red-600">
              <span className="text-2xl">⚠️</span>
              <h2 className="text-xl font-serif text-stone-900">Suspend Account</h2>
            </div>
            
            <p className="text-sm text-stone-600 mb-6">
              You are about to suspend user <strong>{selectedUser?.email}</strong>. This requires a backend API execution.
            </p>
            
            <div className="flex gap-3 justify-end">
              <button onClick={() => setShowSuspendModal(false)} className="px-4 py-2 text-stone-600 font-medium text-sm hover:bg-stone-50 rounded-lg">Cancel</button>
              <button onClick={() => handlePrivilegedAction('Suspend')} className="px-4 py-2 bg-red-600 text-white hover:bg-red-700 rounded-lg font-bold text-sm shadow-sm">Confirm Suspension</button>
            </div>
          </div>
        </div>
      )}

      {/* Role Assignment Modal */}
      {showRoleModal && (
        <div className="fixed inset-0 bg-black/60 z-[60] flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <h2 className="text-xl font-serif text-stone-900 mb-2">Assign Role</h2>
            <p className="text-sm text-stone-600 mb-6">
              Modify permissions for <strong>{selectedUser?.email}</strong>. This requires a backend API execution.
            </p>

            <div className="flex gap-3 justify-end">
              <button onClick={() => setShowRoleModal(false)} className="px-4 py-2 text-stone-600 font-medium text-sm hover:bg-stone-50 rounded-lg">Cancel</button>
              <button onClick={() => handlePrivilegedAction('Assign Role')} className="px-4 py-2 bg-stone-900 text-white hover:bg-stone-800 rounded-lg font-bold text-sm shadow-sm">Assign Role</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
