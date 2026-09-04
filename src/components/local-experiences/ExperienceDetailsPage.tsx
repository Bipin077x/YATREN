import { useState, useEffect } from 'react';
import { Reveal } from '../ui/Reveal';

export interface ExperienceDetailsPageProps {
  onNavigate: (href: string) => void
  id?: string
}

export function ExperienceDetailsPage({ onNavigate }: ExperienceDetailsPageProps) {
  const [isSaved, setIsSaved] = useState(false)
  const [selectedDate, setSelectedDate] = useState('Today')
  const [selectedTime, setSelectedTime] = useState('')
  const [guests, setGuests] = useState(2)
  const [bookingState, setBookingState] = useState<'initial' | 'checking' | 'review' | 'confirmed'>('initial')
  
  const pricePerPerson = 800
  const platformFee = 50
  const taxes = 153
  
  const calculateTotal = () => {
    return (pricePerPerson * guests) + platformFee + taxes
  }

  // Top Nav
  const TopNav = () => (
    <header className="bg-white border-b border-stone-200 sticky top-0 z-50 px-4 md:px-8 py-4 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-4 md:gap-8">
        <div className="flex items-center gap-2 text-green-950 text-lg md:text-xl font-serif cursor-pointer" onClick={() => onNavigate('/home')}>
          <span className="text-xl md:text-2xl">🌿</span>
          <span className="hidden md:inline">YATREN</span>
        </div>
        <nav className="hidden lg:flex gap-6 text-sm font-medium text-stone-600">
          <button onClick={() => onNavigate('/home')} className="hover:text-green-700">Home</button>
          <button onClick={() => onNavigate('/explore')} className="hover:text-green-700">Explore</button>
          <button onClick={() => onNavigate('/ai-planner')} className="hover:text-green-700">Plan Trip</button>
          <button onClick={() => onNavigate('/local-experiences')} className="text-green-700 font-bold">Experiences</button>
          <button onClick={() => onNavigate('/admin-eco-stays')} className="hover:text-green-700">Eco Stays</button>
          <button onClick={() => onNavigate('/marketplace')} className="hover:text-green-700">Marketplace</button>
        </nav>
      </div>
      <div className="flex items-center gap-4 md:gap-6">
        <button className="hidden md:block text-stone-500 hover:text-stone-800 font-medium text-sm">My Trips</button>
        <button className="hidden md:block text-stone-500 hover:text-stone-800 font-medium text-sm">Saved</button>
        <button className="relative p-2 text-stone-600 hover:bg-stone-100 rounded-full" onClick={() => onNavigate('/notifications')}>🔔</button>
        <div className="w-8 h-8 md:w-10 md:h-10 bg-green-700 text-white rounded-full flex items-center justify-center font-bold shadow-sm cursor-pointer" onClick={() => onNavigate('/profile')}>B</div>
      </div>
    </header>
  )

  const handleBookClick = () => {
    if (bookingState === 'initial') {
      setBookingState('checking')
      setTimeout(() => setBookingState('review'), 1000)
    } else if (bookingState === 'review') {
      setBookingState('checking')
      setTimeout(() => setBookingState('confirmed'), 1500)
    }
  }

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-800 pb-24 md:pb-0">
      <TopNav />

      {/* Hero Gallery */}
      <section className="bg-stone-900 w-full">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row h-[40vh] md:h-[60vh] gap-1 md:p-4">
          <div className="w-full md:w-2/3 h-full relative md:rounded-l-2xl overflow-hidden">
            <img src="https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?q=80&w=2000&auto=format&fit=crop" className="w-full h-full object-cover opacity-80" alt="Dokra Craft" />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-transparent opacity-80 md:hidden"></div>
          </div>
          <div className="hidden md:flex w-1/3 flex-col gap-1 h-full">
            <div className="h-1/2 relative rounded-tr-2xl overflow-hidden">
              <img src="https://images.unsplash.com/photo-1606491956689-2ea866880c84?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover opacity-80" alt="Detail" />
            </div>
            <div className="h-1/2 relative rounded-br-2xl overflow-hidden">
              <img src="https://images.unsplash.com/photo-1546743153-f726cb3dbce7?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover opacity-80" alt="Environment" />
              <button className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg absolute bottom-4 right-4 bg-white/90 backdrop-blur px-4 py-2 rounded-lg font-bold text-sm shadow-sm hover:bg-white transition-colors flex items-center gap-2">
                <span>🖼️</span> Show All Photos
              </button>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex flex-col lg:flex-row gap-12">
        
        {/* Left Column (Details) */}
        <div className="lg:w-[60%] space-y-12">
          
          {/* Header Info */}
          <div>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full flex items-center gap-1 border border-emerald-200">✓ Verified Experience</span>
              <span className="bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full flex items-center gap-1 border border-emerald-200">✓ Verified Host</span>
            </div>
            
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl md:text-5xl font-serif text-green-950 mb-2">Dokra Craft Workshop</h1>
                <p className="text-lg md:text-xl text-stone-500 font-medium mb-4">Khunti, Jharkhand</p>
              </div>
              <div className="flex gap-2">
                <button className="w-10 h-10 rounded-full bg-white border border-stone-200 shadow-sm flex items-center justify-center hover:bg-stone-50" title="Share">↗️</button>
                <button onClick={() => setIsSaved(!isSaved)} className={`w-10 h-10 rounded-full border shadow-sm flex items-center justify-center transition-colors text-xl ${isSaved ? 'bg-white text-red-500 border-red-200' : 'bg-white text-stone-400 border-stone-200 hover:bg-stone-50'}`}>{isSaved ? '♥' : '♡'}</button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-stone-700 font-medium py-4 border-b border-stone-200">
              <span className="flex items-center gap-1.5"><span className="text-stone-900 font-bold">⭐ 4.9</span> <span className="text-stone-400 underline decoration-stone-300">(128 reviews)</span></span>
              <span className="flex items-center gap-1.5">🏺 Craft & Culture</span>
              <span className="flex items-center gap-1.5">⏱️ 2 Hours</span>
              <span className="flex items-center gap-1.5">👥 2–8 Guests</span>
            </div>
          </div>

          {/* AI Insights Banner */}
          <div className="bg-blue-50 border border-blue-200 p-5 rounded-2xl flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            <div className="flex gap-3 items-start">
              <span className="text-2xl mt-1 md:mt-0">🤖</span>
              <div>
                <h3 className="font-bold text-blue-900 text-sm flex items-center gap-2">
                  Fits Your Trip
                  <span className="bg-blue-200 text-blue-800 text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded font-bold">AI Trip Fit</span>
                </h3>
                <p className="text-sm text-blue-800 mt-1">This experience is just 8 km from your Day 2 route to Ranchi. A 3:00 PM slot fits perfectly between your planned activities.</p>
              </div>
            </div>
            <button className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg text-sm font-bold text-blue-700 hover:text-blue-900 whitespace-nowrap bg-white px-4 py-2 rounded-lg border border-blue-200 shadow-sm shrink-0">Add to Trip</button>
          </div>

          {/* About */}
          <section>
            <h2 className="text-2xl font-serif text-green-950 mb-4">About This Experience</h2>
            <p className="text-stone-700 leading-relaxed mb-6">
              Step into the world of traditional Dokra metalcraft, a non-ferrous metal casting technique using the lost-wax casting process. This art form has been used in India for over 4,000 years. In this intimate workshop hosted by Birsa and his family, you'll learn the history of this craft in the Chotanagpur plateau, see how the wax threads are prepared, and create your own small clay and wax mold.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
                <div className="text-2xl mb-2">🎨</div>
                <h4 className="font-bold text-stone-900 text-sm mb-1">Learn the Craft</h4>
                <p className="text-xs text-stone-600">Understand the traditional lost-wax process.</p>
              </div>
              <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
                <div className="text-2xl mb-2">👐</div>
                <h4 className="font-bold text-stone-900 text-sm mb-1">Hands-On Activity</h4>
                <p className="text-xs text-stone-600">Create your own small piece to take home.</p>
              </div>
              <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
                <div className="text-2xl mb-2">🏺</div>
                <h4 className="font-bold text-stone-900 text-sm mb-1">Meet the Artisan</h4>
                <p className="text-xs text-stone-600">Learn directly from generational makers.</p>
              </div>
            </div>
          </section>

          {/* Timeline & Inclusions */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-serif text-green-950 mb-6">Your Experience</h2>
              <div className="border-l-2 border-stone-200 ml-3 space-y-6 pb-2">
                <div className="relative pl-6">
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-stone-300 border-2 border-white"></div>
                  <div className="font-bold text-sm text-stone-900">00:00</div>
                  <div className="text-sm text-stone-600">Meet your host and traditional welcome.</div>
                </div>
                <div className="relative pl-6">
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-stone-300 border-2 border-white"></div>
                  <div className="font-bold text-sm text-stone-900">00:15</div>
                  <div className="text-sm text-stone-600">Introduction to Dokra history and tools.</div>
                </div>
                <div className="relative pl-6">
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-stone-300 border-2 border-white"></div>
                  <div className="font-bold text-sm text-stone-900">00:45</div>
                  <div className="text-sm text-stone-600">Hands-on wax string preparation and molding.</div>
                </div>
                <div className="relative pl-6">
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-green-500 border-2 border-white"></div>
                  <div className="font-bold text-sm text-stone-900">02:00</div>
                  <div className="text-sm text-stone-600">Tea, local snacks, and workshop conclusion.</div>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="bg-stone-50 rounded-xl p-5 border border-stone-200">
                <h3 className="font-bold text-stone-900 mb-3 flex items-center gap-2"><span>✓</span> Included</h3>
                <ul className="text-sm text-stone-700 space-y-2">
                  <li>• Workshop Materials (wax, clay)</li>
                  <li>• Local Guidance & Instruction</li>
                  <li>• Traditional tea and snacks</li>
                  <li>• Small finished Dokra artifact</li>
                </ul>
              </div>
              <div className="bg-stone-50 rounded-xl p-5 border border-stone-200">
                <h3 className="font-bold text-stone-900 mb-3 flex items-center gap-2"><span>✕</span> Not Included</h3>
                <ul className="text-sm text-stone-700 space-y-2">
                  <li>• Transport to Khunti</li>
                  <li>• Full Meals</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Host & Sustainability */}
          <section className="bg-emerald-50 rounded-2xl border border-emerald-100 overflow-hidden">
            <div className="p-6 md:p-8 flex flex-col md:flex-row gap-8 items-start">
              <div className="w-full md:w-1/3 text-center space-y-3">
                <img src="https://images.unsplash.com/photo-1542718610-a1d656d1884c?q=80&w=200&auto=format&fit=crop" className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-white shadow-sm" alt="Host" />
                <div>
                  <h3 className="font-bold text-lg text-emerald-950">Birsa Munda</h3>
                  <p className="text-xs text-emerald-800 font-medium uppercase tracking-wider">Master Artisan</p>
                </div>
                <div className="flex flex-col gap-1 items-center pt-2">
                  <span className="text-xs font-bold text-emerald-800 flex items-center gap-1">✓ Identity Verified</span>
                  <span className="text-xs font-bold text-emerald-800 flex items-center gap-1">✓ Platform Approved</span>
                </div>
                <button className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg w-full mt-2 py-2 bg-white border border-emerald-200 rounded-lg text-emerald-800 font-bold text-sm hover:bg-emerald-100 transition-colors shadow-sm">Contact Host</button>
              </div>
              <div className="w-full md:w-2/3 space-y-6">
                <div>
                  <h2 className="text-2xl font-serif text-emerald-950 mb-3">About the Host</h2>
                  <p className="text-sm text-emerald-900/80 leading-relaxed">
                    Birsa is a third-generation Dokra artisan living in Khunti district. He has been practicing this craft since childhood and is passionate about preserving traditional tribal motifs while adapting to modern aesthetics. He speaks Hindi, Sadri, and basic English.
                  </p>
                </div>
                
                <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-white rounded-xl p-5 border border-emerald-100 shadow-sm">
                  <h3 className="font-bold text-emerald-950 mb-3 flex items-center gap-2"><span>🌿</span> Community Benefit</h3>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2 text-sm text-emerald-900/80">
                      <span className="mt-0.5 text-emerald-600">✓</span>
                      <span><strong>100%</strong> of experience revenue goes directly to Birsa's family cooperative.</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm text-emerald-900/80">
                      <span className="mt-0.5 text-emerald-600">✓</span>
                      <span>Materials are sourced locally and sustainably.</span>
                    </div>
                  </div>
                  <div className="mt-4 pt-3 border-t border-emerald-50 text-xs text-emerald-600 font-medium flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                    Verified by YATREN Platform
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-amber-50 p-4 border-t border-amber-100">
              <h4 className="font-bold text-amber-900 text-sm flex items-center gap-2 mb-2"><span>🏺</span> Experience With Respect</h4>
              <p className="text-xs text-amber-800">Please ask before photographing community members not involved in the workshop. Respect local customs and follow the host's instructions regarding access to specific workspaces.</p>
            </div>
          </section>

          {/* Map & Logistics */}
          <section>
            <h2 className="text-2xl font-serif text-green-950 mb-6">📍 Meeting Point & Logistics</h2>
            <div className="h-64 bg-stone-200 rounded-2xl relative overflow-hidden shadow-sm border border-stone-200 mb-6">
              <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover opacity-80" alt="Map View" />
              <div className="absolute inset-0 bg-stone-900/10"></div>
              
              <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-full">
                <div className="bg-blue-600 text-white px-3 py-1.5 rounded-lg shadow-lg font-bold text-xs whitespace-nowrap">Meeting Point</div>
                <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-blue-600 mx-auto"></div>
              </div>

              <div className="absolute bottom-4 right-4 flex gap-2">
                <button className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-white text-stone-800 px-4 py-2 rounded-lg font-bold shadow-lg hover:bg-stone-50 transition-colors text-sm border border-stone-200">
                  Open Map
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
                <h4 className="font-bold text-stone-900 text-sm mb-1">Location</h4>
                <p className="text-xs text-stone-600">Khunti Art Center (Exact address provided after booking)</p>
              </div>
              <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
                <h4 className="font-bold text-stone-900 text-sm mb-1">Before You Go</h4>
                <p className="text-xs text-stone-600">Wear clothes you don't mind getting dusty. Water provided.</p>
              </div>
              <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
                <h4 className="font-bold text-stone-900 text-sm mb-1 flex items-center gap-1"><span>♿</span> Accessibility</h4>
                <p className="text-xs text-stone-600">Ground floor access. Accessible restroom available.</p>
              </div>
            </div>
          </section>

          {/* Reviews */}
          <section>
            <div className="flex justify-between items-end mb-6">
              <div>
                <h2 className="text-2xl font-serif text-green-950 mb-1">⭐ Traveler Reviews</h2>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-stone-900">4.9</span>
                  <div className="text-sm text-stone-500">based on 128 verified bookings</div>
                </div>
              </div>
            </div>
            
            <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl mb-6 flex gap-3 items-start">
              <span className="text-xl">🤖</span>
              <div>
                <h4 className="font-bold text-blue-900 text-sm flex items-center gap-2">
                  Review Summary
                  <span className="bg-white/50 text-blue-800 text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded font-bold border border-blue-200">AI Generated</span>
                </h4>
                <div className="text-sm text-blue-800 mt-2 space-y-1">
                  <p>✓ Travelers often mention a <strong>friendly host</strong> and <strong>authentic hands-on experience</strong>.</p>
                  <p>✓ Highly recommended for families with older children.</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-white p-5 rounded-xl border border-stone-200 shadow-sm">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-stone-200 rounded-full flex items-center justify-center font-bold text-stone-500">R</div>
                    <div>
                      <div className="font-bold text-stone-900 text-sm">Rahul S.</div>
                      <div className="text-xs text-stone-500">November 2023 • ✓ Verified Booking</div>
                    </div>
                  </div>
                  <div className="text-sm font-bold">⭐ 5.0</div>
                </div>
                <p className="text-sm text-stone-700 leading-relaxed">Birsa was an incredible host. Learning the process from start to finish gave me a huge appreciation for the art. The small piece I made is now sitting on my desk. Highly recommended if you are in the Ranchi/Khunti area.</p>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column (Sticky Booking Widget) */}
        <div className="lg:w-[40%]">
          <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sticky top-[100px] bg-white rounded-2xl border border-stone-200 shadow-xl overflow-hidden">
            
            {bookingState === 'initial' || bookingState === 'checking' ? (
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <div className="text-sm text-stone-500 font-bold uppercase tracking-wider mb-1">From</div>
                    <div className="text-3xl font-bold text-stone-900">₹800 <span className="text-base font-normal text-stone-500">/ person</span></div>
                  </div>
                  <div className="bg-green-100 text-green-800 px-3 py-1 rounded text-xs font-bold flex items-center gap-1 border border-green-200">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    Available
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  {/* Date/Time Selectors */}
                  <div className="border border-stone-300 rounded-xl overflow-hidden flex flex-col">
                    <div className="flex divide-x divide-stone-300 border-b border-stone-300">
                      <div className="flex-1 p-3">
                        <label className="block text-[10px] font-bold uppercase text-stone-500 mb-1">Date</label>
                        <select 
                          className="w-full bg-transparent font-bold text-stone-900 focus:outline-none cursor-pointer"
                          value={selectedDate}
                          onChange={(e) => setSelectedDate(e.target.value)}
                        >
                          <option>Today</option>
                          <option>Tomorrow</option>
                          <option>Sat, 28 Aug</option>
                          <option>Sun, 29 Aug</option>
                        </select>
                      </div>
                      <div className="flex-1 p-3">
                        <label className="block text-[10px] font-bold uppercase text-stone-500 mb-1">Time</label>
                        <select 
                          className="w-full bg-transparent font-bold text-stone-900 focus:outline-none cursor-pointer"
                          value={selectedTime}
                          onChange={(e) => setSelectedTime(e.target.value)}
                        >
                          <option value="">Select Time</option>
                          <option value="09:00">09:00 AM</option>
                          <option value="14:00">02:00 PM</option>
                        </select>
                      </div>
                    </div>
                    <div className="p-3 flex justify-between items-center">
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-stone-500 mb-1">Guests</label>
                        <div className="font-bold text-stone-900">{guests} Guests</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <button onClick={() => setGuests(Math.max(1, guests - 1))} className="w-8 h-8 rounded-full border border-stone-300 flex items-center justify-center hover:bg-stone-50 text-stone-600 font-bold">−</button>
                        <button onClick={() => setGuests(Math.min(8, guests + 1))} className="w-8 h-8 rounded-full border border-stone-300 flex items-center justify-center hover:bg-stone-50 text-stone-600 font-bold">+</button>
                      </div>
                    </div>
                  </div>

                  {/* Pricing Breakdown (Visible once time is selected for mockup purposes) */}
                  {selectedTime && (
                    <div className="space-y-3 pt-2 text-sm animate-in fade-in duration-300">
                      <div className="flex justify-between items-center text-stone-600">
                        <span className="underline decoration-stone-300">₹{pricePerPerson} × {guests} guests</span>
                        <span>₹{pricePerPerson * guests}</span>
                      </div>
                      <div className="flex justify-between items-center text-stone-600">
                        <span className="underline decoration-stone-300">Platform fee</span>
                        <span>₹{platformFee}</span>
                      </div>
                      <div className="flex justify-between items-center text-stone-600">
                        <span className="underline decoration-stone-300">Taxes</span>
                        <span>₹{taxes}</span>
                      </div>
                      <div className="border-t border-stone-200 pt-3 flex justify-between items-center font-bold text-stone-900 text-lg">
                        <span>Total Estimate</span>
                        <span>₹{calculateTotal()}</span>
                      </div>
                    </div>
                  )}
                </div>

                <button 
                  onClick={handleBookClick}
                  disabled={!selectedTime || bookingState === 'checking'}
                  className={`w-full py-4 rounded-xl font-bold text-lg shadow-sm transition-colors flex justify-center items-center gap-2 ${
                    !selectedTime 
                      ? 'bg-stone-200 text-stone-400 cursor-not-allowed' 
                      : bookingState === 'checking'
                      ? 'bg-green-800 text-white cursor-wait'
                      : 'bg-green-700 hover:bg-green-800 text-white'
                  }`}
                >
                  {bookingState === 'checking' ? (
                    <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span> Checking Availability...</>
                  ) : selectedTime ? (
                    'Book Experience'
                  ) : (
                    'Check Availability'
                  )}
                </button>
                <div className="text-center text-xs text-stone-500 mt-4 font-medium">
                  Free cancellation until 48 hours before.
                </div>
              </div>
            ) : bookingState === 'review' ? (
              <div className="p-6 animate-in fade-in slide-in-from-right duration-300">
                <h3 className="font-serif text-2xl text-green-950 mb-6">Review Your Booking</h3>
                
                <div className="bg-stone-50 border border-stone-200 rounded-xl p-4 space-y-4 mb-6 text-sm">
                  <div className="flex justify-between items-start">
                    <span className="text-stone-500 font-bold">Date & Time</span>
                    <span className="font-bold text-stone-900 text-right">{selectedDate}<br/>{selectedTime} PM</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-stone-500 font-bold">Guests</span>
                    <span className="font-bold text-stone-900">{guests} Adults</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-stone-500 font-bold">Host</span>
                    <span className="font-bold text-stone-900">Birsa Munda</span>
                  </div>
                  <div className="border-t border-stone-200 pt-4 flex justify-between items-center font-bold text-stone-900 text-lg">
                    <span>Total Pay</span>
                    <span>₹{calculateTotal()}</span>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 p-3 rounded-lg mb-6 flex gap-2 text-xs text-blue-800">
                  <span className="text-lg">🔒</span>
                  <span>Payment is secure. Your information is encrypted and never shared.</span>
                </div>

                <button 
                  onClick={handleBookClick}
                  className="w-full py-4 bg-green-950 hover:bg-green-900 text-white rounded-xl font-bold text-lg shadow-sm transition-colors"
                >
                  Continue to Payment
                </button>
                <button onClick={() => setBookingState('initial')} className="w-full py-3 mt-2 text-stone-500 font-bold hover:text-stone-800 text-sm transition-colors">
                  ← Back to details
                </button>
              </div>
            ) : (
              <div className="p-8 text-center animate-in fade-in zoom-in-95 duration-500">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-4xl mx-auto mb-6 shadow-sm border-4 border-white">
                  ✓
                </div>
                <h3 className="font-serif text-3xl text-green-950 mb-2">🎉 Booking Confirmed</h3>
                <p className="text-stone-600 font-medium mb-6">Your experience with Birsa has been confirmed. We've sent details to your email.</p>
                <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 mb-6">
                  <div className="text-xs text-stone-500 font-bold uppercase tracking-wider mb-1">Booking ID</div>
                  <div className="font-mono font-bold text-stone-900">JHK-EXP-8942A</div>
                </div>
                <div className="space-y-3">
                  <button onClick={() => onNavigate('/my-trips')} className="w-full py-3 bg-green-700 hover:bg-green-800 text-white rounded-xl font-bold shadow-sm transition-colors">
                    View My Trip
                  </button>
                  <button className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg w-full py-3 bg-white border border-stone-300 hover:bg-stone-50 text-stone-700 rounded-xl font-bold shadow-sm transition-colors">
                    Add to Calendar
                  </button>
                </div>
              </div>
            )}
            
            {/* Trust Badges */}
            <div className="bg-stone-50 p-4 border-t border-stone-200 flex justify-center gap-6">
              <span className="flex items-center gap-1.5 text-xs font-bold text-stone-500">
                <span className="text-base text-green-700">✓</span> Verified Host
              </span>
              <span className="flex items-center gap-1.5 text-xs font-bold text-stone-500">
                <span className="text-base text-blue-700">🔒</span> Secure Pay
              </span>
            </div>
          </div>
          
          <div className="mt-6 flex items-start gap-2 text-xs text-stone-500 px-2">
            <span className="text-lg">🛡️</span>
            <p>Every booking is covered by YATREN protection. We protect against host cancellations and listing inaccuracies.</p>
          </div>
        </div>

      </main>

      {/* Mobile Bottom Action Bar (visible when scrolled past booking card on mobile) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 p-4 pb-safe z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <div className="flex justify-between items-center gap-4">
          <div>
            <div className="font-bold text-stone-900">₹800 <span className="text-xs font-normal text-stone-500">/ person</span></div>
            <div className="text-xs text-stone-500 underline">23 Aug • 09:00 AM</div>
          </div>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="px-8 py-3 bg-green-700 text-white font-bold rounded-lg shadow-sm">
            Book
          </button>
        </div>
      </div>

    </div>
  )
}
