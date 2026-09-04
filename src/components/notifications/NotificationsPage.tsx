import { useState } from 'react'

export interface NotificationsPageProps {
  onNavigate: (href: string) => void
}

export function NotificationsPage({ onNavigate }: NotificationsPageProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'unread' | 'important' | 'trip' | 'booking' | 'shopping'>('all')

  // Removed redundant TopNav

  const tabs = [
    { id: 'all', label: 'All' },
    { id: 'unread', label: 'Unread' },
    { id: 'important', label: 'Important' },
    { id: 'trip', label: 'Trip' },
    { id: 'booking', label: 'Booking' },
    { id: 'shopping', label: 'Shopping' }
  ]

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-800 pb-24 lg:pb-0 flex flex-col">
      
      {/* Header */}
      <div className="bg-white border-b border-stone-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 md:py-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl md:text-4xl font-serif text-green-950">Notifications</h1>
                <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-sm">5 Unread</span>
              </div>
              <p className="text-stone-500 font-medium max-w-2xl">Stay updated about your trips, bookings, destinations, and saved items.</p>
            </div>
            <div className="flex gap-3">
              <button className="text-sm font-bold text-stone-600 bg-stone-100 px-4 py-2 rounded-lg hover:bg-stone-200 transition-colors">Mark All as Read</button>
              <button className="text-sm font-bold text-stone-600 border border-stone-200 bg-white px-4 py-2 rounded-lg hover:bg-stone-50 transition-colors">⚙️ Settings</button>
            </div>
          </div>

          <div className="flex gap-6 overflow-x-auto hide-scrollbar">
            {tabs.map(tab => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`pb-4 text-sm font-bold capitalize whitespace-nowrap transition-colors border-b-2 ${activeTab === tab.id ? 'text-green-700 border-green-700' : 'text-stone-500 border-transparent hover:text-stone-800'}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 w-full flex-1">
        
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Main Feed */}
          <div className="flex-1 space-y-4">
            
            {/* Critical Alert */}
            <div className="bg-red-50 border-l-4 border-red-600 rounded-r-xl p-4 md:p-5 shadow-sm relative flex gap-4 items-start group">
              <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="w-8 h-8 rounded-full bg-white text-stone-400 hover:text-stone-700 flex items-center justify-center shadow-sm">✕</button>
              </div>
              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-xl shrink-0">⚠️</div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-red-900 flex items-center gap-2">
                    Weather Alert
                    <span className="bg-red-600 text-white text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded font-bold">Unread</span>
                  </h3>
                  <span className="text-xs text-red-700 font-bold">10 min ago</span>
                </div>
                <p className="text-sm text-red-800 font-medium mb-3">Heavy rain is expected near your Day 2 destination (Netarhat). Outdoor activities may be affected.</p>
                <div className="flex items-center gap-3">
                  <button className="text-xs font-bold bg-white text-red-700 border border-red-200 px-3 py-1.5 rounded hover:bg-red-50 transition-colors shadow-sm">View Trip</button>
                  <span className="text-[10px] font-bold text-red-700 uppercase tracking-wider">Source: IMD Ranchi</span>
                </div>
              </div>
            </div>

            {/* Trip Reminder (Unread) */}
            <div className="bg-white border border-stone-200 rounded-xl p-4 md:p-5 shadow-sm relative flex gap-4 items-start group">
              <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="w-8 h-8 rounded-full bg-stone-50 border border-stone-200 text-stone-400 hover:text-stone-700 flex items-center justify-center" title="Mark as read">✓</button>
                <button className="w-8 h-8 rounded-full bg-stone-50 border border-stone-200 text-stone-400 hover:text-stone-700 flex items-center justify-center">✕</button>
              </div>
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-green-500 rounded-l-xl"></div>
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-xl shrink-0">🧳</div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-stone-900 flex items-center gap-2">
                    Trip Reminder
                    <span className="bg-green-600 text-white text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded font-bold">Unread</span>
                  </h3>
                  <span className="text-xs text-stone-500 font-bold">2 hours ago</span>
                </div>
                <p className="text-sm text-stone-900 font-bold mb-3">Your Jharkhand Nature Escape starts tomorrow.</p>
                <button className="text-xs font-bold bg-stone-100 text-stone-700 border border-stone-200 px-3 py-1.5 rounded hover:bg-stone-200 transition-colors">View Trip</button>
              </div>
            </div>

            {/* Booking Confirmed (Unread) */}
            <div className="bg-white border border-stone-200 rounded-xl p-4 md:p-5 shadow-sm relative flex gap-4 items-start group">
              <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="w-8 h-8 rounded-full bg-stone-50 border border-stone-200 text-stone-400 hover:text-stone-700 flex items-center justify-center" title="Mark as read">✓</button>
                <button className="w-8 h-8 rounded-full bg-stone-50 border border-stone-200 text-stone-400 hover:text-stone-700 flex items-center justify-center">✕</button>
              </div>
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-green-500 rounded-l-xl"></div>
              <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-xl shrink-0">✓</div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-stone-900 flex items-center gap-2">
                    Booking Confirmed
                    <span className="bg-green-600 text-white text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded font-bold">Unread</span>
                  </h3>
                  <span className="text-xs text-stone-500 font-bold">5 hours ago</span>
                </div>
                <p className="text-sm text-stone-900 font-bold mb-3">Your experience booking for Dokra Craft Workshop has been confirmed.</p>
                <button className="text-xs font-bold bg-stone-100 text-stone-700 border border-stone-200 px-3 py-1.5 rounded hover:bg-stone-200 transition-colors">View Booking</button>
              </div>
            </div>

            {/* Marketplace Shipped (Unread) */}
            <div className="bg-white border border-stone-200 rounded-xl p-4 md:p-5 shadow-sm relative flex gap-4 items-start group">
              <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="w-8 h-8 rounded-full bg-stone-50 border border-stone-200 text-stone-400 hover:text-stone-700 flex items-center justify-center" title="Mark as read">✓</button>
                <button className="w-8 h-8 rounded-full bg-stone-50 border border-stone-200 text-stone-400 hover:text-stone-700 flex items-center justify-center">✕</button>
              </div>
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-green-500 rounded-l-xl"></div>
              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-xl shrink-0">📦</div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-stone-900 flex items-center gap-2">
                    Order Shipped
                    <span className="bg-green-600 text-white text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded font-bold">Unread</span>
                  </h3>
                  <span className="text-xs text-stone-500 font-bold">Yesterday</span>
                </div>
                <p className="text-sm text-stone-900 font-bold mb-1">Your artisan order (JHK-ORD-4928B) has been shipped.</p>
                <p className="text-xs text-stone-500 mb-3">Tracking: IND-88392100</p>
                <button className="text-xs font-bold bg-stone-100 text-stone-700 border border-stone-200 px-3 py-1.5 rounded hover:bg-stone-200 transition-colors">Track Order</button>
              </div>
            </div>

            {/* AI Trip Suggestion (Unread) */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 md:p-5 shadow-sm relative flex gap-4 items-start group">
              <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="w-8 h-8 rounded-full bg-white border border-stone-200 text-stone-400 hover:text-stone-700 flex items-center justify-center" title="Mark as read">✓</button>
                <button className="w-8 h-8 rounded-full bg-white border border-stone-200 text-stone-400 hover:text-stone-700 flex items-center justify-center">✕</button>
              </div>
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 rounded-l-xl"></div>
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-xl shrink-0">🤖</div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-blue-900 flex items-center gap-2">
                    Trip Suggestion
                    <span className="bg-blue-600 text-white text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded font-bold">Unread</span>
                  </h3>
                  <span className="text-xs text-blue-700 font-bold">Yesterday</span>
                </div>
                <p className="text-sm text-blue-900 font-bold mb-3">You could combine 3 of your saved destinations into a weekend itinerary.</p>
                <button className="text-xs font-bold bg-white text-blue-700 border border-blue-200 px-3 py-1.5 rounded hover:bg-blue-50 transition-colors shadow-sm">View Suggestion</button>
              </div>
            </div>

            <div className="flex items-center gap-4 py-4">
              <div className="h-px bg-stone-200 flex-1"></div>
              <div className="text-xs font-bold uppercase tracking-wider text-stone-400">Earlier</div>
              <div className="h-px bg-stone-200 flex-1"></div>
            </div>

            {/* Price Alert (Read) */}
            <div className="bg-white border border-stone-200 rounded-xl p-4 md:p-5 shadow-sm relative flex gap-4 items-start group opacity-75 hover:opacity-100 transition-opacity">
              <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-xl shrink-0 grayscale">💰</div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-stone-700 flex items-center gap-2">Price Drop</h3>
                  <span className="text-xs text-stone-400">Aug 24</span>
                </div>
                <p className="text-sm text-stone-600 mb-2">A saved product (Handcrafted Bamboo Basket) has decreased in price. Was ₹800, now ₹650.</p>
                <button className="text-xs font-bold text-green-700 hover:underline">View Product</button>
              </div>
            </div>

            {/* AI Notification Digest (Read) */}
            <div className="bg-stone-50 border border-stone-200 rounded-xl p-4 md:p-5 shadow-sm relative flex gap-4 items-start group opacity-75 hover:opacity-100 transition-opacity">
              <div className="w-10 h-10 rounded-full bg-white border border-stone-200 flex items-center justify-center text-xl shrink-0 grayscale">🤖</div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-stone-700 flex items-center gap-2">Daily Travel Brief <span className="bg-stone-200 text-stone-600 text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded font-bold">AI Summary</span></h3>
                  <span className="text-xs text-stone-400">Aug 23</span>
                </div>
                <ul className="text-sm text-stone-600 mb-3 space-y-1 ml-4 list-disc">
                  <li>Your upcoming stay at Betla Eco Lodge is confirmed.</li>
                  <li>Weather in Ranchi is expected to be sunny this weekend.</li>
                </ul>
              </div>
            </div>

            {/* Payment Failed (Read) */}
            <div className="bg-white border border-stone-200 rounded-xl p-4 md:p-5 shadow-sm relative flex gap-4 items-start group opacity-75 hover:opacity-100 transition-opacity">
              <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-xl shrink-0 grayscale">💳</div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-stone-700 flex items-center gap-2">Payment Failed</h3>
                  <span className="text-xs text-stone-400">Aug 22</span>
                </div>
                <p className="text-sm text-stone-600 mb-3">Your payment for marketplace order could not be completed.</p>
                <button className="text-xs font-bold text-stone-500 bg-stone-100 border border-stone-200 px-3 py-1.5 rounded hover:bg-stone-200 transition-colors">Try Again</button>
              </div>
            </div>

            <div className="text-center pt-8 pb-4">
              <button className="text-sm font-bold text-stone-500 hover:text-stone-900 transition-colors">Load Older Notifications</button>
            </div>
            
          </div>
          
          {/* Desktop Settings / Sidebar */}
          <aside className="w-full lg:w-72 shrink-0 hidden lg:block">
            <div className="sticky top-[100px] bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-6">
              <div>
                <h3 className="font-bold text-stone-900 mb-2">Notification Preferences</h3>
                <p className="text-xs text-stone-500 leading-relaxed mb-4">Control what you receive and how you are notified across email and push.</p>
                
                <div className="space-y-3 border-t border-stone-100 pt-4">
                  <label className="flex items-center justify-between cursor-pointer group">
                    <span className="text-sm font-medium text-stone-700 group-hover:text-stone-900 transition-colors">Trip Updates</span>
                    <div className="relative inline-block w-8 h-4 bg-green-500 rounded-full">
                      <div className="absolute left-[18px] top-[2px] w-3 h-3 bg-white rounded-full transition-all"></div>
                    </div>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer group">
                    <span className="text-sm font-medium text-stone-700 group-hover:text-stone-900 transition-colors">Booking Changes</span>
                    <div className="relative inline-block w-8 h-4 bg-green-500 rounded-full">
                      <div className="absolute left-[18px] top-[2px] w-3 h-3 bg-white rounded-full transition-all"></div>
                    </div>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer group">
                    <span className="text-sm font-medium text-stone-700 group-hover:text-stone-900 transition-colors">Severe Weather</span>
                    <div className="relative inline-block w-8 h-4 bg-green-500 rounded-full">
                      <div className="absolute left-[18px] top-[2px] w-3 h-3 bg-white rounded-full transition-all"></div>
                    </div>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer group">
                    <span className="text-sm font-medium text-stone-700 group-hover:text-stone-900 transition-colors">Marketplace Offers</span>
                    <div className="relative inline-block w-8 h-4 bg-stone-300 rounded-full">
                      <div className="absolute left-[2px] top-[2px] w-3 h-3 bg-white rounded-full transition-all"></div>
                    </div>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer group">
                    <span className="text-sm font-medium text-stone-700 group-hover:text-stone-900 transition-colors">AI Recommendations</span>
                    <div className="relative inline-block w-8 h-4 bg-green-500 rounded-full">
                      <div className="absolute left-[18px] top-[2px] w-3 h-3 bg-white rounded-full transition-all"></div>
                    </div>
                  </label>
                </div>
              </div>
              
              <div className="border-t border-stone-100 pt-4">
                <button className="text-xs font-bold text-green-700 hover:underline">Advanced Settings →</button>
              </div>
            </div>
          </aside>
        </div>
      </main>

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
        <button onClick={() => onNavigate('/saved')} className="flex flex-col items-center gap-1 text-stone-500 w-16">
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
