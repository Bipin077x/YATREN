import { useState } from 'react'

export interface AdminBookingsPageProps {
  onNavigate: (href: string) => void
}

type TabType = 'all' | 'stays' | 'experiences' | 'activities' | 'upcoming' | 'completed' | 'cancelled' | 'refunds'

interface BookingItem {
  id: string
  traveler: string
  type: 'Eco Stay' | 'Experience' | 'Activity'
  details: string
  dateRange: string
  amount: number
  paymentStatus: 'Paid' | 'Pending' | 'Failed' | 'Refunded'
  status: 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled' | 'failed'
}

const INITIAL_BOOKINGS: BookingItem[] = [
  {
    id: 'JHE-ST10284',
    traveler: 'Bipin Nayak',
    type: 'Eco Stay',
    details: 'Forest Eco Homestay (Forest View Room)',
    dateRange: '12–14 Oct 2026',
    amount: 3600,
    paymentStatus: 'Paid',
    status: 'confirmed'
  },
  {
    id: 'JHE-EXP10291',
    traveler: 'Rahul Sharma',
    type: 'Experience',
    details: 'Traditional Handicraft Workshop',
    dateRange: '13 Oct 2026',
    amount: 1600,
    paymentStatus: 'Paid',
    status: 'confirmed'
  },
  {
    id: 'JHE-ST10302',
    traveler: 'Ananya Singh',
    type: 'Eco Stay',
    details: 'Community Homestay (Pine View Cabin)',
    dateRange: '18–20 Oct 2026',
    amount: 3000,
    paymentStatus: 'Pending',
    status: 'pending'
  },
  {
    id: 'JHE-EXP10255',
    traveler: 'Amit Kumar',
    type: 'Experience',
    details: 'Guided Forest Walk',
    dateRange: '10 Oct 2026',
    amount: 700,
    paymentStatus: 'Refunded',
    status: 'cancelled'
  }
]

