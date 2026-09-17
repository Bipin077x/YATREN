import { useState, useEffect } from 'react';
import { api } from '../../lib/api';
import { CinematicLayout } from '../layout/CinematicLayout';

export interface AdminDashboardProps {
  onNavigate: (href: string) => void
}

type TabType = 'command-center' | 'users' | 'hosts' | 'artisans' | 'listings' | 'destinations' | 'experiences' | 'eco-stays' | 'marketplace' | 'orders' | 'bookings' | 'reviews' | 'reports' | 'verification' | 'safety' | 'payments' | 'content' | 'analytics' | 'system-health' | 'system' | 'support' | 'disputes' | 'audit-logs' | 'notifications' | 'documents' | 'seo' | 'ai' | 'a11y' | 'localization' | 'privacy' | 'settings'

export function AdminDashboard({ onNavigate }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<TabType>('command-center')
  const [metrics, setMetrics] = useState<any>(null);
  const [applications, setApplications] = useState<any>({ propertyApplications: [], experienceApplications: [], artisanApplications: [] });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (activeTab === 'command-center') {
      const fetchMetrics = async () => {
        try {
          setLoading(true);
          setError(null);
          const { supabase } = await import('../../lib/supabase');
          
          const [usersReq, destReq, bookReq, revReq] = await Promise.all([
             supabase.from('User').select('id', { count: 'exact', head: true }),
             supabase.from('Yatren').select('id', { count: 'exact', head: true }),
             supabase.from('Booking').select('id', { count: 'exact', head: true }),
             supabase.from('Review').select('id', { count: 'exact', head: true })
          ]);

          setMetrics({
             users: usersReq.count || 0,
             destinations: destReq.count || 0,
             bookings: bookReq.count || 0,
             reviews: revReq.count || 0,
             active_alerts: 0
          });
        } catch (err: any) {
          console.error('Failed to load metrics:', err);
          setError('Unable to load dashboard data. Please try again.');
        } finally {
          setLoading(false);
        }
      };
      fetchMetrics();
    } else if (activeTab === 'verification') {
      const fetchApplications = async () => {
        try {
          setLoading(true);
          const { supabase } = await import('../../lib/supabase');
          const { data: { session } } = await supabase.auth.getSession();
          const token = session?.access_token || '';
          
          const res = await fetch('/api/v1/admin/applications/pending', {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          const json = await res.json();
          if (json.success) {
            setApplications(json.data);
          }
        } catch (err) {
          console.error(err);
        } finally {
          setLoading(false);
        }
      };
      fetchApplications();
    }
  }, [activeTab]);

  const handleApprove = async (id: string, type: 'property' | 'experience' | 'artisan') => {
    try {
      const { supabase } = await import('../../lib/supabase');
      const { data: { session } } = await supabase.auth.getSession();
      const token = session?.access_token || '';
      
      const res = await fetch(`/api/v1/admin/applications/${type}/${id}/approve`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        // Remove from list
        setApplications((prev: any) => ({
          ...prev,
          [`${type}Applications`]: prev[`${type}Applications`].filter((a: any) => a.id !== id)
        }));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const tabs: { id: TabType; label: string; icon: string }[] = [
    { id: 'command-center', label: 'Command Center', icon: '🎛️' },
    { id: 'users', label: 'Users', icon: '👥' },
    { id: 'hosts', label: 'Hosts', icon: '🏡' },
    { id: 'artisans', label: 'Artisans', icon: '🏺' },
    { id: 'listings', label: 'Listings', icon: '📝' },
    { id: 'destinations', label: 'Destinations', icon: '📍' },
    { id: 'experiences', label: 'Experiences', icon: '🥁' },
    { id: 'eco-stays', label: 'Eco Stays', icon: '🌿' },
    { id: 'marketplace', label: 'Marketplace', icon: '🛍️' },
    { id: 'orders', label: 'Orders', icon: '📦' },
    { id: 'bookings', label: 'Bookings', icon: '🎟️' },
    { id: 'reviews', label: 'Reviews', icon: '⭐' },
    { id: 'reports', label: 'Reports', icon: '🚩' },
    { id: 'verification', label: 'Verification', icon: '🛡️' },
    { id: 'safety', label: 'Safety', icon: '🚨' },
    { id: 'payments', label: 'Payments', icon: '💳' },
    { id: 'content', label: 'Content', icon: '📰' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
    { id: 'system-health', label: 'System Health', icon: '🖥️' },
    { id: 'audit-logs', label: 'Audit Logs', icon: '📋' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ]

  // Admin Top Nav
  const handleLogout = async () => {
    try {
      const { supabase } = await import('../../lib/supabase');
      await supabase.auth.signOut();
      onNavigate('/login');
    } catch (err) {
      console.error('Error logging out:', err);
    }
  };

  const TopNav = () => (
    <header className="bg-stone-950/50 backdrop-blur-md text-white sticky top-0 z-50 px-4 md:px-8 py-3 flex items-center justify-between shrink-0 border-b border-white/10">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-lg md:text-xl font-serif cursor-pointer" onClick={() => onNavigate('/home')}>
          <span className="text-xl md:text-2xl text-emerald-500">🌿</span>
          <span className="hidden md:inline font-bold tracking-tight">YATREN <span className="text-emerald-400 text-[10px] font-sans font-bold tracking-widest uppercase ml-2 px-1.5 py-0.5 rounded border border-emerald-500/30 bg-emerald-500/10">Admin</span></span>
        </div>
      </div>
      <div className="flex items-center gap-4 md:gap-6">
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></div>
          System Operational
        </div>
        <button className="text-stone-400 hover:text-white font-medium text-sm transition-colors hidden sm:block">Help</button>
        <button className="relative p-2 text-stone-400 hover:bg-white/10 rounded-full flex items-center justify-center transition-colors">
          🔔
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-stone-950"></span>
        </button>
        <div className="flex items-center gap-3 cursor-pointer p-1 pr-3 rounded-full hover:bg-white/10 transition-colors">
          <div className="w-8 h-8 bg-emerald-600/20 border border-emerald-500/30 text-emerald-400 rounded-full flex items-center justify-center font-bold text-xs">
            SA
          </div>
          <div className="hidden lg:block text-left">
            <div className="text-xs font-bold leading-tight">Super Admin</div>
            <div className="text-[10px] text-stone-400 leading-tight">Platform Admin</div>
          </div>
        </div>
        <button onClick={handleLogout} className="text-xs font-bold text-red-400 hover:text-red-300 ml-2">
          Logout
        </button>
      </div>
    </header>
  )

  return (
    <CinematicLayout hideHeader={true} onNavigate={onNavigate}>
      <div className="w-full flex flex-col font-sans text-white pb-24 lg:pb-0 min-h-screen">
      <TopNav />

      <main className="flex-1 flex w-full">
        
        {/* Desktop Sidebar */}
        <aside className="w-64 bg-stone-950/30 backdrop-blur-md border-r border-white/10 shrink-0 hidden lg:flex flex-col z-10">
          <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-0.5 custom-scrollbar h-[calc(100vh-60px)] sticky top-[60px]">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => tab.id === 'verification' ? onNavigate('/admin-verification') : tab.id === 'safety' ? onNavigate('/admin-safety') : tab.id === 'payments' ? onNavigate('/admin-finance') : tab.id === 'content' ? onNavigate('/admin-content') : tab.id === 'analytics' ? onNavigate('/admin-analytics') : tab.id === 'system' ? onNavigate('/admin-system') : tab.id === 'support' ? onNavigate('/admin-support') : tab.id === 'disputes' ? onNavigate('/admin-disputes') : tab.id === 'settings' ? onNavigate('/admin-settings') : tab.id === 'audit-logs' ? onNavigate('/admin-audit') : tab.id === 'notifications' ? onNavigate('/admin-notifications') : tab.id === 'documents' ? onNavigate('/admin-documents') : tab.id === 'seo' ? onNavigate('/admin-seo') : tab.id === 'ai' ? onNavigate('/admin-ai') : tab.id === 'a11y' ? onNavigate('/admin-a11y') : tab.id === 'localization' ? onNavigate('/admin-localization') : tab.id === 'privacy' ? onNavigate('/admin-privacy') : setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-bold rounded-lg transition-colors ${activeTab === tab.id ? 'bg-white/10 text-white shadow-sm border border-white/10' : 'text-stone-400 hover:bg-white/5 hover:text-stone-200'}`}
              >
                <span className="text-base w-5 text-center">{tab.icon}</span>
                {tab.label}
                {/* Mock notification badges for specific tabs */}
                {tab.id === 'reports' && <span className="ml-auto bg-red-500/20 text-red-300 text-[10px] px-1.5 py-0.5 rounded-full border border-red-500/30">4</span>}
                {tab.id === 'verification' && <span className="ml-auto bg-amber-500/20 text-amber-300 text-[10px] px-1.5 py-0.5 rounded-full border border-amber-500/30">12</span>}
              </button>
            ))}
          </nav>
        </aside>

        {/* Mobile Horizontal Tabs (Fallback) */}
        <div className="lg:hidden overflow-x-auto hide-scrollbar flex gap-2 p-4 shrink-0 border-b border-white/10 bg-stone-950/50 backdrop-blur-md shadow-sm w-full z-40">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => tab.id === 'analytics' ? onNavigate('/admin-analytics') : tab.id === 'system' ? onNavigate('/admin-system') : tab.id === 'support' ? onNavigate('/admin-support') : tab.id === 'disputes' ? onNavigate('/admin-disputes') : tab.id === 'settings' ? onNavigate('/admin-settings') : tab.id === 'audit-logs' ? onNavigate('/admin-audit') : tab.id === 'notifications' ? onNavigate('/admin-notifications') : tab.id === 'documents' ? onNavigate('/admin-documents') : tab.id === 'seo' ? onNavigate('/admin-seo') : tab.id === 'ai' ? onNavigate('/admin-ai') : tab.id === 'a11y' ? onNavigate('/admin-a11y') : tab.id === 'localization' ? onNavigate('/admin-localization') : tab.id === 'privacy' ? onNavigate('/admin-privacy') : setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-3 py-1.5 text-xs font-bold rounded-full transition-colors whitespace-nowrap border ${activeTab === tab.id ? 'bg-white/10 text-white border-white/20' : 'bg-transparent text-stone-400 border-white/10 shadow-sm'}`}
            >
              <span>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 p-4 md:p-8 overflow-x-hidden max-w-[1600px] mx-auto w-full relative z-10">
          
          {/* ================= COMMAND CENTER (OVERVIEW) ================= */}
          {activeTab === 'command-center' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div>
                <h1 className="text-2xl font-serif text-white mb-1">Command Center</h1>
                <p className="text-sm text-stone-300">Monitor platform activity, trust, safety, and operational health.</p>
              </div>

              {/* Critical Alerts */}
              <div className="bg-black/20 backdrop-blur-md border-l-4 border-l-red-500 rounded-xl p-5 shadow-sm border-y border-r border-white/10">
                <h2 className="text-sm font-bold text-red-400 mb-3 flex items-center gap-2"><span>🚨</span> Requires Attention</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
                  <div className="bg-red-500/10 border border-red-500/20 p-3 rounded-lg flex justify-between items-center group cursor-pointer hover:bg-red-500/20 transition-colors" onClick={() => onNavigate('/admin-safety')}>
                    <div>
                      <div className="text-xs font-bold text-red-300">Safety Alerts</div>
                      <div className="text-lg font-black text-red-400">1</div>
                    </div>
                    <span className="text-red-400 group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                  <div className="bg-amber-500/10 border border-amber-500/20 p-3 rounded-lg flex justify-between items-center group cursor-pointer hover:bg-amber-500/20 transition-colors" onClick={() => onNavigate('/admin-safety')}>
                    <div>
                      <div className="text-xs font-bold text-amber-300">Active Alerts</div>
                      <div className="text-lg font-black text-amber-400">{metrics?.active_alerts || 0}</div>
                    </div>
                    <span className="text-amber-400 group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                  <div className="bg-orange-500/10 border border-orange-500/20 p-3 rounded-lg flex justify-between items-center group cursor-pointer hover:bg-orange-500/20 transition-colors" onClick={() => onNavigate('/admin-finance')}>
                    <div>
                      <div className="text-xs font-bold text-orange-300">Listings Reported</div>
                      <div className="text-lg font-black text-orange-400">4</div>
                    </div>
                    <span className="text-orange-400 group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                  <div className="bg-white/5 border border-white/10 p-3 rounded-lg flex justify-between items-center group cursor-pointer hover:bg-white/10 transition-colors">
                    <div>
                      <div className="text-xs font-bold text-stone-300">Payment Failures</div>
                      <div className="text-lg font-black text-white">2</div>
                    </div>
                    <span className="text-stone-400 group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                  <div className="bg-white/5 border border-white/10 p-3 rounded-lg flex justify-between items-center group cursor-pointer hover:bg-white/10 transition-colors">
                    <div>
                      <div className="text-xs font-bold text-stone-300">Overdue Tickets</div>
                      <div className="text-lg font-black text-white">6</div>
                    </div>
                    <span className="text-stone-400 group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              </div>

              {/* KPIs */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                <div onClick={() => onNavigate('/admin-users')} className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 shadow-sm flex flex-col justify-between h-24 cursor-pointer hover:bg-white/10 transition-colors">
                  <div className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">Active Users</div>
                  <div className="text-2xl font-black text-white">{loading ? '...' : (metrics?.users || 0)}</div>
                </div>
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 shadow-sm flex flex-col justify-between h-24">
                  <div className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">Active Hosts</div>
                  <div className="text-2xl font-black text-white">486</div>
                </div>
                <div onClick={() => onNavigate('/admin-destinations')} className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 shadow-sm flex flex-col justify-between h-24 cursor-pointer hover:bg-white/10 transition-colors">
                  <div className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">Published Destinations</div>
                  <div className="text-2xl font-black text-white">{loading ? '...' : (metrics?.destinations || 0)}</div>
                </div>
                <div onClick={() => onNavigate('/admin-bookings')} className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 shadow-sm flex flex-col justify-between h-24 cursor-pointer hover:bg-white/10 transition-colors">
                  <div className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">Total Bookings</div>
                  <div className="text-2xl font-black text-white">{loading ? '...' : (metrics?.bookings || 0)}</div>
                </div>
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 shadow-sm flex flex-col justify-between h-24">
                  <div className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">Orders Today</div>
                  <div className="text-2xl font-black text-white">96</div>
                </div>
                <div onClick={() => onNavigate('/admin-reviews')} className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 shadow-sm flex flex-col justify-between h-24 cursor-pointer hover:bg-white/10 transition-colors">
                  <div className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">Pending Reviews</div>
                  <div className="text-2xl font-black text-white">{loading ? '...' : (metrics?.reviews || 0)}</div>
                </div>
              </div>

              {error && (
                <div className="bg-red-500/10 text-red-400 p-4 rounded-xl border border-red-500/30 font-bold text-sm backdrop-blur-md">
                  {error}
                </div>
              )}

              {/* Platform Activity & Mini-charts */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                <div className="lg:col-span-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-5 shadow-sm">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-white">Platform Activity</h3>
                    <select className="bg-white/5 border border-white/10 rounded text-xs font-bold py-1 px-2 outline-none text-white [&>option]:bg-stone-900">
                      <option>Today</option>
                      <option>7 Days</option>
                      <option>30 Days</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                    <div>
                      <div className="text-xs text-stone-400 mb-1">New Users</div>
                      <div className="text-lg font-bold text-white">+124</div>
                    </div>
                    <div>
                      <div className="text-xs text-stone-400 mb-1">New Hosts</div>
                      <div className="text-lg font-bold text-white">+8</div>
                    </div>
                    <div>
                      <div className="text-xs text-stone-400 mb-1">New Listings</div>
                      <div className="text-lg font-bold text-white">+15</div>
                    </div>
                    <div>
                      <div className="text-xs text-stone-400 mb-1">Revenue</div>
                      <div className="text-lg font-bold text-green-400 font-mono">₹4.2L</div>
                    </div>
                  </div>
                  <div className="h-48 w-full border-t border-white/10 pt-4 flex items-end justify-between gap-1">
                    {/* Mock bar chart */}
                    {[30, 45, 25, 60, 40, 75, 50, 85, 65, 90, 70, 95].map((h, i) => (
                      <div key={i} className="w-full bg-white/5 rounded-t relative group">
                        <div className="absolute bottom-0 w-full bg-emerald-500 rounded-t transition-all group-hover:bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.3)]" style={{ height: `${h}%` }}></div>
                        <div className="absolute bottom-0 w-full bg-white/20 rounded-t transition-all" style={{ height: `${h * 0.4}%` }}></div>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-4 mt-3 text-[10px] font-bold text-stone-400 justify-center">
                    <span className="flex items-center gap-1"><span className="w-2 h-2 bg-emerald-500 rounded-sm"></span> Bookings & Orders</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 bg-white/30 rounded-sm"></span> User Growth</span>
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-5 shadow-sm">
                  <h3 className="font-bold text-white mb-4">Verification Queue</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-stone-300 font-medium">User ID Verification</span>
                      <span className="bg-white/10 text-white px-2 py-0.5 rounded font-bold text-xs">8</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-stone-300 font-medium">Business Registrations</span>
                      <span className="bg-white/10 text-white px-2 py-0.5 rounded font-bold text-xs">3</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-stone-300 font-medium">Sustainability Claims</span>
                      <span className="bg-white/10 text-white px-2 py-0.5 rounded font-bold text-xs">1</span>
                    </div>
                  </div>
                  <button onClick={() => onNavigate('/admin-verification')} className="w-full mt-6 bg-white/10 text-white text-xs font-bold py-2 rounded-lg hover:bg-white/20 transition-colors border border-white/10">
                    Process Queue →
                  </button>
                  <button onClick={() => onNavigate('/admin-content')} className="w-full mt-6 bg-white/10 text-white text-xs font-bold py-2 rounded-lg hover:bg-white/20 transition-colors border border-white/10">
                    Review Content Workflow →
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ================= USERS ================= */}
          {activeTab === 'users' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-serif text-white mb-1">Users</h2>
                  <p className="text-sm text-stone-300">Manage travelers, hosts, artisans, and platform administrators.</p>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden shadow-sm">
                <div className="p-4 border-b border-white/10 flex flex-col sm:flex-row gap-4 justify-between bg-black/20">
                  <div className="relative max-w-md w-full">
                    <span className="absolute left-3 top-2 text-stone-400 text-sm">🔍</span>
                    <input type="text" placeholder="Search by name, email, or user ID..." className="w-full pl-9 pr-4 py-2 text-sm border border-white/10 rounded-lg focus:outline-none focus:border-emerald-500 bg-white/5 text-white placeholder-stone-400" />
                  </div>
                  <div className="flex gap-2 overflow-x-auto hide-scrollbar">
                    <select className="bg-white/5 border border-white/10 rounded-lg text-xs font-bold py-2 px-3 outline-none text-white [&>option]:bg-stone-900">
                      <option>All Roles</option>
                      <option>Traveler</option>
                      <option>Host</option>
                      <option>Artisan</option>
                      <option>Admin</option>
                    </select>
                    <select className="bg-white/5 border border-white/10 rounded-lg text-xs font-bold py-2 px-3 outline-none text-white [&>option]:bg-stone-900">
                      <option>All Statuses</option>
                      <option>Active</option>
                      <option>Suspended</option>
                    </select>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap text-stone-300">
                    <thead className="bg-black/20 border-b border-white/10">
                      <tr>
                        <th className="px-6 py-3 font-bold text-stone-400 uppercase tracking-wider text-[10px]">User</th>
                        <th className="px-6 py-3 font-bold text-stone-400 uppercase tracking-wider text-[10px]">Type</th>
                        <th className="px-6 py-3 font-bold text-stone-400 uppercase tracking-wider text-[10px]">Status</th>
                        <th className="px-6 py-3 font-bold text-stone-400 uppercase tracking-wider text-[10px] text-right">Trips</th>
                        <th className="px-6 py-3 font-bold text-stone-400 uppercase tracking-wider text-[10px] text-right">Bookings</th>
                        <th className="px-6 py-3 font-bold text-stone-400 uppercase tracking-wider text-[10px]">Joined</th>
                        <th className="px-6 py-3 font-bold text-stone-400 uppercase tracking-wider text-[10px] text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      <tr className="hover:bg-white/5 transition-colors">
                        <td className="px-6 py-3">
                          <div className="font-bold text-white">Anjali Desai</div>
                          <div className="text-[10px] text-stone-400">USR-2918</div>
                        </td>
                        <td className="px-6 py-3 text-stone-300 font-medium text-xs">Traveler</td>
                        <td className="px-6 py-3"><span className="bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded text-[10px] font-bold uppercase border border-emerald-500/30">Active</span></td>
                        <td className="px-6 py-3 text-right font-mono text-stone-300">3</td>
                        <td className="px-6 py-3 text-right font-mono text-stone-300">8</td>
                        <td className="px-6 py-3 text-stone-400 text-xs">Aug 14, 2026</td>
                        <td className="px-6 py-3 text-right">
                          <button className="text-xs font-bold text-emerald-400 hover:underline">View</button>
                        </td>
                      </tr>
                      <tr className="hover:bg-white/5 transition-colors">
                        <td className="px-6 py-3">
                          <div className="font-bold text-white">Bipin Nayak</div>
                          <div className="text-[10px] text-stone-400">USR-1042</div>
                        </td>
                        <td className="px-6 py-3 text-stone-300 font-medium text-xs flex gap-1"><span className="bg-white/10 px-1.5 rounded">Host</span><span className="bg-white/10 px-1.5 rounded">Artisan</span></td>
                        <td className="px-6 py-3"><span className="bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded text-[10px] font-bold uppercase border border-emerald-500/30">Active</span></td>
                        <td className="px-6 py-3 text-right font-mono text-stone-300">-</td>
                        <td className="px-6 py-3 text-right font-mono text-stone-300">-</td>
                        <td className="px-6 py-3 text-stone-400 text-xs">Jan 02, 2025</td>
                        <td className="px-6 py-3 text-right">
                          <button className="text-xs font-bold text-emerald-400 hover:underline">View</button>
                        </td>
                      </tr>
                      <tr className="hover:bg-red-500/10 transition-colors bg-red-500/5">
                        <td className="px-6 py-3">
                          <div className="font-bold text-white">Suspicious Account</div>
                          <div className="text-[10px] text-stone-400">USR-9921</div>
                        </td>
                        <td className="px-6 py-3 text-stone-300 font-medium text-xs">Traveler</td>
                        <td className="px-6 py-3"><span className="bg-red-500/20 text-red-300 px-2 py-0.5 rounded text-[10px] font-bold uppercase border border-red-500/30">Suspended</span></td>
                        <td className="px-6 py-3 text-right font-mono text-stone-300">0</td>
                        <td className="px-6 py-3 text-right font-mono text-stone-300">0</td>
                        <td className="px-6 py-3 text-stone-400 text-xs">Today</td>
                        <td className="px-6 py-3 text-right">
                          <button className="text-xs font-bold text-emerald-400 hover:underline">View</button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ================= VERIFICATION ================= */}
          {activeTab === 'verification' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-serif text-white mb-1">Verification Center</h2>
                <p className="text-sm text-stone-300">Review identity, business, and sustainability claims to maintain platform trust.</p>
              </div>

              <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
                <button className="bg-white/10 text-white font-bold px-4 py-2 rounded-lg text-sm whitespace-nowrap border border-white/20">
                  Pending Applications ({(applications?.propertyApplications?.length || 0) + (applications?.experienceApplications?.length || 0) + (applications?.artisanApplications?.length || 0)})
                </button>
                <button className="bg-transparent border border-white/10 text-stone-400 hover:bg-white/5 font-bold px-4 py-2 rounded-lg text-sm whitespace-nowrap">Users</button>
                <button className="bg-transparent border border-white/10 text-stone-400 hover:bg-white/5 font-bold px-4 py-2 rounded-lg text-sm whitespace-nowrap">Businesses</button>
                <button className="bg-transparent border border-white/10 text-stone-400 hover:bg-white/5 font-bold px-4 py-2 rounded-lg text-sm whitespace-nowrap">Sustainability</button>
              </div>

              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden shadow-sm">
                
                {applications?.propertyApplications?.map((app: any) => (
                  <div key={app.id} className="p-6 border-b border-white/10 flex flex-col md:flex-row justify-between gap-4 md:items-center">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-amber-500/10 rounded-lg border border-amber-500/20 flex items-center justify-center text-xl shrink-0">🏡</div>
                      <div>
                        <div className="text-[10px] font-bold text-amber-400 uppercase tracking-wider mb-1">Property Application</div>
                        <h4 className="font-bold text-white mb-1">{app.property_name} ({app.property_type})</h4>
                        <p className="text-sm text-stone-400">Applicant: {app.applicant?.first_name} {app.applicant?.last_name} • {app.city}, {app.district}</p>
                      </div>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <button className="bg-transparent border border-white/10 text-stone-300 font-bold px-4 py-2 rounded-lg text-xs shadow-sm hover:bg-white/5 transition-colors">Reject</button>
                      <button onClick={() => handleApprove(app.id, 'property')} className="bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-bold px-4 py-2 rounded-lg text-xs shadow-sm hover:bg-emerald-500/30 transition-colors">Approve & Promote</button>
                    </div>
                  </div>
                ))}

                {applications?.experienceApplications?.map((app: any) => (
                  <div key={app.id} className="p-6 border-b border-white/10 flex flex-col md:flex-row justify-between gap-4 md:items-center">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-emerald-500/10 rounded-lg border border-emerald-500/20 flex items-center justify-center text-xl shrink-0">🧭</div>
                      <div>
                        <div className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider mb-1">Experience Application</div>
                        <h4 className="font-bold text-white mb-1">{app.experience_name}</h4>
                        <p className="text-sm text-stone-400">Applicant: {app.applicant?.first_name} {app.applicant?.last_name} • {app.location}</p>
                      </div>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <button className="bg-transparent border border-white/10 text-stone-300 font-bold px-4 py-2 rounded-lg text-xs shadow-sm hover:bg-white/5 transition-colors">Reject</button>
                      <button onClick={() => handleApprove(app.id, 'experience')} className="bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-bold px-4 py-2 rounded-lg text-xs shadow-sm hover:bg-emerald-500/30 transition-colors">Approve & Promote</button>
                    </div>
                  </div>
                ))}

                {applications?.artisanApplications?.map((app: any) => (
                  <div key={app.id} className="p-6 border-b border-white/10 flex flex-col md:flex-row justify-between gap-4 md:items-center">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-orange-500/10 rounded-lg border border-orange-500/20 flex items-center justify-center text-xl shrink-0">🏺</div>
                      <div>
                        <div className="text-[10px] font-bold text-orange-400 uppercase tracking-wider mb-1">Artisan Application</div>
                        <h4 className="font-bold text-white mb-1">{app.business_name}</h4>
                        <p className="text-sm text-stone-400">Applicant: {app.applicant?.email} • {app.location_text}, {app.district}</p>
                      </div>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <button className="bg-transparent border border-white/10 text-stone-300 font-bold px-4 py-2 rounded-lg text-xs shadow-sm hover:bg-white/5 transition-colors">Reject</button>
                      <button onClick={() => handleApprove(app.id, 'artisan')} className="bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-bold px-4 py-2 rounded-lg text-xs shadow-sm hover:bg-emerald-500/30 transition-colors">Approve & Promote</button>
                    </div>
                  </div>
                ))}

                {(!applications?.propertyApplications?.length && !applications?.experienceApplications?.length && !applications?.artisanApplications?.length) && (
                  <div className="p-8 text-center text-stone-400">
                    No pending applications.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ================= REPORTS & SAFETY ================= */}
          {(activeTab === 'reports' || activeTab === 'safety') && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-serif text-white mb-1">{activeTab === 'safety' ? 'Safety Operations' : 'Reports & Complaints'}</h2>
                <p className="text-sm text-stone-300">Monitor platform safety, moderate content, and handle user reports.</p>
              </div>

              {activeTab === 'safety' && (
                <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-5 shadow-sm backdrop-blur-md">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-red-400 flex items-center gap-2">🚨 Active Safety Incidents</h3>
                    <button className="bg-red-500 text-white font-bold px-3 py-1.5 rounded text-xs hover:bg-red-600 shadow-sm transition-colors">Publish New Alert</button>
                  </div>
                  <div className="bg-black/20 border border-red-500/20 rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="text-[10px] font-bold text-red-400 uppercase tracking-wider mb-1">High Severity • Active</div>
                        <h4 className="font-bold text-white mb-1">Heavy Rainfall Warning - Simdega District</h4>
                        <p className="text-sm text-stone-300">Official meteorological warning. Outdoor experiences in this area should be temporarily paused.</p>
                      </div>
                      <button className="text-xs font-bold text-stone-400 hover:text-white transition-colors">Manage →</button>
                    </div>
                  </div>
                </div>
              )}

              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden shadow-sm">
                <div className="p-4 border-b border-white/10 flex justify-between bg-black/20">
                  <h3 className="font-bold text-white text-sm">Moderation Queue</h3>
                  <div className="text-xs font-bold text-stone-400">Assigned to: All</div>
                </div>
                <div className="divide-y divide-white/10">
                  <div className="p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:bg-white/5 transition-colors">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="bg-orange-500/20 text-orange-300 border border-orange-500/30 px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">Listing Report</span>
                        <span className="text-xs font-bold text-white">Fake Tribal Craft Claim</span>
                      </div>
                      <div className="text-sm text-stone-400">Reported by: USR-4421 • Target: Product PRD-821</div>
                      <div className="text-xs text-stone-500 mt-1">Received 2 hours ago</div>
                    </div>
                    <button className="bg-transparent border border-white/10 text-stone-300 font-bold px-4 py-2 rounded-lg text-xs shadow-sm hover:bg-white/5 transition-colors whitespace-nowrap">Investigate</button>
                  </div>
                  <div className="p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:bg-white/5 transition-colors">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="bg-blue-500/20 text-blue-300 border border-blue-500/30 px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">Review Dispute</span>
                        <span className="text-xs font-bold text-white">Host reported review as abusive</span>
                      </div>
                      <div className="text-sm text-stone-400">Reported by: Host HST-112 • Target: Review REV-921</div>
                      <div className="text-xs text-stone-500 mt-1">Received 5 hours ago</div>
                    </div>
                    <button className="bg-transparent border border-white/10 text-stone-300 font-bold px-4 py-2 rounded-lg text-xs shadow-sm hover:bg-white/5 transition-colors whitespace-nowrap">Investigate</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================= SYSTEM HEALTH & LOGS ================= */}
          {(activeTab === 'system-health' || activeTab === 'audit-logs') && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-serif text-white mb-1">{activeTab === 'system-health' ? 'System Health' : 'Audit Logs'}</h2>
                <p className="text-sm text-stone-300">Monitor technical infrastructure and administrate platform security.</p>
              </div>

              {activeTab === 'system-health' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-5 shadow-sm">
                    <h3 className="font-bold text-white mb-4">Service Status</h3>
                    <div className="space-y-3">
                      {['Core API', 'Payment Gateway', 'GIS Map Service', 'Email Delivery', 'AI Recommendations'].map(service => (
                        <div key={service} className="flex justify-between items-center text-sm border-b border-white/10 pb-2 last:border-0">
                          <span className="font-medium text-stone-300">{service}</span>
                          <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-400">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span> Operational
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-5 shadow-sm">
                    <h3 className="font-bold text-white mb-4">AI Operations Monitor</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center text-sm border-b border-white/10 pb-2">
                        <span className="font-medium text-stone-300">Trip Planner Latency</span>
                        <span className="font-mono text-stone-400">1.2s avg</span>
                      </div>
                      <div className="flex justify-between items-center text-sm border-b border-white/10 pb-2">
                        <span className="font-medium text-stone-300">Content Moderation API</span>
                        <span className="font-mono text-stone-400">24ms avg</span>
                      </div>
                      <div className="flex justify-between items-center text-sm border-b border-white/10 pb-2">
                        <span className="font-medium text-stone-300">Hallucination Reports (24h)</span>
                        <span className="font-mono text-emerald-400 font-bold">0</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'audit-logs' && (
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden shadow-sm">
                  <div className="p-4 border-b border-white/10 flex justify-between bg-black/20">
                    <h3 className="font-bold text-white text-sm">Security Audit Trail</h3>
                    <button className="text-xs font-bold text-stone-300 border border-white/10 bg-transparent px-3 py-1 rounded hover:bg-white/5 transition-colors">Export Logs</button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs whitespace-nowrap font-mono">
                      <thead className="bg-black/20 border-b border-white/10 text-stone-400 uppercase">
                        <tr>
                          <th className="px-4 py-2 font-bold">Timestamp</th>
                          <th className="px-4 py-2 font-bold">Admin</th>
                          <th className="px-4 py-2 font-bold">Action</th>
                          <th className="px-4 py-2 font-bold">Target</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10 text-stone-300">
                        <tr className="hover:bg-white/5 transition-colors">
                          <td className="px-4 py-2">2026-08-27 10:45:12</td>
                          <td className="px-4 py-2 font-bold text-emerald-300">SA (Admin)</td>
                          <td className="px-4 py-2 text-emerald-400">APPROVE_VERIFICATION</td>
                          <td className="px-4 py-2">Property PRD-821</td>
                        </tr>
                        <tr className="hover:bg-white/5 transition-colors">
                          <td className="px-4 py-2">2026-08-27 10:12:05</td>
                          <td className="px-4 py-2 font-bold text-emerald-300">SA (Admin)</td>
                          <td className="px-4 py-2 text-stone-300">UPDATE_SETTING</td>
                          <td className="px-4 py-2">Config 'payment_gateway_fallback'</td>
                        </tr>
                        <tr className="hover:bg-white/5 transition-colors">
                          <td className="px-4 py-2">2026-08-27 09:30:22</td>
                          <td className="px-4 py-2 font-bold text-stone-400">System</td>
                          <td className="px-4 py-2 text-amber-400">FLAG_CONTENT</td>
                          <td className="px-4 py-2">Review REV-992</td>
                        </tr>
                        <tr className="hover:bg-red-500/10 transition-colors">
                          <td className="px-4 py-2">2026-08-27 08:15:44</td>
                          <td className="px-4 py-2 font-bold text-emerald-300">SA (Admin)</td>
                          <td className="px-4 py-2 text-red-400 font-bold">SUSPEND_USER</td>
                          <td className="px-4 py-2">User USR-9921</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Fallbacks */}
          {!['command-center', 'users', 'verification', 'reports', 'safety', 'system-health', 'audit-logs'].includes(activeTab) && (
            <div className="py-20 flex flex-col items-center justify-center text-center bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl shadow-sm h-[600px]">
              <span className="text-6xl mb-4 text-stone-400">{tabs.find(t => t.id === activeTab)?.icon}</span>
              <h3 className="text-xl font-bold text-white mb-2">{tabs.find(t => t.id === activeTab)?.label} Management</h3>
              <p className="text-sm text-stone-300 max-w-md mb-6">
                Operational interface for {tabs.find(t => t.id === activeTab)?.label.toLowerCase()}. Access is restricted by Role-Based Access Control (RBAC).
              </p>
              <div className="text-[10px] font-bold text-stone-400 uppercase tracking-widest bg-white/5 px-4 py-2 rounded-lg border border-white/10">
                Data Integration Pending
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
    </CinematicLayout>
  )
}













