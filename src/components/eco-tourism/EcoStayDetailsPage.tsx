import { useState } from 'react'
import { MapCanvas } from '../gis/MapCanvas'

// ─── TYPES & SCHEMAS ─────────────────────────────────────────────────────────

interface RoomType {
  id: string
  name: string
  image: string
  capacity: string
  beds: string
  price: number
  amenities: string[]
  description: string
}

const ROOMS: RoomType[] = [
  {
    id: 'r1',
    name: 'Forest View Room',
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80&w=800',
    capacity: '2 Guests',
    beds: '1 Double Bed',
    price: 1800,
    amenities: ['Private Bathroom', 'Wi-Fi', 'Nature View', 'Solar Charging'],
    description: 'A cozy double room overlooking the serene pine forests of Netarhat. Built with local materials and featuring large windows for natural light.'
  },
  {
    id: 'r2',
    name: 'Family Eco Room',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800',
    capacity: '4 Guests',
    beds: '2 Queen Beds',
    price: 2800,
    amenities: ['Private Bathroom', 'Wi-Fi', 'Forest View', 'Balcony', 'Solar Power'],
    description: 'Spacious lodge room perfect for small families or groups. Features handcrafted wood furnishings and traditional artwork decor.'
  }
]

const NEARBY_EXPERIENCES = [
  { id: 'e1', title: 'Guided Forest Walk', rating: 4.9, price: 700, category: 'Nature', duration: '2.5 hrs' },
  { id: 'e2', title: 'Local Craft Workshop', rating: 4.8, price: 800, category: 'Craft', duration: '3 hrs' }
]

const REVIEWS = [
  { id: 'rev1', author: 'Rahul Sharma', rating: 5.0, date: '12 Aug 2026', content: 'Beautiful surroundings and very welcoming hosts. The organic local food prepared by Sunita Devi was incredible!' },
  { id: 'rev2', author: 'Ananya Singh', rating: 4.5, date: '05 Aug 2026', content: 'Peaceful location and great local hospitality. Perfect place to disconnect and experience the real culture of Jharkhand.' }
]

export interface EcoStayDetailsPageProps {
  onNavigate: (href: string) => void
}

