import { useState, useEffect } from 'react';
import { staysData, type Stay } from '../../data/staysData';

export interface StayDetailsPageProps {
  onNavigate: (href: string) => void;
  id?: string;
}

export function StayDetailsPage({ onNavigate, id }: StayDetailsPageProps) {
  const [stay, setStay] = useState<Stay | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    if (id) {
      const found = staysData.find(s => s.id === id);
      setStay(found || null);
    }
    setLoading(false);
  }, [id]);

  const TopNav = () => (
    <header className="bg-white border-b border-stone-200 sticky top-0 z-50 px-4 md:px-8 py-4 flex items-center justify-between shrink-0 shadow-sm">
      <div className="flex items-center gap-4 md:gap-8">
        <div className="flex items-center gap-2 text-green-950 text-lg md:text-xl font-serif cursor-pointer" onClick={() => onNavigate('/home')}>
          <span className="text-xl md:text-2xl">🌿</span>
          <span className="hidden md:inline">YATREN</span>
        </div>
        <nav className="hidden lg:flex gap-6 text-sm font-medium text-stone-600">
          <button onClick={() => onNavigate('/home')} className="hover:text-green-700">Home</button>
          <button onClick={() => onNavigate('/explore')} className="hover:text-green-700">Explore</button>
          <button onClick={() => onNavigate('/eco-stays')} className="text-green-700 font-bold">Stays</button>
        </nav>
      </div>
      <div className="flex items-center gap-4 md:gap-6">
        <button className="relative p-2 text-stone-600 hover:bg-stone-100 rounded-full" onClick={() => onNavigate('/notifications')}>🔔</button>
        <div className="w-8 h-8 md:w-10 md:h-10 bg-green-700 text-white rounded-full flex items-center justify-center font-bold shadow-sm cursor-pointer" onClick={() => onNavigate('/profile')}>B</div>
      </div>
    </header>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-stone-50 flex flex-col font-sans">
        <TopNav />
        <div className="flex-1 flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  if (!stay) {
    return (
      <div className="min-h-screen bg-stone-50 flex flex-col font-sans">
        <TopNav />
        <div className="flex-1 flex flex-col items-center justify-center p-8">
          <h2 className="text-3xl font-serif text-stone-900 mb-4">Stay Not Found</h2>
          <p className="text-stone-500 mb-8">We couldn't find the stay you're looking for.</p>
          <button onClick={() => onNavigate('/eco-stays')} className="bg-green-700 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-800 transition-colors">
            Browse All Stays
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col font-sans text-stone-800 pb-24 lg:pb-0">
      <TopNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1">
        {/* Breadcrumb / Back button */}
        <button onClick={() => onNavigate('/eco-stays')} className="mb-6 flex items-center gap-2 text-stone-500 hover:text-green-700 font-bold transition-colors text-sm">
          <span>←</span> Back to Stays
        </button>

        {/* Gallery Section */}
        <div className="mb-8 md:mb-12">
          <h1 className="text-3xl md:text-5xl font-serif text-green-950 mb-4">{stay.name}</h1>
          <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-stone-600 mb-6">
            <span className="flex items-center gap-1 font-bold text-stone-900">
              ⭐ {stay.rating} <span className="text-stone-500 font-normal">({stay.review_count} reviews)</span>
            </span>
            <span className="text-stone-300">•</span>
            <span className="flex items-center gap-1">
              📍 {stay.city}, {stay.state}
            </span>
            <span className="text-stone-300">•</span>
            <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-bold uppercase tracking-wider">
              {stay.category}
            </span>
            {stay.status === 'active' && (
              <span className="text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-1 rounded text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                ✓ Verified
              </span>
            )}
          </div>

          <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[500px] rounded-3xl overflow-hidden shadow-lg group">
            <img 
              src={stay.image_url || 'https://images.unsplash.com/photo-1542718610-a1d656d1884c?q=80&w=2000&auto=format&fit=crop'} 
              alt={stay.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1542718610-a1d656d1884c?q=80&w=2000&auto=format&fit=crop';
              }}
            />
          </div>
        </div>

        {/* Content Layout */}
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Left Column: Details */}
          <div className="flex-[2] space-y-12">
            
            {/* Description */}
            <section>
              <h2 className="text-2xl font-serif text-stone-900 mb-4">About this stay</h2>
              <p className="text-stone-600 leading-relaxed text-lg">{stay.description}</p>
            </section>

            <hr className="border-stone-200" />

            {/* Amenities */}
            <section>
              <h2 className="text-2xl font-serif text-stone-900 mb-6">What this place offers</h2>
              {stay.amenities && stay.amenities.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-4">
                  {stay.amenities.map((amenity, idx) => {
                    // Simple icon mapping based on amenity text
                    let icon = '✨';
                    const aLower = amenity.toLowerCase();
                    if (aLower.includes('wifi')) icon = '📶';
                    if (aLower.includes('park')) icon = '🅿️';
                    if (aLower.includes('bonfire')) icon = '🔥';
                    if (aLower.includes('nature')) icon = '🌿';
                    if (aLower.includes('water')) icon = '🚿';
                    if (aLower.includes('eco')) icon = '♻️';
                    if (aLower.includes('food')) icon = '🍲';
                    if (aLower.includes('trek')) icon = '🥾';
                    if (aLower.includes('garden')) icon = '🌻';
                    if (aLower.includes('air')) icon = '❄️';
                    if (aLower.includes('family')) icon = '👨‍👩‍👧‍👦';
                    if (aLower.includes('camp')) icon = '🏕️';
                    if (aLower.includes('pool')) icon = '🏊';
                    if (aLower.includes('room service')) icon = '🛎️';
                    if (aLower.includes('spa')) icon = '💆';

                    return (
                      <div key={idx} className="flex items-center gap-3 text-stone-700 font-medium">
                        <span className="text-xl w-8 h-8 flex items-center justify-center bg-stone-100 rounded-full">{icon}</span>
                        <span>{amenity}</span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-stone-500">Amenities information not available.</p>
              )}
            </section>

            <hr className="border-stone-200" />

            {/* Location & Map Area */}
            <section>
              <h2 className="text-2xl font-serif text-stone-900 mb-6">Location</h2>
              <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm mb-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-50 text-green-700 rounded-full flex items-center justify-center text-xl shrink-0">
                    📍
                  </div>
                  <div>
                    <h3 className="font-bold text-stone-900 text-lg mb-1">{stay.address}</h3>
                    <p className="text-stone-500">{stay.city}, {stay.district}, {stay.state}</p>
                    <div className="mt-4 flex items-center gap-2 text-xs font-bold text-stone-400 uppercase tracking-wider">
                      Coordinates: {stay.latitude.toFixed(4)}, {stay.longitude.toFixed(4)}
                    </div>
                  </div>
                </div>
              </div>
              {/* Optional static map placeholder to enhance aesthetics */}
              <div className="w-full h-48 bg-stone-200 rounded-2xl relative overflow-hidden">
                <img src={`https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1200&auto=format&fit=crop`} className="w-full h-full object-cover opacity-60 mix-blend-multiply" alt="Map Region" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/90 backdrop-blur px-4 py-2 rounded-lg shadow-sm font-bold text-stone-700 text-sm">
                    {stay.city} Region
                  </div>
                </div>
              </div>
            </section>
            
            <hr className="border-stone-200" />

            {/* Contact Host */}
            {(stay.contact_phone || stay.contact_email) && (
              <section>
                <h2 className="text-2xl font-serif text-stone-900 mb-6">Contact & Inquiries</h2>
                <div className="flex flex-col sm:flex-row gap-4">
                  {stay.contact_phone && (
                    <a href={`tel:${stay.contact_phone.replace(/[^0-9+]/g, '')}`} className="flex items-center justify-center gap-2 bg-white border border-stone-300 px-6 py-4 rounded-xl font-bold text-stone-800 hover:border-green-600 hover:text-green-700 transition-colors shadow-sm flex-1">
                      📞 {stay.contact_phone}
                    </a>
                  )}
                  {stay.contact_email && (
                    <a href={`mailto:${stay.contact_email}`} className="flex items-center justify-center gap-2 bg-white border border-stone-300 px-6 py-4 rounded-xl font-bold text-stone-800 hover:border-green-600 hover:text-green-700 transition-colors shadow-sm flex-1">
                      ✉️ Email Host
                    </a>
                  )}
                </div>
              </section>
            )}

          </div>

          {/* Right Column: Sticky Booking Widget */}
          <div className="flex-1 lg:max-w-md relative">
            <div className="sticky top-[100px] bg-white border border-stone-200 rounded-3xl p-6 md:p-8 shadow-xl shadow-stone-200/50">
              <div className="flex justify-between items-end mb-6 border-b border-stone-100 pb-6">
                <div>
                  <span className="text-3xl font-bold text-green-950">₹{stay.price_per_night}</span>
                  <span className="text-stone-500 font-medium ml-1">/ night</span>
                </div>
                <div className="text-right">
                  <div className="font-bold text-sm text-stone-900">⭐ {stay.rating}</div>
                  <a href="#reviews" className="text-xs text-stone-500 underline hover:text-stone-800">
                    {stay.review_count} reviews
                  </a>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="border border-stone-300 rounded-xl overflow-hidden flex flex-col">
                  <div className="flex border-b border-stone-300">
                    <div className="flex-1 p-3 border-r border-stone-300">
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500">Check-in</label>
                      <input type="date" className="w-full text-sm font-bold text-stone-800 outline-none mt-1 bg-transparent cursor-pointer" />
                    </div>
                    <div className="flex-1 p-3">
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500">Check-out</label>
                      <input type="date" className="w-full text-sm font-bold text-stone-800 outline-none mt-1 bg-transparent cursor-pointer" />
                    </div>
                  </div>
                  <div className="p-3">
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500">Guests</label>
                    <select className="w-full text-sm font-bold text-stone-800 outline-none mt-1 bg-transparent cursor-pointer">
                      <option>1 Guest</option>
                      <option>2 Guests</option>
                      <option>3 Guests</option>
                      <option>4 Guests</option>
                    </select>
                  </div>
                </div>
              </div>

              <button className="w-full bg-green-700 hover:bg-green-800 text-white font-bold py-4 rounded-xl text-lg transition-colors shadow-md hover:shadow-lg transform active:scale-[0.98]">
                Book Now
              </button>
              <p className="text-center text-xs text-stone-500 mt-4">You won't be charged yet</p>
              
              <div className="mt-6 pt-6 border-t border-stone-100 flex justify-between items-center text-sm">
                <span className="font-bold text-stone-700 underline cursor-pointer">Report this listing</span>
                <span className="text-stone-400">ID: {stay.id.substring(0,8)}...</span>
              </div>
            </div>
          </div>

        </div>
      </main>

    </div>
  );
}