export function AdminBookingsPage({ onNavigate }: AdminBookingsPageProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<TabType>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [bookings, setBookings] = useState<BookingItem[]>(INITIAL_BOOKINGS)

  // Booking Detail state
  const [selectedBooking, setSelectedBooking] = useState<BookingItem | null>(null)
  
  // Modals for admin actions
  const [showCancelModal, setShowCancelModal] = useState(false)
  const [showRefundModal, setShowRefundModal] = useState(false)
  const [showRescheduleModal, setShowRescheduleModal] = useState(false)
  
  // Form input for rescheduling
  const [newDateRange, setNewDateRange] = useState('')

  // Internal notes
  const [internalNotes, setInternalNotes] = useState('Provider contacted regarding availability conflict.')
  const [noteInput, setNoteInput] = useState('')

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault()
    if (!noteInput.trim()) return
    setInternalNotes(prev => `${prev}\n- ${noteInput}`)
    setNoteInput('')
  }

  const handleCancelBooking = () => {
    if (!selectedBooking) return
    const updated = bookings.map(b => 
      b.id === selectedBooking.id 
        ? { ...b, status: 'cancelled' as const, paymentStatus: 'Refunded' as const } 
        : b
    )
    setBookings(updated)
    setSelectedBooking({ ...selectedBooking, status: 'cancelled', paymentStatus: 'Refunded' })
    setShowCancelModal(false)
  }

  const handleReschedule = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedBooking || !newDateRange) return
    const updated = bookings.map(b => 
      b.id === selectedBooking.id 
        ? { ...b, dateRange: newDateRange } 
        : b
    )
    setBookings(updated)
    setSelectedBooking({ ...selectedBooking, dateRange: newDateRange })
    setShowRescheduleModal(false)
    setNewDateRange('')
  }

  const TABS = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊', route: '/admin' },
    { id: 'destinations', label: 'Destinations', icon: '📍', route: '/admin-destinations' },
    { id: 'gis', label: 'GIS Management', icon: '🗺️', route: '/admin' },
    { id: 'eco', label: 'Eco Tourism', icon: '🌿', route: '/admin-eco' },
    { id: 'culture', label: 'Culture & Heritage', icon: '🏺', route: '/admin-culture' },
    { id: 'experiences', label: 'Local Experiences', icon: '🏘️', route: '/admin-experiences' },
    { id: 'marketplace', label: 'Marketplace', icon: '🛍️', route: '/admin-marketplace' },
    { id: 'users', label: 'Users & Roles', icon: '👥', route: '/admin-users' },
    { id: 'bookings', label: 'Bookings', icon: '📅', route: '/admin-bookings' },
    { id: 'reviews', label: 'Reviews', icon: '⭐', route: '/admin' },
    { id: 'notifications', label: 'Notifications', icon: '🔔', route: '/admin-notifications' },
    { id: 'sos', label: 'Safety & SOS', icon: '🚨', route: '/admin' },
    { id: 'analytics', label: 'Analytics', icon: '📈', route: '/admin-analytics' },
    { id: 'settings', label: 'Settings', icon: '⚙️', route: '/admin' },
  ]

  const filteredBookings = bookings.filter(b => {
    const matchesSearch = b.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          b.traveler.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          b.details.toLowerCase().includes(searchQuery.toLowerCase())
    if (activeTab === 'stays') return matchesSearch && b.type === 'Eco Stay'
    if (activeTab === 'experiences') return matchesSearch && b.type === 'Experience'
    if (activeTab === 'activities') return matchesSearch && b.type === 'Activity'
    if (activeTab === 'upcoming') return matchesSearch && (b.status === 'confirmed' || b.status === 'pending')
    if (activeTab === 'completed') return matchesSearch && b.status === 'completed'
    if (activeTab === 'cancelled') return matchesSearch && b.status === 'cancelled'
    if (activeTab === 'refunds') return matchesSearch && b.paymentStatus === 'Refunded'
    return matchesSearch
  })

  return (
    <div className="min-h-screen bg-[#f4f7f5] font-sans flex text-[#1a3d2b] relative font-medium">
      
      {/* ── 1. Admin Sidebar ── */}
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
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${tab.id === 'bookings' ? 'bg-[#1a3d2b] text-white' : 'text-[#5a4538] hover:bg-[#faf8f4]'}`}
            >
              <span className="text-lg opacity-90">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>
        
        <div className="p-4 border-t border-[#ebe4d6] bg-[#faf8f4]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-[#1a3d2b] text-white font-bold flex items-center justify-center">A</div>
            <div>
              <p className="text-xs font-bold text-[#1a3d2b]">Admin Profile</p>
              <p className="text-[10px] text-[#5a4538] font-semibold">Administrator</p>
            </div>
          </div>
          <button onClick={() => onNavigate('/home')} className="w-full text-center text-xs font-bold text-red-700 bg-red-50 hover:bg-red-100 py-2.5 rounded-xl transition-colors font-bold uppercase tracking-wider">
            Sign Out
          </button>
        </div>
      </aside>

      {/* ── Main Content Container ── */}
      <div className="flex-1 overflow-y-auto min-w-0 flex flex-col">
        
        {/* Header bar */}
        <header className="bg-white border-b border-[#ebe4d6] py-4 px-6 sm:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="text-xl lg:hidden">☰</button>
            <div>
              <h1 className="text-2xl font-bold text-[#1a3d2b] tracking-tight">Booking Management</h1>
              <p className="text-xs text-[#5a4538] mt-0.5 font-medium">Monitor reservations, payments, cancellations, and booking operations.</p>
            </div>
          </div>
          <div className="flex gap-2 text-xs font-bold uppercase tracking-wider">
            <button className="bg-[#1a3d2b] hover:bg-[#245c3a] text-white px-4 py-2.5 rounded-xl shadow transition-colors">
              + Create Booking
            </button>
            <button className="bg-white hover:bg-[#faf8f4] border border-[#245c3a]/15 text-[#1a3d2b] px-3 py-2.5 rounded-xl transition-colors">
              Export
            </button>
          </div>
        </header>

        {/* Dashboard Area */}
        <main className="p-6 sm:p-8 max-w-[1440px] mx-auto w-full space-y-8 flex-1">
          
          {/* 3. Booking KPIs */}
          <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
            {[
              { label: "Today's Bookings", val: '184' },
              { label: 'Confirmed', val: '1,284' },
              { label: 'Pending', val: '86' },
              { label: 'Cancelled', val: '42' },
              { label: 'Booking Value', val: '₹8.4L' },
              { label: 'Pending Payments', val: '₹42K' }
            ].map((kpi, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-4 border border-[#245c3a]/10 text-center shadow-sm">
                <span className="text-[10px] font-bold text-[#5a4538] block uppercase tracking-wider mb-1">{kpi.label}</span>
                <span className="text-2xl font-extrabold text-[#1a3d2b]">{kpi.val}</span>
              </div>
            ))}
          </div>

          {/* Table Filters & Tabs */}
          <div className="bg-white rounded-3xl p-6 border border-[#ebe4d6] shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-100 pb-4">
              <div className="flex gap-2 overflow-x-auto w-full sm:w-auto font-bold text-xs uppercase tracking-wider">
                {(['all', 'stays', 'experiences', 'activities', 'upcoming', 'completed', 'cancelled', 'refunds'] as TabType[]).map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 rounded-xl transition-colors flex-shrink-0 ${activeTab === tab ? 'bg-[#1a3d2b] text-white' : 'text-[#5a4538] hover:bg-[#faf8f4]'}`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="w-full sm:w-64 relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs">🔍</span>
                <input 
                  type="text" 
                  placeholder="Search bookings..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#faf8f4] border border-[#245c3a]/10 rounded-xl pl-9 pr-4 py-2 text-xs text-[#1a3d2b] focus:outline-none focus:ring-1 focus:ring-[#1a3d2b]" 
                />
              </div>
            </div>

            {/* Bookings Data Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-[#245c3a]/10 text-[#5a4538] font-bold uppercase tracking-wider">
                    <th className="py-3 px-4">Booking ID</th>
                    <th className="py-3 px-4">Traveler</th>
                    <th className="py-3 px-4">Type</th>
                    <th className="py-3 px-4">Details</th>
                    <th className="py-3 px-4 text-right">Amount</th>
                    <th className="py-3 px-4">Payment</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-[#1a3d2b]">
                  {filteredBookings.length > 0 ? (
                    filteredBookings.map(b => (
                      <tr key={b.id} className="hover:bg-[#faf8f4] transition-colors font-semibold">
                        <td className="py-4 px-4 font-bold">{b.id}</td>
                        <td className="py-4 px-4 whitespace-nowrap">{b.traveler}</td>
                        <td className="py-4 px-4 whitespace-nowrap">{b.type}</td>
                        <td className="py-4 px-4 max-w-xs truncate">{b.details}</td>
                        <td className="py-4 px-4 text-right font-extrabold">₹{b.amount.toLocaleString()}</td>
                        <td className="py-4 px-4">
                          <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${b.paymentStatus === 'Paid' ? 'text-green-700 bg-green-50' : b.paymentStatus === 'Pending' ? 'text-yellow-700 bg-yellow-50' : 'text-red-700 bg-red-50'}`}>
                            {b.paymentStatus}
                          </span>
                        </td>
                        <td className="py-4 px-4 whitespace-nowrap">
                          {b.status === 'confirmed' ? (
                            <span className="text-[9px] font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full uppercase tracking-wider">🔵 Confirmed</span>
                          ) : b.status === 'pending' ? (
                            <span className="text-[9px] font-bold text-yellow-700 bg-yellow-50 px-2.5 py-1 rounded-full uppercase tracking-wider">🟡 Pending</span>
                          ) : (
                            <span className="text-[9px] font-bold text-red-700 bg-red-50 px-2.5 py-1 rounded-full uppercase tracking-wider">🔴 {b.status}</span>
                          )}
                        </td>
                        <td className="py-4 px-4 text-right whitespace-nowrap">
                          <button onClick={() => setSelectedBooking(b)} className="text-[#1a3d2b] hover:underline font-extrabold mr-3">View</button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={8} className="py-12 text-center text-[#5a4538] font-bold">
                        No bookings found matching the active filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

          </div>

        </main>
      </div>

      {/* ── 9. BOOKING DETAILS SIDEBAR/DRAWER ── */}
      {selectedBooking && (
        <div className="fixed inset-y-0 right-0 w-full sm:w-[480px] bg-white border-l border-[#245c3a]/15 shadow-2xl z-50 flex flex-col justify-between">
          
          {/* Drawer Header */}
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#5a4538] block mb-1">Reservation Info</span>
              <h3 className="text-xl font-bold text-[#1a3d2b]">{selectedBooking.id}</h3>
            </div>
            <button onClick={() => setSelectedBooking(null)} className="text-gray-400 hover:text-gray-600 text-3xl font-light leading-none">&times;</button>
          </div>

          {/* Drawer Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 text-xs font-semibold">
            
            {/* Status overview */}
            <div className="bg-[#faf8f4] p-5 rounded-2xl border border-[#245c3a]/5 flex justify-between items-center">
              <div>
                <span className="text-[10px] text-[#5a4538] block font-bold">Status</span>
                <span className="text-sm font-extrabold uppercase tracking-wider text-[#1a3d2b] block mt-1">{selectedBooking.status}</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-[#5a4538] block font-bold">Transaction</span>
                <span className="text-sm font-extrabold text-[#245c3a] block mt-1">₹{selectedBooking.amount}</span>
              </div>
            </div>

            {/* Booking Details */}
            <div className="space-y-3">
              <h4 className="text-[10px] font-bold uppercase tracking-wider text-[#5a4538]">Details</h4>
              <div className="bg-white rounded-2xl border border-[#ebe4d6] p-4 space-y-3 font-semibold text-[#1a3d2b]">
                <div className="flex justify-between">
                  <span className="text-[#5a4538]">Traveler</span>
                  <span>{selectedBooking.traveler}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5a4538]">Type</span>
                  <span>{selectedBooking.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5a4538]">Resource</span>
                  <span className="max-w-[200px] text-right truncate">{selectedBooking.details}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5a4538]">Dates</span>
                  <span>{selectedBooking.dateRange}</span>
                </div>
              </div>
            </div>

            {/* Price breakdown */}
            <div className="space-y-3">
              <h4 className="text-[10px] font-bold uppercase tracking-wider text-[#5a4538]">Payment Summary</h4>
              <div className="bg-white rounded-2xl border border-[#ebe4d6] p-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-[#5a4538]">Subtotal</span>
                  <span>₹{selectedBooking.amount}</span>
                </div>
                <div className="flex justify-between text-sm font-extrabold text-[#1a3d2b] border-t border-dashed border-gray-100 pt-2">
                  <span>Total Cost</span>
                  <span>₹{selectedBooking.amount}</span>
                </div>
              </div>
            </div>

            {/* Internal admin notes */}
            <div className="space-y-3">
              <h4 className="text-[10px] font-bold uppercase tracking-wider text-[#5a4538] block">Internal Notes (Admin Only)</h4>
              <div className="bg-[#faf8f4] p-4 rounded-xl border border-gray-200 font-mono text-[10px] text-[#5a4538] whitespace-pre-line leading-relaxed">
                {internalNotes}
              </div>
              <form onSubmit={handleSaveNote} className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="Add internal note..."
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  className="flex-1 bg-[#faf8f4] border border-gray-200 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none" 
                />
                <button type="submit" className="bg-[#1a3d2b] hover:bg-[#245c3a] text-white px-4 rounded-xl text-xs font-bold transition-colors">
                  Save
                </button>
              </form>
            </div>

            {/* Audit Log timeline */}
            <div className="space-y-3">
              <h4 className="text-[10px] font-bold uppercase tracking-wider text-[#5a4538]">Audit History Log</h4>
              <div className="relative pl-4 border-l border-gray-200 text-[11px] space-y-3 font-semibold text-[#5a4538]">
                <div>
                  <span className="text-[#1a3d2b] block font-bold">10:44 AM • Confirmed</span>
                  Booking successfully confirmed by provider.
                </div>
                <div>
                  <span className="text-[#1a3d2b] block font-bold">10:43 AM • Payment Cleared</span>
                  UPI transaction verified.
                </div>
              </div>
            </div>

          </div>

          {/* Drawer Actions */}
          <div className="p-6 border-t border-gray-100 bg-[#faf8f4] grid grid-cols-3 gap-2 font-bold text-xs uppercase tracking-wider">
            <button 
              onClick={() => setShowCancelModal(true)} 
              className="bg-red-50 hover:bg-red-100 text-red-700 py-3 rounded-xl border border-red-200 transition-colors"
            >
              Cancel
            </button>
            <button 
              onClick={() => setShowRescheduleModal(true)}
              className="bg-white hover:bg-gray-50 border border-gray-200 py-3 rounded-xl text-[#1a3d2b] transition-colors text-center"
            >
              Reschedule
            </button>
            <button 
              onClick={() => setShowRefundModal(true)}
              disabled={selectedBooking.paymentStatus !== 'Paid'}
              className="bg-[#1a3d2b] hover:bg-[#245c3a] text-white py-3 rounded-xl transition-colors text-center disabled:opacity-40"
            >
              Refund
            </button>
          </div>

        </div>
      )}

      {/* ── Cancel Confirmation Modal ── */}
      {showCancelModal && (
        <div className="fixed inset-0 bg-[#0a1f14]/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full border border-[#245c3a]/10 text-center space-y-4">
            <h3 className="text-lg font-bold text-red-700">Cancel Booking?</h3>
            <p className="text-xs text-[#5a4538] leading-relaxed">
              This action will mark the booking as cancelled and prompt refund processing. This cannot be undone.
            </p>
            <div className="flex gap-2 font-bold text-xs uppercase tracking-wider pt-2">
              <button onClick={handleCancelBooking} className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2.5 rounded-xl">
                Confirm Cancel
              </button>
              <button onClick={() => setShowCancelModal(false)} className="flex-1 bg-gray-100 hover:bg-gray-200 text-[#1a3d2b] py-2.5 rounded-xl">
                Keep Active
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Refund Confirmation Modal ── */}
      {showRefundModal && (
        <div className="fixed inset-0 bg-[#0a1f14]/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full border border-[#245c3a]/10 text-center space-y-4">
            <h3 className="text-lg font-bold text-[#1a3d2b]">Process Refund?</h3>
            <p className="text-xs text-[#5a4538] leading-relaxed">
              Initiate refund for ₹{selectedBooking?.amount} back to the traveler's original payment method.
            </p>
            <div className="flex gap-2 font-bold text-xs uppercase tracking-wider pt-2">
              <button onClick={() => { setShowRefundModal(false); if(selectedBooking) setSelectedBooking({...selectedBooking, paymentStatus: 'Refunded'}); }} className="flex-1 bg-[#1a3d2b] hover:bg-[#245c3a] text-white py-2.5 rounded-xl">
                Confirm Refund
              </button>
              <button onClick={() => setShowRefundModal(false)} className="flex-1 bg-gray-100 hover:bg-gray-200 text-[#1a3d2b] py-2.5 rounded-xl">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Reschedule Input Modal ── */}
      {showRescheduleModal && (
        <div className="fixed inset-0 bg-[#0a1f14]/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full border border-[#245c3a]/10 space-y-4">
            <h3 className="text-lg font-bold text-[#1a3d2b] text-center">Reschedule Booking</h3>
            <form onSubmit={handleReschedule} className="space-y-4">
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#5a4538] block mb-1">New Dates</label>
                <input 
                  type="text" 
                  placeholder="e.g. 15–17 Oct 2026"
                  value={newDateRange}
                  onChange={(e) => setNewDateRange(e.target.value)}
                  className="w-full bg-[#faf8f4] border border-gray-200 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none" 
                />
              </div>
              <div className="flex gap-2 font-bold text-xs uppercase tracking-wider pt-2">
                <button type="submit" className="flex-1 bg-[#1a3d2b] hover:bg-[#245c3a] text-white py-2.5 rounded-xl">
                  Confirm
                </button>
                <button type="button" onClick={() => setShowRescheduleModal(false)} className="flex-1 bg-gray-100 hover:bg-gray-200 text-[#1a3d2b] py-2.5 rounded-xl">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  )
}