export function EcoStayDetailsPage({ onNavigate }: EcoStayDetailsPageProps) {
  // Navigation & Page State
  const [isSaved, setIsSaved] = useState(false)
  const [showShareModal, setShowShareModal] = useState(false)
  const [activePhoto, setActivePhoto] = useState(0)
  const [showAllPhotos, setShowAllPhotos] = useState(false)

  // Booking Widget State
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState(2)
  const [roomsCount, setRoomsCount] = useState(1)
  const [selectedRoomId, setSelectedRoomId] = useState('r1')
  const [availabilityChecked, setAvailabilityChecked] = useState(false)
  const [availabilityError, setAvailabilityError] = useState(false)
  const [bookingSuccess, setBookingSuccess] = useState(false)
  const [bookingId, setBookingId] = useState('')
  const [isReserving, setIsReserving] = useState(false)

  // Interactive Add-to-Trip Modal
  const [showTripModal, setShowTripModal] = useState(false)
  const [addedToTrip, setAddedToTrip] = useState(false)

  // AI Assistant State
  const [aiQuery, setAiQuery] = useState('')
  const [aiResponse, setAiResponse] = useState<string | null>(null)

  // Review Filters
  const [reviewFilter, setReviewFilter] = useState('all')

  const photosList = [
    'https://images.unsplash.com/photo-1546548970-71785318a17b?auto=format&fit=crop&q=80&w=1200', // Eco homestay exterior
    'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80&w=800', // Bedroom
    'https://images.unsplash.com/photo-1596560548464-f01068e31f1a?auto=format&fit=crop&q=80&w=800', // Surroundings
    'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800', // Solar panels
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800', // Local Food
  ]

  const selectedRoom = ROOMS.find(r => r.id === selectedRoomId) || ROOMS[0]
  const numNights = checkIn && checkOut ? Math.max(1, Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24))) : 2
  const roomPriceSubtotal = selectedRoom.price * numNights * roomsCount
  const serviceFee = Math.round(roomPriceSubtotal * 0.05)
  const totalCost = roomPriceSubtotal + serviceFee

  const handleCheckAvailability = (e: React.FormEvent) => {
    e.preventDefault()
    if (!checkIn || !checkOut) {
      setAvailabilityError(true)
      return
    }
    setAvailabilityError(false)
    setAvailabilityChecked(true)
  }

  const handleReserve = async () => {
    setIsReserving(true);
    try {
      const { supabase } = await import('../../lib/supabase');
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        alert("Please log in to book this stay.");
        return;
      }
      
      const { data, error } = await supabase
        .from('bookings')
        .insert({
          traveler_id: session.user.id,
          booking_type: 'Eco Stay',
          target_id: 'Forest Eco Homestay',
          total_amount: totalCost,
          status: 'Confirmed'
        })
        .select()
        .single();
        
      if (error) throw error;

      setBookingId(data.id);
      setBookingSuccess(true);
    } catch (err: any) {
      console.error(err);
      alert("Booking failed: " + err.message);
    } finally {
      setIsReserving(false);
    }
  }

  const handleAskAI = (e: React.FormEvent) => {
    e.preventDefault()
    if (!aiQuery.trim()) return
    
    const query = aiQuery.toLowerCase()
    if (query.includes('family')) {
      setAiResponse('Yes, the Forest Eco Homestay is excellent for families! We offer a Family Eco Room with 2 Queen beds, and the surrounding trails are safe, guided, and suitable for all ages.')
    } else if (query.includes('activities') || query.includes('nearby')) {
      setAiResponse('Nearby attractions include the Netarhat Pine Forest (1.2 km away) and Sunset Point (2.5 km away). You can also participate in Guided Forest Walks or local artisan weaving workshops directly booked here.')
    } else if (query.includes('pack')) {
      setAiResponse('We recommend packing comfortable hiking shoes, reusable water bottles, light woolens (Netarhat gets cool in mornings/evenings), and personal care items. Biodegradable toiletries are highly appreciated!')
    } else {
      setAiResponse('Sunita Devi offers traditional hospitality. The stay uses solar power, manages organic waste composting, and provides authentic home-cooked Jharkhand meals.')
    }
    setAiQuery('')
  }

  return (
    <div className="min-h-screen bg-[#faf8f4] text-[#1a3d2b] pb-24 font-sans">
      
      {/* ── Navbar Spacer ── */}
      <div className="h-16" />

      {/* ── Breadcrumbs ── */}
      <div className="max-w-[1200px] mx-auto px-4 py-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5a4538]">
        <button onClick={() => onNavigate('/home')} className="hover:text-[#1a3d2b] transition-colors">Home</button>
        <span>/</span>
        <button onClick={() => onNavigate('/eco-tourism')} className="hover:text-[#1a3d2b] transition-colors">Eco Tourism</button>
        <span>/</span>
        <span className="text-[#1a3d2b]">Forest Eco Homestay</span>
      </div>

      {bookingSuccess ? (
        // SUCCESS BOOKING STATE
        <div className="max-w-3xl mx-auto px-4 py-12 text-center">
          <div className="w-24 h-24 bg-[#1a3d2b]/10 rounded-full flex items-center justify-center text-5xl mx-auto mb-6">
            🎉
          </div>
          <h1 className="text-4xl font-extrabold text-[#1a3d2b] mb-2">Stay Reserved!</h1>
          <p className="text-[#5a4538] text-lg mb-8">
            Your booking at <span className="font-bold">Forest Eco Homestay</span> is confirmed.
          </p>

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#ebe4d6] text-left mb-8 space-y-4">
            <div className="flex justify-between border-b border-gray-100 pb-3">
              <span className="text-[#5a4538] font-medium">Booking ID</span>
              <span className="font-bold text-[#1a3d2b]">{bookingId}</span>
            </div>
            <div className="flex justify-between border-b border-gray-100 pb-3">
              <span className="text-[#5a4538] font-medium">Dates</span>
              <span className="font-semibold text-[#1a3d2b]">{checkIn || '12 Oct'} to {checkOut || '14 Oct'}</span>
            </div>
            <div className="flex justify-between border-b border-gray-100 pb-3">
              <span className="text-[#5a4538] font-medium">Guests / Rooms</span>
              <span className="font-semibold text-[#1a3d2b]">{guests} Guests • {roomsCount} Room({selectedRoom.name})</span>
            </div>
            <div className="flex justify-between pb-1">
              <span className="text-[#5a4538] font-medium">Status</span>
              <span className="text-xs font-bold text-green-700 bg-green-50 px-3 py-1 rounded-full uppercase tracking-wider">Confirmed ✓</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => onNavigate('/my-trips')} className="bg-[#1a3d2b] hover:bg-[#245c3a] text-white font-bold px-8 py-3 rounded-full shadow-md transition-colors">
              Add to My Trips
            </button>
            <button onClick={() => { setBookingSuccess(false); setAvailabilityChecked(false); }} className="bg-white border border-[#245c3a]/20 hover:bg-[#ebe4d6] text-[#1a3d2b] font-bold px-8 py-3 rounded-full transition-colors">
              Manage Booking
            </button>
          </div>
        </div>
      ) : (
        // MAIN STAY DETAILS VIEW
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mt-4">
          
          {/* ── 3. Image Gallery ── */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 rounded-[32px] overflow-hidden shadow-md">
            <div className="md:col-span-2 h-[350px] md:h-[450px] relative overflow-hidden group">
              <img 
                src={photosList[activePhoto]} 
                alt="Main Homestay" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
              <button 
                onClick={() => setShowAllPhotos(true)} 
                className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md hover:bg-white text-[#1a3d2b] px-4 py-2 rounded-full text-xs font-bold shadow-md transition-colors"
              >
                🖼️ View All Photos
              </button>
            </div>
            <div className="hidden md:grid grid-cols-2 col-span-2 gap-3 h-[450px]">
              {photosList.slice(1, 5).map((url, idx) => (
                <div key={idx} className="relative overflow-hidden cursor-pointer group" onClick={() => setActivePhoto(idx + 1)}>
                  <img 
                    src={url} 
                    alt={`Homestay detail ${idx + 1}`} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                  />
                </div>
              ))}
            </div>
          </div>

          {/* ── 4. Title, Header & Actions ── */}
          <div className="flex flex-col lg:flex-row justify-between items-start gap-6 mt-8 border-b border-[#245c3a]/10 pb-6">
            <div>
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <span className="text-xs font-bold uppercase tracking-widest bg-[#1a3d2b] text-white px-3 py-1 rounded-full">
                  ✓ Verified Stay
                </span>
                <span className="text-xs font-bold bg-[#ebe4d6] text-[#5a4538] px-3 py-1 rounded-full flex items-center gap-1">
                  🌿 Eco Score 90
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1a3d2b] tracking-tight">Forest Eco Homestay</h1>
              <p className="text-base text-[#5a4538] mt-1 font-semibold flex items-center gap-1">
                📍 Netarhat, Latehar District, Jharkhand
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-[#c4a35a] text-lg font-bold">★ 4.8</span>
                <span className="text-xs text-[#5a4538] font-semibold">(248 Guest Reviews)</span>
              </div>
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto font-bold text-xs uppercase tracking-wider">
              <button 
                onClick={() => setIsSaved(!isSaved)} 
                className={`flex-1 sm:flex-none border border-[#245c3a]/20 px-5 py-3 rounded-full flex items-center justify-center gap-2 transition-all ${isSaved ? 'bg-[#1a3d2b] text-white' : 'bg-white hover:bg-[#ebe4d6]'}`}
              >
                {isSaved ? '♥ Saved' : '♡ Save'}
              </button>
              <button 
                onClick={() => setShowShareModal(true)} 
                className="flex-1 sm:flex-none bg-white hover:bg-[#ebe4d6] border border-[#245c3a]/20 px-5 py-3 rounded-full flex items-center justify-center gap-2 transition-colors"
              >
                ↗ Share
              </button>
              <button 
                onClick={() => setShowTripModal(true)} 
                className="flex-1 sm:flex-none bg-[#1a3d2b] hover:bg-[#245c3a] text-white px-5 py-3 rounded-full shadow-md transition-colors"
              >
                + Add to Trip
              </button>
            </div>
          </div>

          {/* ── Main Grid: Details Left, Booking Widget Right ── */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
            
            {/* ── LEFT COLUMN (7/12) ── */}
            <div className="lg:col-span-7 space-y-10">
              
              {/* 5. Quick Info Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-white rounded-2xl p-4 border border-[#245c3a]/10 text-center">
                  <span className="text-2xl block mb-1">🛏️</span>
                  <span className="text-xs text-[#5a4538] block font-bold uppercase tracking-wider">Rooms</span>
                  <span className="text-lg font-extrabold text-[#1a3d2b]">4 Available</span>
                </div>
                <div className="bg-white rounded-2xl p-4 border border-[#245c3a]/10 text-center">
                  <span className="text-2xl block mb-1">👥</span>
                  <span className="text-xs text-[#5a4538] block font-bold uppercase tracking-wider">Capacity</span>
                  <span className="text-lg font-extrabold text-[#1a3d2b]">8 Guests</span>
                </div>
                <div className="bg-white rounded-2xl p-4 border border-[#245c3a]/10 text-center">
                  <span className="text-2xl block mb-1">🌿</span>
                  <span className="text-xs text-[#5a4538] block font-bold uppercase tracking-wider">Eco Score</span>
                  <span className="text-lg font-extrabold text-[#1a3d2b]">90 / 100</span>
                </div>
                <div className="bg-white rounded-2xl p-4 border border-[#245c3a]/10 text-center">
                  <span className="text-2xl block mb-1">★</span>
                  <span className="text-xs text-[#5a4538] block font-bold uppercase tracking-wider">Rating</span>
                  <span className="text-lg font-extrabold text-[#1a3d2b]">4.8 / 5.0</span>
                </div>
              </div>

              {/* 8. Stay Highlights */}
              <div>
                <h2 className="text-2xl font-bold text-[#1a3d2b] mb-4">Why Stay Here?</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { title: 'Community Hosted', desc: 'Managed by Sunita Devi & local families, supporting direct village income.', emoji: '🏘️' },
                    { title: 'Renewable Solar Energy', desc: '100% powered by solar panels to minimize ecosystem impact.', emoji: '☀️' },
                    { title: 'Traditional Local Food', desc: 'Enjoy authentic home-cooked meals prepared with organic farm ingredients.', emoji: '🍛' },
                    { title: 'Nature Surroundings', desc: 'Located directly adjacent to the protected pine woods of Netarhat.', emoji: '🌳' },
                  ].map((hl, idx) => (
                    <div key={idx} className="bg-white rounded-2xl p-5 border border-[#ebe4d6] flex gap-4">
                      <span className="text-3xl">{hl.emoji}</span>
                      <div>
                        <h4 className="font-bold text-[#1a3d2b]">{hl.title}</h4>
                        <p className="text-xs text-[#5a4538] mt-1 font-medium leading-relaxed">{hl.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 9. About Section */}
              <div>
                <h2 className="text-2xl font-bold text-[#1a3d2b] mb-3">About This Stay</h2>
                <p className="text-sm text-[#5a4538] font-medium leading-relaxed mb-4">
                  Set amidst the crisp mountain air and tall pine forests of Netarhat, the Forest Eco Homestay offers a unique opportunity to immerse yourself in the natural tranquility and tribal heritage of Latehar. The homestay is constructed primarily from locally sourced timber and clay, echoing traditional architecture while providing modern comforts.
                </p>
                <p className="text-sm text-[#5a4538] font-medium leading-relaxed">
                  Guests can spend their days exploring guided nature trails, engaging in artisan weaving workshops, and enjoying sunset viewpoints just walking distance from the property. As a community tourism initiative, your stay directly contributes to local conservation programs.
                </p>
              </div>

              {/* 10. Rooms Section */}
              <div>
                <h2 className="text-2xl font-bold text-[#1a3d2b] mb-4">Rooms & Accommodation</h2>
                <div className="space-y-4">
                  {ROOMS.map((room) => (
                    <div key={room.id} className={`bg-white rounded-2xl p-5 border transition-all flex flex-col md:flex-row gap-5 ${selectedRoomId === room.id ? 'border-[#1a3d2b] ring-2 ring-[#1a3d2b]/15' : 'border-[#ebe4d6]'}`}>
                      <img src={room.image} alt={room.name} className="w-full md:w-44 h-32 object-cover rounded-xl" />
                      <div className="flex-1">
                        <div className="flex justify-between items-start flex-wrap gap-2">
                          <h3 className="text-lg font-bold text-[#1a3d2b]">{room.name}</h3>
                          <span className="font-extrabold text-base text-[#245c3a]">₹{room.price} / night</span>
                        </div>
                        <p className="text-xs text-[#5a4538] mt-1 mb-3 font-semibold uppercase tracking-wider">{room.capacity} • {room.beds}</p>
                        <p className="text-xs text-[#5a4538] leading-relaxed mb-4 font-medium">{room.description}</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {room.amenities.map((am, i) => (
                            <span key={i} className="text-[10px] font-bold uppercase tracking-wider bg-[#faf8f4] text-[#1a3d2b] px-2.5 py-1 rounded-md border border-[#245c3a]/10">
                              {am}
                            </span>
                          ))}
                        </div>
                        <button 
                          onClick={() => setSelectedRoomId(room.id)}
                          className={`w-full md:w-auto px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${selectedRoomId === room.id ? 'bg-[#1a3d2b] text-white' : 'bg-[#ebe4d6] hover:bg-[#dfd7c6] text-[#1a3d2b]'}`}
                        >
                          {selectedRoomId === room.id ? '✓ Selected' : 'Select Room'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 13. Sustainability Profile */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#245c3a]/10 shadow-sm">
                <h3 className="text-xl font-bold text-[#1a3d2b] mb-4">🌿 Sustainability Profile</h3>
                <div className="flex flex-col md:flex-row gap-6 items-center mb-6">
                  <div className="text-center md:border-r md:border-[#245c3a]/10 md:pr-8">
                    <span className="text-5xl font-extrabold text-[#1a3d2b]">90</span>
                    <span className="text-xl font-bold text-[#5a4538]">/100</span>
                    <span className="block text-xs font-extrabold text-green-700 bg-green-50 px-3 py-1 rounded-full uppercase tracking-wider mt-2">Excellent</span>
                  </div>
                  <p className="text-xs text-[#5a4538] font-medium leading-relaxed flex-1">
                    This score is an independent platform assessment evaluating the property's renewable energy, water recycling systems, composting protocols, local procurement, and community employment.
                  </p>
                </div>
                <div className="space-y-4 pt-4 border-t border-[#245c3a]/10">
                  {[
                    { label: 'Energy Sourcing', val: 85, desc: '100% solar array backup, energy-efficient appliances, solar thermal water heaters.' },
                    { label: 'Water Management', val: 90, desc: 'Rainwater harvesting system feeds gardening and flush utilities.' },
                    { label: 'Waste Management', val: 88, desc: 'Strict composting of all organic waste; plastic recycling partnership.' },
                    { label: 'Local Sourcing & Community', val: 95, desc: '90%+ of homestay ingredients and furnishings procured from Ranchi/Netarhat artisans.' },
                  ].map((item, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between text-xs font-bold text-[#1a3d2b]">
                        <span>{item.label}</span>
                        <span>{item.val}%</span>
                      </div>
                      <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                        <div className="bg-[#1a3d2b] h-full" style={{ width: `${item.val}%` }} />
                      </div>
                      <p className="text-[10px] text-[#5a4538] font-medium leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 15. Host Profile */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#245c3a]/10 shadow-sm flex flex-col sm:flex-row gap-6 items-start">
                <img 
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300" 
                  alt="Host Sunita Devi" 
                  className="w-24 h-24 rounded-2xl object-cover border border-[#ebe4d6]"
                />
                <div className="flex-1">
                  <div className="flex justify-between items-start flex-wrap gap-2">
                    <div>
                      <h3 className="text-xl font-bold text-[#1a3d2b]">Hosted by Sunita Devi</h3>
                      <p className="text-xs font-semibold text-[#5a4538] mt-0.5">Traditional Weaver & Local Host • Hosting since 2024</p>
                    </div>
                    <span className="text-xs font-bold text-[#1a3d2b] bg-[#faf8f4] px-3 py-1 rounded-full border border-[#245c3a]/10">
                      ✓ Verified Host
                    </span>
                  </div>
                  <p className="text-xs text-[#5a4538] leading-relaxed my-4 font-medium">
                    “Johar! Welcome to Netarhat. I love sharing our local heritage, home-cooked food, and community forest trails with travelers seeking an authentic connection with Jharkhand.”
                  </p>
                  <div className="grid grid-cols-3 gap-2 text-center bg-[#faf8f4] rounded-xl p-3 border border-[#245c3a]/5">
                    <div>
                      <span className="text-xs text-[#5a4538] block font-bold">Reviews</span>
                      <span className="text-sm font-bold text-[#1a3d2b]">42</span>
                    </div>
                    <div>
                      <span className="text-xs text-[#5a4538] block font-bold">Rating</span>
                      <span className="text-sm font-bold text-[#1a3d2b]">★ 4.9</span>
                    </div>
                    <div>
                      <span className="text-xs text-[#5a4538] block font-bold">Languages</span>
                      <span className="text-sm font-bold text-[#1a3d2b]">Hindi, Sadri</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 17. Location Map */}
              <div>
                <h2 className="text-2xl font-bold text-[#1a3d2b] mb-4">📍 Where You'll Stay</h2>
                <div className="h-72 rounded-3xl overflow-hidden relative shadow-sm border border-[#245c3a]/10">
                  <MapCanvas 
                    onNavigate={onNavigate} 
                  />
                  <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-md text-xs font-bold">
                    📍 Netarhat Region, Latehar District, Jharkhand
                  </div>
                </div>
              </div>

              {/* 23. Guest Reviews */}
              <div>
                <h2 className="text-2xl font-bold text-[#1a3d2b] mb-4">Guest Reviews</h2>
                <div className="bg-white rounded-3xl p-6 border border-[#ebe4d6] shadow-sm mb-6 flex flex-col sm:flex-row gap-8 items-center">
                  <div className="text-center sm:border-r sm:border-gray-100 sm:pr-8">
                    <span className="text-5xl font-extrabold text-[#1a3d2b]">4.8</span>
                    <span className="text-lg text-[#5a4538] font-bold">/5</span>
                    <div className="text-[#c4a35a] text-lg mt-1 font-bold">★★★★★</div>
                    <span className="text-[11px] font-bold text-[#5a4538] uppercase tracking-wider block mt-2">248 Reviews</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 flex-1 w-full text-xs font-semibold text-[#5a4538]">
                    {[
                      { label: 'Cleanliness', score: 4.8 },
                      { label: 'Location', score: 4.9 },
                      { label: 'Hospitality', score: 4.9 },
                      { label: 'Value', score: 4.7 }
                    ].map((c, i) => (
                      <div key={i} className="flex justify-between items-center bg-[#faf8f4] p-3 rounded-xl">
                        <span>{c.label}</span>
                        <span className="font-extrabold text-[#1a3d2b]">{c.score}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Review List */}
                <div className="space-y-4">
                  {REVIEWS.map((rev) => (
                    <div key={rev.id} className="bg-white rounded-2xl p-5 border border-[#ebe4d6]">
                      <div className="flex justify-between items-center mb-2">
                        <div>
                          <h4 className="font-bold text-[#1a3d2b]">{rev.author}</h4>
                          <span className="text-[10px] text-green-700 bg-green-50 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider inline-block mt-0.5">✓ Verified Stay</span>
                        </div>
                        <span className="text-xs text-[#5a4538] font-bold">{rev.date}</span>
                      </div>
                      <div className="text-[#c4a35a] text-xs font-bold mb-2">★ {rev.rating}</div>
                      <p className="text-xs text-[#5a4538] font-medium leading-relaxed">{rev.content}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* ── RIGHT COLUMN (5/12 - STICKY BOOKING PANEL) ── */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Booking Widget */}
              <div className="bg-white rounded-[32px] p-6 shadow-lg border border-[#ebe4d6] sticky top-24">
                <h3 className="text-xl font-bold text-[#1a3d2b] mb-4">Check Availability</h3>
                
                {availabilityError && (
                  <div className="bg-red-50 text-red-700 text-xs font-semibold p-3 rounded-xl mb-4">
                    ⚠️ Please select valid Check-in and Check-out dates.
                  </div>
                )}

                <form onSubmit={handleCheckAvailability} className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-wider text-[#5a4538] block mb-1">Check-in</label>
                      <input 
                        type="date" 
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="w-full bg-[#faf8f4] border border-[#245c3a]/10 rounded-xl px-3 py-2.5 text-xs font-semibold text-[#1a3d2b] focus:outline-none focus:ring-1 focus:ring-[#1a3d2b]" 
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-wider text-[#5a4538] block mb-1">Check-out</label>
                      <input 
                        type="date" 
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="w-full bg-[#faf8f4] border border-[#245c3a]/10 rounded-xl px-3 py-2.5 text-xs font-semibold text-[#1a3d2b] focus:outline-none focus:ring-1 focus:ring-[#1a3d2b]" 
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-wider text-[#5a4538] block mb-1">Guests</label>
                      <div className="flex items-center justify-between bg-[#faf8f4] border border-[#245c3a]/10 rounded-xl px-2 py-1">
                        <button type="button" onClick={() => setGuests(Math.max(1, guests - 1))} className="w-8 h-8 flex items-center justify-center font-bold text-[#1a3d2b] hover:bg-[#ebe4d6] rounded-lg">-</button>
                        <span className="text-xs font-bold">{guests}</span>
                        <button type="button" onClick={() => setGuests(Math.min(8, guests + 1))} className="w-8 h-8 flex items-center justify-center font-bold text-[#1a3d2b] hover:bg-[#ebe4d6] rounded-lg">+</button>
                      </div>
                    </div>
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-wider text-[#5a4538] block mb-1">Rooms</label>
                      <div className="flex items-center justify-between bg-[#faf8f4] border border-[#245c3a]/10 rounded-xl px-2 py-1">
                        <button type="button" onClick={() => setRoomsCount(Math.max(1, roomsCount - 1))} className="w-8 h-8 flex items-center justify-center font-bold text-[#1a3d2b] hover:bg-[#ebe4d6] rounded-lg">-</button>
                        <span className="text-xs font-bold">{roomsCount}</span>
                        <button type="button" onClick={() => setRoomsCount(Math.min(4, roomsCount + 1))} className="w-8 h-8 flex items-center justify-center font-bold text-[#1a3d2b] hover:bg-[#ebe4d6] rounded-lg">+</button>
                      </div>
                    </div>
                  </div>

                  {!availabilityChecked ? (
                    <button 
                      type="submit" 
                      className="w-full bg-[#1a3d2b] hover:bg-[#245c3a] text-white font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-colors shadow-md mt-2"
                    >
                      Check Availability
                    </button>
                  ) : (
                    <div className="space-y-4 pt-4 border-t border-[#245c3a]/10">
                      <div className="bg-green-50 text-green-800 text-xs font-semibold p-3 rounded-xl flex items-center gap-2">
                        <span>✓</span> Rooms available for selected dates!
                      </div>
                      
                      {/* Price Breakdown */}
                      <div className="space-y-2 text-xs font-semibold text-[#5a4538]">
                        <div className="flex justify-between">
                          <span>{selectedRoom.name} (₹{selectedRoom.price} × {numNights} nights)</span>
                          <span className="text-[#1a3d2b] font-bold">₹{roomPriceSubtotal}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Community & Support Fee</span>
                          <span className="text-[#1a3d2b] font-bold">₹{serviceFee}</span>
                        </div>
                        <div className="flex justify-between text-sm font-extrabold text-[#1a3d2b] pt-2 border-t border-dashed border-gray-200">
                          <span>Total</span>
                          <span>₹{totalCost}</span>
                        </div>
                      </div>

                      <button 
                        type="button" 
                        onClick={handleReserve}
                        disabled={isReserving}
                        className="w-full bg-[#c4a35a] hover:bg-[#b8923f] text-[#1a3d2b] font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-colors shadow-md disabled:opacity-50"
                      >
                        {isReserving ? 'Reserving...' : 'Reserve Stay →'}
                      </button>
                      <button 
                        type="button" 
                        onClick={() => setAvailabilityChecked(false)} 
                        className="w-full text-center text-xs font-bold text-[#5a4538] hover:text-[#1a3d2b] underline"
                      >
                        Change Dates
                      </button>
                    </div>
                  )}
                </form>
              </div>

              {/* 26. AI Stay Assistant */}
              <div className="bg-gradient-to-br from-[#1a3d2b] to-[#245c3a] rounded-3xl p-6 text-white shadow-lg space-y-4">
                <h3 className="text-lg font-bold flex items-center gap-2">🤖 Ask Stay Assistant</h3>
                <p className="text-xs text-white/80 leading-relaxed font-medium">
                  Have questions about this homestay? Ask our AI assistant below for instant answers.
                </p>

                {aiResponse && (
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 text-xs font-medium leading-relaxed border border-white/10">
                    <span className="font-extrabold block text-white/95 mb-1">AI Assistant:</span>
                    {aiResponse}
                  </div>
                )}

                <form onSubmit={handleAskAI} className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Ask about family room, parking, wifi..." 
                    value={aiQuery}
                    onChange={(e) => setAiQuery(e.target.value)}
                    className="flex-1 bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-xs text-white placeholder-white/50 focus:outline-none focus:ring-1 focus:ring-white" 
                  />
                  <button type="submit" className="bg-[#c4a35a] hover:bg-[#b8923f] text-[#1a3d2b] px-4 rounded-xl text-xs font-bold shadow transition-colors">
                    Ask
                  </button>
                </form>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {['Is it good for families?', 'What should I pack?', 'Nearby activities'].map((suggest, i) => (
                    <button key={i} type="button" onClick={() => { setAiQuery(suggest); }} className="text-[10px] bg-white/5 border border-white/10 rounded-full px-2.5 py-1 text-white/90 hover:bg-white/10 transition-colors">
                      {suggest}
                    </button>
                  ))}
                </div>
              </div>

            </div>

          </div>

          {/* ── 18. Nearby Attractions & Cross-Selling ── */}
          <div className="mt-16 border-t border-[#245c3a]/10 pt-16 space-y-16">
            
            {/* Experiences Near Your Stay */}
            <div>
              <h2 className="text-2xl font-bold text-[#1a3d2b] mb-1">Experiences Near Your Stay</h2>
              <p className="text-xs text-[#5a4538] mb-6 font-semibold">Enhance your trip with locally hosted activities just minutes away.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {NEARBY_EXPERIENCES.map((exp) => (
                  <div key={exp.id} className="bg-white rounded-3xl p-5 border border-[#ebe4d6] flex justify-between items-center shadow-sm">
                    <div>
                      <span className="text-xs font-bold text-[#c4a35a] tracking-wider uppercase block mb-1">{exp.category}</span>
                      <h4 className="text-lg font-bold text-[#1a3d2b]">{exp.title}</h4>
                      <p className="text-xs text-[#5a4538] mt-1 font-semibold">★ {exp.rating} • {exp.duration}</p>
                    </div>
                    <div className="text-right">
                      <span className="font-extrabold text-base text-[#245c3a] block">₹{exp.price} / person</span>
                      <button disabled title="Coming Soon" className="bg-stone-200 text-stone-400 text-xs font-bold px-4 py-2 rounded-xl mt-2 cursor-not-allowed shadow">
                        Coming Soon
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Taste Local */}
            <div>
              <h2 className="text-2xl font-bold text-[#1a3d2b] mb-1">Taste Local</h2>
              <p className="text-xs text-[#5a4538] mb-6 font-semibold">Discover traditional home-cooked cuisine during your stay.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-white rounded-3xl p-5 border border-[#ebe4d6] flex gap-4 items-center">
                  <span className="text-4xl">🍛</span>
                  <div>
                    <h4 className="font-bold text-[#1a3d2b]">Traditional Home-Cooked Thali</h4>
                    <p className="text-xs text-[#5a4538] mt-0.5 font-medium">Prepared by your host using authentic Sadri spices.</p>
                    <span className="text-xs font-extrabold text-[#245c3a] block mt-2">₹600 / person</span>
                  </div>
                </div>
                <div className="bg-white rounded-3xl p-5 border border-[#ebe4d6] flex gap-4 items-center">
                  <span className="text-4xl">🍲</span>
                  <div>
                    <h4 className="font-bold text-[#1a3d2b]">Community Forest Picnic</h4>
                    <p className="text-xs text-[#5a4538] mt-0.5 font-medium">Gather organic local forest ingredients and dine outdoors.</p>
                    <span className="text-xs font-extrabold text-[#245c3a] block mt-2">₹700 / person</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 33. Safety & Emergency Procedures */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-[#245c3a]/10 pt-16">
              <div>
                <h3 className="text-xl font-bold text-[#1a3d2b] mb-4">🛡️ Stay Safety</h3>
                <div className="bg-white rounded-2xl p-5 border border-[#ebe4d6] space-y-3 text-xs font-semibold text-[#5a4538]">
                  <div className="flex justify-between">
                    <span>Emergency Contact</span>
                    <span className="text-[#1a3d2b]">+91 94311 0XXXX</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Nearest Hospital</span>
                    <span className="text-[#1a3d2b]">Netarhat Rural Clinic (1.5 km)</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Nearest Police Station</span>
                    <span className="text-[#1a3d2b]">Latehar Police Station</span>
                  </div>
                  <button onClick={() => onNavigate('/sos')} className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-xl transition-colors shadow mt-2">
                    🚨 Emergency Help (SOS)
                  </button>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a3d2b] mb-4">♿ Accessibility</h3>
                <div className="bg-white rounded-2xl p-5 border border-[#ebe4d6] space-y-3 text-xs font-semibold text-[#5a4538]">
                  <div className="flex justify-between">
                    <span>Wheelchair Access</span>
                    <span className="text-[#1a3d2b]">Partial (Ground floor rooms only)</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Accessible Bathroom</span>
                    <span className="text-[#1a3d2b]">Available upon request</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Parking</span>
                    <span className="text-[#1a3d2b]">Free On-Site Accessible Parking</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* ── Share Modal ── */}
      {showShareModal && (
        <div className="fixed inset-0 bg-[#0a1f14]/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full border border-[#245c3a]/10 text-center">
            <h3 className="text-lg font-bold text-[#1a3d2b] mb-4">Share Homestay</h3>
            <div className="space-y-3">
              <button onClick={() => setShowShareModal(false)} className="w-full bg-[#1a3d2b] hover:bg-[#245c3a] text-white py-2.5 rounded-xl text-xs font-bold transition-colors">
                Copy Link
              </button>
              <button onClick={() => setShowShareModal(false)} className="w-full bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-xl text-xs font-bold transition-colors">
                Share on WhatsApp
              </button>
              <button onClick={() => setShowShareModal(false)} className="w-full bg-gray-100 hover:bg-gray-200 text-[#1a3d2b] py-2.5 rounded-xl text-xs font-bold transition-colors">
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Trip Modal ── */}
      {showTripModal && (
        <div className="fixed inset-0 bg-[#0a1f14]/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full border border-[#245c3a]/10">
            <h3 className="text-lg font-bold text-[#1a3d2b] mb-4">Add to Trip</h3>
            {addedToTrip ? (
              <div className="text-center py-4 space-y-4">
                <span className="text-4xl block">✓</span>
                <p className="text-sm font-semibold text-green-700 bg-green-50 px-3 py-1 rounded-full uppercase tracking-wider inline-block">Added to Your Trip!</p>
                <button onClick={() => { setShowTripModal(false); setAddedToTrip(false); }} className="w-full bg-[#1a3d2b] hover:bg-[#245c3a] text-white py-2.5 rounded-xl text-xs font-bold transition-colors">
                  Close
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-xs text-[#5a4538] font-medium leading-relaxed">
                  Select which upcoming itinerary to link this homestay with:
                </p>
                <div className="space-y-2">
                  {['Jharkhand Nature Escape', 'Weekend in Ranchi'].map((tripName, idx) => (
                    <button key={idx} onClick={() => setAddedToTrip(true)} className="w-full text-left bg-[#faf8f4] hover:bg-[#ebe4d6] border border-[#245c3a]/10 rounded-xl px-4 py-3 text-xs font-bold transition-colors">
                      {tripName}
                    </button>
                  ))}
                  <button onClick={() => { setAddedToTrip(true); }} className="w-full text-left bg-white hover:bg-[#faf8f4] border border-[#245c3a]/10 border-dashed rounded-xl px-4 py-3 text-xs font-bold text-[#5a4538] transition-colors">
                    + Create New Trip
                  </button>
                </div>
                <button onClick={() => setShowTripModal(false)} className="w-full text-center text-xs font-bold text-[#5a4538] hover:text-[#1a3d2b] underline pt-2">
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── Fullscreen Photo Lightbox ── */}
      {showAllPhotos && (
        <div className="fixed inset-0 bg-black z-50 flex flex-col justify-between p-4 sm:p-8">
          <div className="flex justify-between items-center text-white">
            <span className="text-sm font-semibold">Photo {activePhoto + 1} of {photosList.length}</span>
            <button onClick={() => setShowAllPhotos(false)} className="text-white hover:text-gray-300 text-3xl font-light">&times;</button>
          </div>
          <div className="flex-1 flex items-center justify-center">
            <img src={photosList[activePhoto]} alt="Lightbox View" className="max-h-[80vh] max-w-full object-contain rounded-xl" />
          </div>
          <div className="flex gap-2 overflow-x-auto justify-center py-4">
            {photosList.map((url, idx) => (
              <img 
                key={idx} 
                src={url} 
                alt={`Thumbnail ${idx}`} 
                onClick={() => setActivePhoto(idx)}
                className={`w-16 h-12 object-cover rounded cursor-pointer border-2 transition-all ${activePhoto === idx ? 'border-white' : 'border-transparent opacity-60'}`}
              />
            ))}
          </div>
        </div>
      )}

    </div>
  )
}
