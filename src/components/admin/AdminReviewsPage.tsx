import { useState } from 'react'

export interface AdminReviewsPageProps {
  onNavigate: (href: string) => void
}

type TabId = 'all' | 'pending' | 'reported' | 'ai-flagged' | 'approved' | 'removed' | 'appeals'

export function AdminReviewsPage({ onNavigate }: AdminReviewsPageProps) {
  const [activeTab, setActiveTab] = useState<TabId>('pending')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [selectedReview, setSelectedReview] = useState<string | null>(null)
  
  // Modals state
  const [showRemoveModal, setShowRemoveModal] = useState(false)
  const [showApproveModal, setShowApproveModal] = useState(false)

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
                      tab.id === 'reviews'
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
                <h1 className="text-2xl font-serif text-green-950">Reviews & Moderation</h1>
                <p className="text-stone-500 text-sm mt-1">Monitor reviews, resolve reports, and maintain trustworthy community content.</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 border border-stone-200 hover:bg-stone-50 text-stone-700 font-medium rounded-lg text-sm transition-colors">
                Export
              </button>
              <button className="px-4 py-2 border border-stone-200 hover:bg-stone-50 text-stone-700 font-medium rounded-lg text-sm transition-colors">
                Refresh
              </button>
              <button className="px-4 py-2 bg-stone-800 hover:bg-stone-900 text-white font-medium rounded-lg text-sm transition-colors shadow-sm flex items-center gap-2">
                Moderation Settings
              </button>
            </div>
          </div>

          {/* Nav Tabs */}
          <div className="mt-6 -mb-6 overflow-x-auto hide-scrollbar">
            <div className="flex gap-6 border-b border-stone-200 min-w-max px-2">
              {[
                { id: 'all', label: 'All Reviews' },
                { id: 'pending', label: 'Pending Review' },
                { id: 'reported', label: 'Reported' },
                { id: 'ai-flagged', label: 'AI Flagged' },
                { id: 'approved', label: 'Approved' },
                { id: 'removed', label: 'Removed' },
                { id: 'appeals', label: 'Appeals' },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as TabId)}
                  className={`pb-3 text-sm font-medium transition-colors relative whitespace-nowrap flex items-center gap-2 ${
                    activeTab === tab.id
                      ? 'text-green-700'
                      : 'text-stone-500 hover:text-stone-800'
                  }`}
                >
                  {tab.id === 'reported' && <span className="text-red-500">🚩</span>}
                  {tab.id === 'ai-flagged' && <span>🤖</span>}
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
                <span className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">⭐ Total Reviews</span>
                <span className="text-2xl font-serif text-green-950">18,421</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-yellow-200 shadow-sm flex flex-col justify-between bg-yellow-50/50">
                <span className="text-yellow-700 text-xs font-medium uppercase tracking-wider mb-1">🟡 Pending Review</span>
                <span className="text-2xl font-serif text-yellow-900">84</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-red-200 shadow-sm flex flex-col justify-between bg-red-50/50">
                <span className="text-red-700 text-xs font-medium uppercase tracking-wider mb-1">🚩 Reported</span>
                <span className="text-2xl font-serif text-red-900">28</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-purple-200 shadow-sm flex flex-col justify-between bg-purple-50/50">
                <span className="text-purple-700 text-xs font-medium uppercase tracking-wider mb-1">🤖 AI Flagged</span>
                <span className="text-2xl font-serif text-purple-900">42</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
                <span className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">🟢 Approved Today</span>
                <span className="text-2xl font-serif text-green-700">126</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
                <span className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">🔴 Removed Today</span>
                <span className="text-2xl font-serif text-red-700">8</span>
              </div>
            </div>

            {/* Moderation Queue Tab (Pending/Reported/AI Flagged logic combination mock) */}
            <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden flex flex-col">
              {/* Search & Filters */}
              <div className="p-4 border-b border-stone-200 flex flex-col md:flex-row gap-4 items-center bg-stone-50/50">
                <div className="relative flex-1 w-full">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400">🔍</span>
                  <input 
                    type="text" 
                    placeholder="Review text, user, destination, booking ID..." 
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-green-600/20 focus:border-green-600 text-sm"
                  />
                </div>
                <div className="flex gap-2 w-full md:w-auto overflow-x-auto hide-scrollbar pb-2 md:pb-0">
                  <select className="px-3 py-2 bg-white border border-stone-200 rounded-lg text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-green-600/20">
                    <option>Content Type</option>
                    <option>Destination</option>
                    <option>Eco Stay</option>
                    <option>Experience</option>
                    <option>Marketplace Product</option>
                  </select>
                  <select className="px-3 py-2 bg-white border border-stone-200 rounded-lg text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-green-600/20">
                    <option>Rating</option>
                    <option>1 Star</option>
                    <option>2 Stars</option>
                    <option>3 Stars</option>
                    <option>4 Stars</option>
                    <option>5 Stars</option>
                  </select>
                  <select className="px-3 py-2 bg-white border border-stone-200 rounded-lg text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-green-600/20">
                    <option>Report Reason</option>
                    <option>Spam</option>
                    <option>Abuse</option>
                    <option>False Information</option>
                    <option>Harassment</option>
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
                      <th className="px-4 py-3 w-1/3">Review Fragment</th>
                      <th className="px-4 py-3">User</th>
                      <th className="px-4 py-3">Content target</th>
                      <th className="px-4 py-3 text-right">Rating</th>
                      <th className="px-4 py-3 text-center">Reports</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200 text-stone-700">
                    <tr className="hover:bg-stone-50 transition-colors">
                      <td className="px-4 py-3 font-medium text-stone-900 cursor-pointer hover:text-green-700 truncate max-w-[300px]" onClick={() => setSelectedReview('REV-001')}>
                        "Beautiful experience and very welcoming host. We learned so much."
                      </td>
                      <td className="px-4 py-3">Bipin Nayak</td>
                      <td className="px-4 py-3 text-stone-600">Traditional Craft Workshop</td>
                      <td className="px-4 py-3 text-right text-amber-500 font-bold">⭐⭐⭐⭐⭐</td>
                      <td className="px-4 py-3 text-center text-stone-400">0</td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-yellow-50 text-yellow-700 text-xs font-medium border border-yellow-200/50">
                          🟡 Pending
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button className="text-green-700 hover:text-green-800 font-medium text-xs px-3 py-1.5 bg-green-50 rounded" onClick={() => setSelectedReview('REV-001')}>Review</button>
                      </td>
                    </tr>
                    <tr className="hover:bg-red-50/50 transition-colors bg-red-50/20">
                      <td className="px-4 py-3 font-medium text-stone-900 cursor-pointer hover:text-red-700 truncate max-w-[300px]" onClick={() => setSelectedReview('REV-002')}>
                        <span className="text-red-500 mr-2">🚩</span>
                        "Terrible host! The place was completely different from pictures. SCAM!"
                      </td>
                      <td className="px-4 py-3">Anjali P.</td>
                      <td className="px-4 py-3 text-stone-600">Hill View Eco Lodge</td>
                      <td className="px-4 py-3 text-right text-amber-500 font-bold">⭐</td>
                      <td className="px-4 py-3 text-center font-bold text-red-600">3</td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-yellow-50 text-yellow-700 text-xs font-medium border border-yellow-200/50">
                          🟡 Reported
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button className="text-red-700 hover:text-red-800 font-medium text-xs px-3 py-1.5 bg-red-100 rounded" onClick={() => setSelectedReview('REV-002')}>Review Report</button>
                      </td>
                    </tr>
                    <tr className="hover:bg-purple-50/50 transition-colors bg-purple-50/20">
                      <td className="px-4 py-3 font-medium text-stone-900 cursor-pointer hover:text-purple-700 truncate max-w-[300px]" onClick={() => setSelectedReview('REV-003')}>
                        <span className="mr-2">🤖</span>
                        "Buy cheap followers here at www.spam.xyz!"
                      </td>
                      <td className="px-4 py-3">BotUser99</td>
                      <td className="px-4 py-3 text-stone-600">Netarhat Sunrise Point</td>
                      <td className="px-4 py-3 text-right text-amber-500 font-bold">⭐⭐⭐⭐⭐</td>
                      <td className="px-4 py-3 text-center text-stone-400">0</td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-purple-50 text-purple-700 text-xs font-medium border border-purple-200/50">
                          AI Flagged
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button className="text-purple-700 hover:text-purple-800 font-medium text-xs px-3 py-1.5 bg-purple-100 rounded" onClick={() => setSelectedReview('REV-003')}>Review Flag</button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Review Details Drawer */}
      {selectedReview && (
        <>
          <div className="fixed inset-0 bg-black/30 z-50 transition-opacity" onClick={() => setSelectedReview(null)} />
          <div className="fixed inset-y-0 right-0 w-full md:w-[600px] bg-white z-50 shadow-2xl flex flex-col transform transition-transform duration-300">
            <div className="px-6 py-4 border-b border-stone-200 flex justify-between items-start bg-stone-50">
              <div>
                <h2 className="text-xl font-serif text-stone-800 flex items-center gap-3">
                  Review Details
                  <span className="text-sm font-sans font-medium px-2 py-0.5 bg-yellow-100 text-yellow-800 rounded">Pending Moderation</span>
                </h2>
                <div className="text-sm text-stone-500 mt-1">ID: {selectedReview}</div>
              </div>
              <button onClick={() => setSelectedReview(null)} className="text-stone-400 hover:text-stone-600 text-2xl font-light">&times;</button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              
              {/* Review Content */}
              <section className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex gap-1 text-xl text-amber-500">
                    {selectedReview === 'REV-001' ? '⭐⭐⭐⭐⭐' : selectedReview === 'REV-002' ? '⭐' : '⭐⭐⭐⭐⭐'}
                  </div>
                  <div className="flex items-center gap-1 text-green-700 font-medium text-xs bg-green-50 px-2 py-1 rounded border border-green-100">
                    <span className="bg-green-100 p-0.5 rounded-full">✓</span> Verified Booking
                  </div>
                </div>
                <h3 className="font-bold text-lg text-stone-900 mb-2">
                  {selectedReview === 'REV-001' ? 'Traditional Craft Workshop' : selectedReview === 'REV-002' ? 'Hill View Eco Lodge' : 'Netarhat Sunrise Point'}
                </h3>
                <blockquote className="text-stone-700 italic border-l-4 border-stone-200 pl-4 mb-4">
                  {selectedReview === 'REV-001' && "Beautiful experience and very welcoming host. We learned so much about the local culture and the techniques were fascinating. Highly recommended!"}
                  {selectedReview === 'REV-002' && "Terrible host! The place was completely different from pictures. SCAM! Do not book this place. We were forced to leave early."}
                  {selectedReview === 'REV-003' && "Buy cheap followers here at www.spam.xyz!"}
                </blockquote>
                
                <div className="grid grid-cols-2 gap-4 text-sm text-stone-600 pt-4 border-t border-stone-100">
                  <div>
                    <span className="block text-xs text-stone-400 uppercase tracking-wider mb-1">Reviewer</span>
                    <span className="font-medium text-stone-800">
                      {selectedReview === 'REV-001' ? 'Bipin Nayak (USR-142)' : selectedReview === 'REV-002' ? 'Anjali P. (USR-928)' : 'BotUser99 (USR-999)'}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-stone-400 uppercase tracking-wider mb-1">Submitted</span>
                    <span className="font-medium text-stone-800">Oct 12, 2026 (10:42 AM)</span>
                  </div>
                  <div>
                    <span className="block text-xs text-stone-400 uppercase tracking-wider mb-1">Booking ID</span>
                    <span className="font-mono text-stone-800">BKG-98421</span>
                  </div>
                  <div>
                    <span className="block text-xs text-stone-400 uppercase tracking-wider mb-1">Helpful Votes</span>
                    <span className="font-medium text-stone-800">0</span>
                  </div>
                </div>
              </section>

              {/* Moderation Flags / Reports */}
              {selectedReview === 'REV-002' && (
                <section className="bg-red-50/50 rounded-xl p-5 border border-red-200/50">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-lg">🚩</span>
                    <h3 className="text-sm font-bold text-red-900 uppercase tracking-wider">Report Queue (3 Reports)</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="bg-white p-3 rounded border border-red-100 text-sm">
                      <div className="flex justify-between text-xs text-stone-500 mb-1">
                        <span>Reported by Host (HST-11)</span>
                        <span>Today, 11:05 AM</span>
                      </div>
                      <div className="font-medium text-red-800 mb-1">Reason: False Information / Defamation</div>
                      <p className="text-stone-700">Guest arrived intoxicated and caused a disturbance. We asked them to leave. Review is retaliatory.</p>
                    </div>
                  </div>
                </section>
              )}

              {/* AI Moderation Assistant */}
              <section className="bg-purple-50/30 rounded-xl p-5 border border-purple-200/50">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🤖</span>
                    <h3 className="text-sm font-bold text-purple-900 uppercase tracking-wider">AI Moderation Assistant</h3>
                  </div>
                </div>
                
                {selectedReview === 'REV-001' && (
                  <div className="space-y-3">
                    <div className="flex justify-between items-center bg-white p-3 rounded border border-purple-100 text-sm">
                      <span className="text-stone-700">Toxicity & Abuse</span>
                      <span className="text-green-600 font-medium flex items-center gap-1">✓ Clean</span>
                    </div>
                    <div className="flex justify-between items-center bg-white p-3 rounded border border-purple-100 text-sm">
                      <span className="text-stone-700">Sentiment</span>
                      <span className="text-green-600 font-medium">Positive (98%)</span>
                    </div>
                  </div>
                )}

                {selectedReview === 'REV-002' && (
                  <div className="space-y-3">
                    <div className="flex justify-between items-center bg-white p-3 rounded border border-purple-100 text-sm">
                      <span className="text-stone-700">Toxicity & Abuse</span>
                      <span className="text-yellow-600 font-medium flex items-center gap-1">⚠️ Borderline (Hostility)</span>
                    </div>
                    <div className="flex justify-between items-center bg-white p-3 rounded border border-purple-100 text-sm">
                      <span className="text-stone-700">Information Conflict</span>
                      <span className="text-red-600 font-medium">Host Dispute Detected</span>
                    </div>
                    <p className="text-xs text-purple-800 mt-2 px-1">AI Recommendation: Investigate chat history between guest and host before ruling on retaliatory claim.</p>
                  </div>
                )}

                {selectedReview === 'REV-003' && (
                  <div className="space-y-3">
                    <div className="flex justify-between items-center bg-white p-3 rounded border border-red-100 text-sm bg-red-50/50">
                      <span className="text-red-800 font-bold">Potential Spam</span>
                      <span className="text-red-600 font-bold">99% Confidence</span>
                    </div>
                    <p className="text-xs text-purple-800 mt-2 px-1">Signals: Contains external URL pattern, unusual submission timing, device fingerprint matches known botnet.</p>
                  </div>
                )}
              </section>

              {/* Reviewer History */}
              <section className="space-y-4">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider border-b border-stone-200 pb-2">Reviewer History Snapshot</h3>
                <div className="grid grid-cols-4 gap-4 text-center">
                  <div className="bg-stone-50 p-3 rounded-lg border border-stone-200">
                    <div className="text-[10px] text-stone-500 uppercase tracking-wider mb-1">Total Reviews</div>
                    <div className="text-lg font-medium text-stone-900">{selectedReview === 'REV-003' ? '1' : '12'}</div>
                  </div>
                  <div className="bg-stone-50 p-3 rounded-lg border border-stone-200">
                    <div className="text-[10px] text-stone-500 uppercase tracking-wider mb-1">Verified</div>
                    <div className="text-lg font-medium text-green-700">{selectedReview === 'REV-003' ? '0' : '12'}</div>
                  </div>
                  <div className="bg-stone-50 p-3 rounded-lg border border-stone-200">
                    <div className="text-[10px] text-stone-500 uppercase tracking-wider mb-1">Reported</div>
                    <div className="text-lg font-medium text-stone-900">{selectedReview === 'REV-002' ? '3' : '0'}</div>
                  </div>
                  <div className="bg-stone-50 p-3 rounded-lg border border-stone-200">
                    <div className="text-[10px] text-stone-500 uppercase tracking-wider mb-1">Removed</div>
                    <div className="text-lg font-medium text-stone-900">0</div>
                  </div>
                </div>
              </section>
              
              {/* Internal Notes */}
              <section className="space-y-3">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider flex justify-between">
                  Internal Moderator Notes <span className="text-xs text-stone-400 font-normal normal-case">Admin Only</span>
                </h3>
                <textarea rows={2} placeholder="Add moderator note..." className="w-full px-3 py-2 text-sm rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20"></textarea>
                <button className="text-xs font-medium text-stone-700 border border-stone-300 px-3 py-1.5 rounded hover:bg-stone-100">Save Note</button>
              </section>
            </div>
            
            {/* Moderation Actions */}
            <div className="p-4 border-t border-stone-200 bg-stone-50 grid grid-cols-2 gap-3">
              <button 
                onClick={() => setShowRemoveModal(true)}
                className="py-2.5 text-red-700 bg-white border border-red-200 hover:bg-red-50 font-medium rounded-lg text-sm transition-colors"
              >
                Remove Review
              </button>
              <button 
                onClick={() => setShowApproveModal(true)}
                className="py-2.5 bg-green-700 hover:bg-green-800 text-white font-medium rounded-lg text-sm transition-colors shadow-sm"
              >
                Approve Review
              </button>
              <button className="col-span-2 py-2 text-stone-600 bg-white border border-stone-200 hover:bg-stone-100 font-medium rounded-lg text-sm transition-colors">
                Hide Pending Investigation
              </button>
            </div>
          </div>
        </>
      )}

      {/* Approve Modal */}
      {showApproveModal && (
        <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-sm w-full p-6">
            <h3 className="text-lg font-serif text-stone-900 mb-2">Approve Review?</h3>
            <p className="text-sm text-stone-600 mb-6">This review will be visible publicly on the platform immediately.</p>
            <div className="flex gap-3 justify-end">
              <button onClick={() => setShowApproveModal(false)} className="px-4 py-2 text-stone-600 font-medium text-sm">Cancel</button>
              <button onClick={() => { setShowApproveModal(false); setSelectedReview(null); }} className="px-4 py-2 bg-green-700 text-white rounded font-medium text-sm">Approve</button>
            </div>
          </div>
        </div>
      )}

      {/* Remove Modal */}
      {showRemoveModal && (
        <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <h3 className="text-lg font-serif text-stone-900 mb-2">Remove Review</h3>
            <p className="text-sm text-stone-600 mb-4">Select the policy violation reason for removing this content. The record will be kept for audit purposes.</p>
            
            <div className="space-y-4 mb-6">
              <div>
                <label className="block font-medium text-sm text-stone-700 mb-1">Reason for Removal</label>
                <select className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20 text-sm">
                  <option>Spam</option>
                  <option>Harassment</option>
                  <option>Personal Information</option>
                  <option>Fraudulent Content</option>
                  <option>Off-topic</option>
                  <option>Hate/Abusive Content</option>
                  <option>False or Manipulated Content</option>
                </select>
              </div>
              <div>
                <label className="block font-medium text-sm text-stone-700 mb-1">Moderator Note (Required)</label>
                <textarea rows={2} className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600/20 text-sm" placeholder="Reasoning for audit log..."></textarea>
              </div>
              <label className="flex items-center gap-2 text-sm text-stone-700">
                <input type="checkbox" defaultChecked className="rounded text-green-600" /> Notify Reviewer
              </label>
            </div>

            <div className="flex gap-3 justify-end">
              <button onClick={() => setShowRemoveModal(false)} className="px-4 py-2 text-stone-600 font-medium text-sm">Cancel</button>
              <button onClick={() => { setShowRemoveModal(false); setSelectedReview(null); }} className="px-4 py-2 bg-red-600 text-white rounded font-medium text-sm hover:bg-red-700">Confirm Removal</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
