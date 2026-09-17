import { useState, useEffect } from 'react'
import { CinematicLayout } from '../layout/CinematicLayout'

export interface NotificationsPageProps {
  onNavigate: (href: string) => void
}

export function NotificationsPage({ onNavigate }: NotificationsPageProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'unread' | 'important' | 'trip' | 'booking' | 'shopping'>('all')
  const [notifications, setNotifications] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        setLoading(true)
        const { supabase } = await import('../../lib/supabase');
        const { data: { session } } = await supabase.auth.getSession();
        const token = session?.access_token || '';
        
        const res = await fetch('/api/v1/notifications?limit=50', {
          headers: { 'Authorization': `Bearer ${token}` }
        })
        const json = await res.json()
        if (json.success) {
          setNotifications(json.data)
        }
      } catch (err) {
        console.error('Failed to fetch notifications', err)
      } finally {
        setLoading(false)
      }
    }
    fetchNotifications()
  }, [])

  const markAsRead = async (id: string) => {
    try {
      const { supabase } = await import('../../lib/supabase');
      const { data: { session } } = await supabase.auth.getSession();
      const token = session?.access_token || '';
      
      const res = await fetch(`/api/v1/notifications/${id}/read`, {
        method: 'PATCH',
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ is_read: true })
      })
      if (res.ok) {
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, is_read: true } : n))
      }
    } catch (err) {
      console.error(err)
    }
  }

  const markAllAsRead = async () => {
    try {
      const { supabase } = await import('../../lib/supabase');
      const { data: { session } } = await supabase.auth.getSession();
      const token = session?.access_token || '';
      
      const res = await fetch(`/api/v1/notifications/read-all`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` }
      })
      if (res.ok) {
        setNotifications(prev => prev.map(n => ({ ...n, is_read: true })))
      }
    } catch (err) {
      console.error(err)
    }
  }

  const unreadCount = notifications.filter(n => !n.is_read).length;

  const tabs = [
    { id: 'all', label: 'All' },
    { id: 'unread', label: 'Unread' },
    { id: 'important', label: 'Important' },
    { id: 'trip', label: 'Trip' },
    { id: 'booking', label: 'Booking' },
    { id: 'shopping', label: 'Shopping' }
  ]

  return (
    <CinematicLayout onNavigate={onNavigate}>
      <div className="w-full flex flex-col font-sans text-white pb-24 lg:pb-0 min-h-screen">
      
      {/* Header */}
      <div className="bg-black/20 backdrop-blur-md border-b border-white/10 relative z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 md:py-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl md:text-4xl font-serif text-white">Notifications</h1>
                {unreadCount > 0 && <span className="bg-red-500/20 border border-red-500/30 text-red-300 text-xs font-bold px-2 py-1 rounded-full shadow-sm">{unreadCount} Unread</span>}
              </div>
              <p className="text-stone-300 font-medium max-w-2xl">Stay updated about your trips, bookings, destinations, and saved items.</p>
            </div>
            <div className="flex gap-3">
              <button onClick={markAllAsRead} className="text-sm font-bold text-stone-300 bg-white/5 border border-white/10 px-4 py-2 rounded-lg hover:bg-white/10 transition-colors shadow-sm">Mark All as Read</button>
              <button className="text-sm font-bold text-stone-300 border border-white/10 bg-transparent px-4 py-2 rounded-lg hover:bg-white/5 transition-colors shadow-sm">⚙️ Settings</button>
            </div>
          </div>

          <div className="flex gap-6 overflow-x-auto hide-scrollbar">
            {tabs.map(tab => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`pb-4 text-sm font-bold capitalize whitespace-nowrap transition-colors border-b-2 ${activeTab === tab.id ? 'text-green-400 border-green-400 drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'text-stone-400 border-transparent hover:text-white'}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 w-full flex-1 relative z-10">
        
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Main Feed */}
          <div className="flex-1 space-y-4">
            
            {loading ? (
              <div className="p-8 text-center text-stone-400">Loading notifications...</div>
            ) : notifications.length === 0 ? (
              <div className="p-8 text-center text-stone-400">No notifications.</div>
            ) : (
              notifications
                .filter(n => {
                  if (activeTab === 'unread') return !n.is_read;
                  if (activeTab === 'important') return n.priority === 'HIGH' || n.priority === 'CRITICAL';
                  if (activeTab === 'trip' || activeTab === 'booking' || activeTab === 'shopping') return n.type.toLowerCase() === activeTab;
                  return true;
                })
                .map(n => (
                  <div key={n.id} className={`bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 md:p-5 shadow-sm relative flex gap-4 items-start group ${!n.is_read ? '' : 'opacity-75 hover:opacity-100 transition-opacity'}`}>
                    <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      {!n.is_read && <button onClick={() => markAsRead(n.id)} className="w-8 h-8 rounded-full bg-white/10 border border-white/10 text-stone-300 hover:text-white flex items-center justify-center transition-colors" title="Mark as read">✓</button>}
                      <button className="w-8 h-8 rounded-full bg-white/10 border border-white/10 text-stone-300 hover:text-white flex items-center justify-center transition-colors">✕</button>
                    </div>
                    {!n.is_read && <div className="absolute left-0 top-0 bottom-0 w-1 bg-green-500 rounded-l-xl shadow-[0_0_8px_rgba(16,185,129,0.8)]"></div>}
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xl shrink-0 ${!n.is_read ? 'bg-green-500/20 shadow-inner' : 'bg-white/5 grayscale'}`}>
                      {n.type === 'ACCOUNT' ? '👤' : n.type === 'BOOKING' ? '🎟️' : '🔔'}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-bold text-white flex items-center gap-2">
                          {n.title}
                          {!n.is_read && <span className="bg-green-500 text-stone-900 text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded font-bold shadow-[0_0_8px_rgba(16,185,129,0.5)]">Unread</span>}
                        </h3>
                        <span className="text-xs text-stone-400 font-bold">{new Date(n.created_at).toLocaleDateString()}</span>
                      </div>
                      <p className="text-sm text-stone-300 mb-3">{n.message}</p>
                    </div>
                  </div>
                ))
            )}

            <div className="text-center pt-8 pb-4">
              <button className="text-sm font-bold text-stone-400 hover:text-white transition-colors">Load Older Notifications</button>
            </div>
            
          </div>
          
          {/* Desktop Settings / Sidebar */}
          <aside className="w-full lg:w-72 shrink-0 hidden lg:block">
            <div className="sticky top-[100px] bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 shadow-sm space-y-6">
              <div>
                <h3 className="font-bold text-white mb-2">Notification Preferences</h3>
                <p className="text-xs text-stone-400 leading-relaxed mb-4">Control what you receive and how you are notified across email and push.</p>
                
                <div className="space-y-3 border-t border-white/10 pt-4">
                  <label className="flex items-center justify-between cursor-pointer group">
                    <span className="text-sm font-medium text-stone-300 group-hover:text-white transition-colors">Trip Updates</span>
                    <div className="relative inline-block w-8 h-4 bg-green-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]">
                      <div className="absolute left-[18px] top-[2px] w-3 h-3 bg-white rounded-full transition-all"></div>
                    </div>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer group">
                    <span className="text-sm font-medium text-stone-300 group-hover:text-white transition-colors">Booking Changes</span>
                    <div className="relative inline-block w-8 h-4 bg-green-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]">
                      <div className="absolute left-[18px] top-[2px] w-3 h-3 bg-white rounded-full transition-all"></div>
                    </div>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer group">
                    <span className="text-sm font-medium text-stone-300 group-hover:text-white transition-colors">Severe Weather</span>
                    <div className="relative inline-block w-8 h-4 bg-green-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]">
                      <div className="absolute left-[18px] top-[2px] w-3 h-3 bg-white rounded-full transition-all"></div>
                    </div>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer group">
                    <span className="text-sm font-medium text-stone-300 group-hover:text-white transition-colors">Marketplace Offers</span>
                    <div className="relative inline-block w-8 h-4 bg-white/20 rounded-full">
                      <div className="absolute left-[2px] top-[2px] w-3 h-3 bg-stone-300 rounded-full transition-all"></div>
                    </div>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer group">
                    <span className="text-sm font-medium text-stone-300 group-hover:text-white transition-colors">AI Recommendations</span>
                    <div className="relative inline-block w-8 h-4 bg-green-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]">
                      <div className="absolute left-[18px] top-[2px] w-3 h-3 bg-white rounded-full transition-all"></div>
                    </div>
                  </label>
                </div>
              </div>
              
              <div className="border-t border-white/10 pt-4">
                <button className="text-xs font-bold text-green-400 hover:text-green-300 hover:underline transition-colors">Advanced Settings →</button>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Mobile Sticky Action Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-black/50 backdrop-blur-md border-t border-white/10 p-3 pb-safe z-50 shadow-[0_-4px_15px_rgba(0,0,0,0.5)] flex items-center justify-between gap-3">
        <button onClick={() => onNavigate('/home')} className="flex flex-col items-center gap-1 text-stone-500 hover:text-stone-300 w-16 transition-colors">
          <span className="text-xl">🏠</span>
          <span className="text-[10px] font-bold">Home</span>
        </button>
        <button onClick={() => onNavigate('/explore')} className="flex flex-col items-center gap-1 text-stone-500 hover:text-stone-300 w-16 transition-colors">
          <span className="text-xl">🗺️</span>
          <span className="text-[10px] font-bold">Explore</span>
        </button>
        <button onClick={() => onNavigate('/ai-planner')} className="flex flex-col items-center gap-1 text-stone-500 hover:text-stone-300 w-16 transition-colors">
          <span className="text-xl">🤖</span>
          <span className="text-[10px] font-bold">Plan</span>
        </button>
        <button onClick={() => onNavigate('/saved')} className="flex flex-col items-center gap-1 text-stone-500 hover:text-stone-300 w-16 transition-colors">
          <span className="text-xl">♥</span>
          <span className="text-[10px] font-bold">Saved</span>
        </button>
        <button onClick={() => onNavigate('/profile')} className="flex flex-col items-center gap-1 text-stone-500 hover:text-stone-300 w-16 transition-colors">
          <span className="text-xl">👤</span>
          <span className="text-[10px] font-bold">Profile</span>
        </button>
      </div>

      </div>
    </CinematicLayout>
  )
}
