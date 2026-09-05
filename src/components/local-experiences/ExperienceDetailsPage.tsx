import { useState, useEffect } from 'react';
import { localExperienceApi } from '../../services/api/localExperiences';
import type { LocalExperience } from '../../data/localExperiencesData';
import { LocalExperienceCard } from './LocalExperienceCard';

export interface ExperienceDetailsPageProps {
  onNavigate: (href: string) => void
  id?: string
}

export function ExperienceDetailsPage({ onNavigate, id }: ExperienceDetailsPageProps) {
  const [experience, setExperience] = useState<LocalExperience | null>(null);
  const [nearbyExperiences, setNearbyExperiences] = useState<LocalExperience[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [isSaved, setIsSaved] = useState(false)
  const [selectedDate, setSelectedDate] = useState('Today')
  const [selectedTime, setSelectedTime] = useState('')
  const [guests, setGuests] = useState(2)
  const [bookingState, setBookingState] = useState<'initial' | 'checking' | 'review' | 'confirmed'>('initial')
  
  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const res = await localExperienceApi.getBySlug(id);
        if (res.success && res.data) {
          setExperience(res.data);
          
          if (res.data.latitude && res.data.longitude) {
            const nearbyRes = await localExperienceApi.getNearby(res.data.latitude, res.data.longitude, 50, res.data.slug);
            if (nearbyRes.success) {
              setNearbyExperiences(nearbyRes.data);
            }
          }
        } else {
          setError(res.message || 'Experience not found');
        }
      } catch (err) {
        setError('Failed to load experience details');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const pricePerPerson = experience ? experience.price : 0;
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
          <button onClick={() => onNavigate('/eco-stays')} className="hover:text-green-700">Eco Stays</button>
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

  if (loading) {
    return (
      <div className="min-h-screen bg-stone-50 flex flex-col">
        <TopNav />
        <div className="flex-1 flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  if (error || !experience) {
    return (
      <div className="min-h-screen bg-stone-50 flex flex-col">
        <TopNav />
        <div className="flex-1 flex items-center justify-center flex-col p-8 text-center">
          <div className="text-4xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-stone-900 mb-2">Experience not found</h2>
          <p className="text-stone-500 mb-6">{error || "The experience you're looking for doesn't exist or is currently unavailable."}</p>
          <button onClick={() => onNavigate('/local-experiences')} className="bg-green-700 text-white px-6 py-2 rounded-lg font-bold">Back to Experiences</button>
        </div>
      </div>
    );
  }

  const fallbackImage = 'https://images.unsplash.com/photo-1542718610-a1d656d1884c?q=80&w=800&auto=format&fit=crop';
  const imageUrl = experience.image_url && experience.image_status !== 'MISSING' ? experience.image_url : fallbackImage;

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-800 pb-24 md:pb-0">
      <TopNav />

      {/* Hero Gallery */}
      <section className="bg-stone-900 w-full">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row h-[40vh] md:h-[60vh] gap-1 md:p-4">
          <div className="w-full md:w-2/3 h-full relative md:rounded-l-2xl overflow-hidden">
            <img 
              src={imageUrl} 
              className="w-full h-full object-cover opacity-90" 
              alt={experience.name} 
              onError={(e) => { (e.target as HTMLImageElement).src = fallbackImage; }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-transparent opacity-80 md:hidden"></div>
          </div>
          <div className="hidden md:flex w-1/3 flex-col gap-1 h-full">
            <div className="h-1/2 relative rounded-tr-2xl overflow-hidden bg-stone-800">
              <img src="https://images.unsplash.com/photo-1606491956689-2ea866880c84?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover opacity-80" alt="Detail" />
            </div>
            <div className="h-1/2 relative rounded-br-2xl overflow-hidden bg-stone-800">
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
              {experience.is_recommended && (
                <span className="bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full flex items-center gap-1 border border-emerald-200">✓ Recommended</span>
              )}
              {experience.community_benefit && (
                <span className="bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full flex items-center gap-1 border border-blue-200">🤝 Community Driven</span>
              )}
            </div>
            
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl md:text-5xl font-serif text-green-950 mb-2">{experience.name}</h1>
                <p className="text-lg md:text-xl text-stone-500 font-medium mb-4">{experience.location}, {experience.state}</p>
              </div>
              <div className="flex gap-2">
                <button className="w-10 h-10 rounded-full bg-white border border-stone-200 shadow-sm flex items-center justify-center hover:bg-stone-50" title="Share">↗️</button>
                <button onClick={() => setIsSaved(!isSaved)} className={`w-10 h-10 rounded-full border shadow-sm flex items-center justify-center transition-colors text-xl ${isSaved ? 'bg-white text-red-500 border-red-200' : 'bg-white text-stone-400 border-stone-200 hover:bg-stone-50'}`}>{isSaved ? '♥' : '♡'}</button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-stone-700 font-medium py-4 border-b border-stone-200">
              <span className="flex items-center gap-1.5"><span className="text-stone-900 font-bold">⭐ {experience.review_count > 0 ? experience.rating.toFixed(1) : 'New'}</span> <span className="text-stone-400 underline decoration-stone-300">({experience.review_count} reviews)</span></span>
              <span className="flex items-center gap-1.5 capitalize">🏷️ {experience.category}</span>
              <span className="flex items-center gap-1.5">⏱️ {experience.duration}</span>
              <span className="flex items-center gap-1.5">👥 {experience.min_group_size}–{experience.max_group_size} Guests</span>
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
                <p className="text-sm text-blue-800 mt-1">This experience is just a short drive from your planned route to {experience.district}. A morning slot fits perfectly.</p>
              </div>
            </div>
            <button className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg text-sm font-bold text-blue-700 hover:text-blue-900 whitespace-nowrap bg-white px-4 py-2 rounded-lg border border-blue-200 shadow-sm shrink-0">Add to Trip</button>
          </div>

          {/* About */}
          <section>
            <h2 className="text-2xl font-serif text-green-950 mb-4">About This Experience</h2>
            <p className="text-stone-700 leading-relaxed mb-6 whitespace-pre-line">
              {experience.full_description}
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
              <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
                <div className="text-2xl mb-2">🌿</div>
                <h4 className="font-bold text-stone-900 text-sm mb-1">Sustainability Score</h4>
                <p className="text-xs text-stone-600 font-bold text-green-700">{experience.sustainability_score}/100</p>
              </div>
              <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
                <div className="text-2xl mb-2">👐</div>
                <h4 className="font-bold text-stone-900 text-sm mb-1">Community Impact</h4>
                <p className="text-xs text-stone-600 line-clamp-2">{experience.community_benefit}</p>
              </div>
              <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
                <div className="text-2xl mb-2">🗣️</div>
                <h4 className="font-bold text-stone-900 text-sm mb-1">Languages</h4>
                <p className="text-xs text-stone-600">{experience.languages}</p>
              </div>
            </div>
          </section>

          {/* Timeline & Inclusions */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-serif text-green-950 mb-6">What you'll do</h2>
              <div className="text-stone-700 leading-relaxed whitespace-pre-line">
                {experience.what_you_will_do}
              </div>
            </div>
            
            <div className="space-y-6">
              {experience.what_is_included && (
                <div className="bg-stone-50 rounded-xl p-5 border border-stone-200">
                  <h3 className="font-bold text-stone-900 mb-3 flex items-center gap-2"><span className="text-green-600">✓</span> Included</h3>
                  <div className="text-sm text-stone-700 whitespace-pre-line">
                    {experience.what_is_included}
                  </div>
                </div>
              )}
              {experience.what_to_bring && (
                <div className="bg-stone-50 rounded-xl p-5 border border-stone-200">
                  <h3 className="font-bold text-stone-900 mb-3 flex items-center gap-2"><span className="text-stone-500">🎒</span> What to Bring</h3>
                  <div className="text-sm text-stone-700 whitespace-pre-line">
                    {experience.what_to_bring}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Host */}
          {experience.host_name && (
            <section className="pt-8 border-t border-stone-200">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-stone-200 border-2 border-stone-300 shadow-sm flex items-center justify-center text-xl font-bold uppercase text-stone-600">
                  {experience.host_name.charAt(0)}
                </div>
                <div>
                  <h2 className="text-2xl font-serif text-green-950">Hosted by {experience.host_name}</h2>
                  <p className="text-stone-600 font-medium">{experience.host_type}</p>
                </div>
              </div>
              <p className="text-stone-700 leading-relaxed max-w-3xl whitespace-pre-line">
                {experience.host_description}
              </p>
              {experience.contact_available && (
                <button className="mt-4 border border-stone-300 hover:border-stone-500 bg-white px-6 py-2 rounded-lg font-bold text-stone-800 transition-colors shadow-sm">Contact Host</button>
              )}
            </section>
          )}
          
          {/* Map Location */}
          <section className="pt-8 border-t border-stone-200">
             <h2 className="text-2xl font-serif text-green-950 mb-6">Where you'll meet</h2>
             <p className="text-stone-700 font-medium mb-4">📍 {experience.meeting_point}</p>
             <div className="w-full h-[300px] bg-stone-200 rounded-2xl relative overflow-hidden border border-stone-200 shadow-sm">
                <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2000&auto=format&fit=crop" className="w-full h-full object-cover opacity-80 mix-blend-multiply" alt="Map View" />
                <div className="absolute inset-0 bg-stone-900/5"></div>
                
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full flex flex-col items-center">
                   <div className="bg-green-800 text-white px-4 py-2 rounded-xl shadow-xl font-bold text-sm whitespace-nowrap mb-1">
                      {experience.location}
                   </div>
                   <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[10px] border-t-green-800 mx-auto filter drop-shadow-md"></div>
                </div>
             </div>
          </section>

        </div>

        {/* Right Column (Booking Widget) */}
        <div className="lg:w-[40%]">
          <div className="sticky top-28 bg-white rounded-3xl border border-stone-200 shadow-xl p-6 md:p-8">
            {bookingState === 'initial' && (
              <>
                <div className="mb-6">
                  <span className="text-2xl md:text-3xl font-serif font-bold text-green-950">₹{pricePerPerson.toLocaleString('en-IN')}</span>
                  <span className="text-stone-500 font-medium ml-2">/ {(experience.price_type || '').toLowerCase() === 'per person' ? 'person' : 'group'}</span>
                </div>

                <div className="border border-stone-300 rounded-xl overflow-hidden mb-6 bg-white">
                  <div className="flex border-b border-stone-300">
                    <div className="flex-1 p-3 border-r border-stone-300 cursor-pointer hover:bg-stone-50">
                      <div className="text-[10px] uppercase font-bold text-stone-900 mb-1">Date</div>
                      <select className="w-full bg-transparent text-stone-700 font-medium outline-none cursor-pointer text-sm">
                        <option>Today</option>
                        <option>Tomorrow</option>
                        <option>This Weekend</option>
                      </select>
                    </div>
                    <div className="flex-1 p-3 cursor-pointer hover:bg-stone-50">
                      <div className="text-[10px] uppercase font-bold text-stone-900 mb-1">Time</div>
                      <select className="w-full bg-transparent text-stone-700 font-medium outline-none cursor-pointer text-sm">
                        <option>09:00 AM</option>
                        <option>02:00 PM</option>
                        <option>04:00 PM</option>
                      </select>
                    </div>
                  </div>
                  <div className="p-3 cursor-pointer hover:bg-stone-50 flex justify-between items-center" onClick={() => setGuests(g => g === 8 ? 8 : g + 1)}>
                    <div>
                      <div className="text-[10px] uppercase font-bold text-stone-900 mb-1">Guests</div>
                      <div className="text-stone-700 font-medium text-sm">{guests} guests</div>
                    </div>
                    <div className="text-stone-400">▼</div>
                  </div>
                </div>

                <button 
                  onClick={handleBookClick}
                  className="w-full bg-green-700 hover:bg-green-800 text-white font-bold py-4 rounded-xl shadow-sm transition-all hover:shadow-md mb-4"
                >
                  {experience.booking_required ? 'Request to Book' : 'Book Experience'}
                </button>
                <div className="text-center text-xs text-stone-500 font-medium flex items-center justify-center gap-1.5">
                  <span className="text-sm">🔒</span> Secure booking through YATREN
                </div>
              </>
            )}

            {bookingState === 'checking' && (
              <div className="py-12 flex flex-col items-center text-center">
                <div className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin mb-6"></div>
                <h3 className="font-bold text-green-950 text-xl mb-2">Checking Availability</h3>
                <p className="text-stone-500 text-sm">Confirming with the host for {guests} guests...</p>
              </div>
            )}

            {bookingState === 'review' && (
              <div>
                <h3 className="font-serif text-2xl text-green-950 mb-6 border-b border-stone-200 pb-4">Review Details</h3>
                
                <div className="space-y-4 mb-6 text-sm">
                  <div className="flex justify-between">
                    <span className="text-stone-600 font-medium">Date</span>
                    <span className="text-stone-900 font-bold">{selectedDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-600 font-medium">Time</span>
                    <span className="text-stone-900 font-bold">02:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-600 font-medium">Guests</span>
                    <span className="text-stone-900 font-bold">{guests} Adults</span>
                  </div>
                </div>

                <div className="border-t border-stone-200 pt-4 space-y-3 text-sm mb-6">
                  <div className="flex justify-between text-stone-600">
                    <span>₹{pricePerPerson} × {guests} guests</span>
                    <span>₹{pricePerPerson * guests}</span>
                  </div>
                  <div className="flex justify-between text-stone-600 underline decoration-stone-300 decoration-dotted cursor-help" title="Helps us maintain the platform and verify hosts">
                    <span>YATREN Service Fee</span>
                    <span>₹{platformFee}</span>
                  </div>
                  <div className="flex justify-between text-stone-600">
                    <span>Taxes</span>
                    <span>₹{taxes}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg text-green-950 pt-3 border-t border-stone-200">
                    <span>Total (INR)</span>
                    <span>₹{calculateTotal().toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <button 
                  onClick={handleBookClick}
                  className="w-full bg-green-700 hover:bg-green-800 text-white font-bold py-4 rounded-xl shadow-sm transition-all mb-4"
                >
                  Confirm & Pay
                </button>
                <button 
                  onClick={() => setBookingState('initial')}
                  className="w-full bg-white hover:bg-stone-50 text-stone-800 font-bold py-3 rounded-xl border border-stone-200 transition-colors"
                >
                  Back
                </button>
              </div>
            )}

            {bookingState === 'confirmed' && (
              <div className="py-8 flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-3xl mb-6">
                  ✓
                </div>
                <h3 className="font-serif text-2xl text-green-950 mb-2">Booking Confirmed!</h3>
                <p className="text-stone-600 mb-8 max-w-[250px]">Your host has been notified. We've sent the details to your email.</p>
                <div className="w-full bg-stone-50 border border-stone-200 rounded-xl p-4 mb-6">
                  <div className="text-xs uppercase font-bold text-stone-500 mb-1">Booking ID</div>
                  <div className="font-mono text-sm text-stone-900 font-bold tracking-wider">YTR-{Math.floor(Math.random() * 1000000)}</div>
                </div>
                <button 
                  onClick={() => onNavigate('/my-trips')}
                  className="w-full bg-stone-900 hover:bg-stone-800 text-white font-bold py-4 rounded-xl shadow-sm transition-all"
                >
                  View in My Trips
                </button>
              </div>
            )}
            
            {experience.sustainability_score > 80 && bookingState === 'initial' && (
              <div className="mt-6 bg-green-50 rounded-xl p-4 border border-green-100 flex items-start gap-3">
                <span className="text-green-700 text-xl">🌿</span>
                <div>
                  <h4 className="font-bold text-green-900 text-sm">Highly Sustainable</h4>
                  <p className="text-xs text-green-800 mt-1">This experience contributes significantly to local conservation efforts.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Explore More - Nearby Experiences */}
      {nearbyExperiences.length > 0 && (
        <section className="bg-white border-t border-stone-200 py-16 mt-8 shrink-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-serif text-green-950 mb-8">More to explore nearby</h2>
            <div className="flex gap-6 overflow-x-auto pb-8 hide-scrollbar snap-x">
              {nearbyExperiences.map(exp => (
                <div key={exp.id} className="snap-start w-[85vw] sm:w-[280px] lg:w-[300px] shrink-0">
                  <LocalExperienceCard 
                    experience={exp} 
                    onView={(e) => {
                      onNavigate(`/experience-details?id=${e.slug}`);
                      window.scrollTo(0, 0);
                    }} 
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
