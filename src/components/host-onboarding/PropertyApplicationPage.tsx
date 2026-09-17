import { useState } from 'react'
import { CinematicLayout } from '../layout/CinematicLayout'

export interface PropertyApplicationPageProps {
  onNavigate: (href: string) => void
}

type AppStep = 'type' | 'details' | 'location' | 'amenities' | 'contact' | 'review' | 'submitted'

const PROPERTY_TYPES = [
  { id: 'hotel', label: 'Hotel', emoji: '🏨', desc: 'Traditional hotel or inn' },
  { id: 'homestay', label: 'Homestay', emoji: '🏡', desc: 'Home-based accommodation' },
  { id: 'resort', label: 'Resort', emoji: '🏖️', desc: 'Full-service resort' },
  { id: 'eco-lodge', label: 'Eco Lodge', emoji: '🌿', desc: 'Sustainable eco-friendly lodge' },
  { id: 'guest-house', label: 'Guest House', emoji: '🏠', desc: 'Small guest house or B&B' },
  { id: 'community-stay', label: 'Community Stay', emoji: '🏘️', desc: 'Community-managed accommodation' },
  { id: 'village-stay', label: 'Village Stay', emoji: '🛖', desc: 'Authentic village experience' },
  { id: 'campsite', label: 'Campsite', emoji: '⛺', desc: 'Camping or glamping site' },
]

const JHARKHAND_DISTRICTS = [
  'Bokaro', 'Chatra', 'Deoghar', 'Dhanbad', 'Dumka', 'East Singhbhum', 'Garhwa',
  'Giridih', 'Godda', 'Gumla', 'Hazaribagh', 'Jamtara', 'Khunti', 'Koderma',
  'Latehar', 'Lohardaga', 'Pakur', 'Palamu', 'Ramgarh', 'Ranchi', 'Sahebganj',
  'Saraikela-Kharsawan', 'Simdega', 'West Singhbhum',
]

const AMENITY_OPTIONS = [
  'WiFi', 'Parking', 'Hot Water', 'AC', 'Kitchen', 'Laundry', 'Room Service',
  'Restaurant', 'Swimming Pool', 'Garden', 'Bonfire', 'Nature View', 'TV',
  'Power Backup', 'First Aid', 'CCTV', 'Pet Friendly', 'Wheelchair Access',
]

export function PropertyApplicationPage({ onNavigate }: PropertyApplicationPageProps) {
  const [step, setStep] = useState<AppStep>('type')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Form data
  const [propertyType, setPropertyType] = useState('')
  const [propertyName, setPropertyName] = useState('')
  const [description, setDescription] = useState('')
  const [district, setDistrict] = useState('')
  const [city, setCity] = useState('')
  const [address, setAddress] = useState('')
  const [pricePerNight, setPricePerNight] = useState('')
  const [capacity, setCapacity] = useState('')
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([])
  const [contactPhone, setContactPhone] = useState('')
  const [contactEmail, setContactEmail] = useState('')
  const [checkInTime, setCheckInTime] = useState('14:00')
  const [checkOutTime, setCheckOutTime] = useState('11:00')
  const [houseRules, setHouseRules] = useState('')

  const steps: { id: AppStep; label: string }[] = [
    { id: 'type', label: '1 Property Type' },
    { id: 'details', label: '2 Details' },
    { id: 'location', label: '3 Location' },
    { id: 'amenities', label: '4 Amenities' },
    { id: 'contact', label: '5 Contact' },
    { id: 'review', label: '6 Review' },
  ]
  const currentStepIndex = steps.findIndex(s => s.id === step)
  const progressPercent = currentStepIndex >= 0 ? Math.round(((currentStepIndex + 1) / steps.length) * 100) : 0

  const handleNext = (nextStep: AppStep) => {
    setStep(nextStep)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities(prev =>
      prev.includes(amenity) ? prev.filter(a => a !== amenity) : [...prev, amenity]
    )
  }

  const submitApplication = async () => {
    setIsSubmitting(true)
    setError(null)
    try {
      const payload = {
        property_name: propertyName,
        property_type: propertyType,
        description,
        district,
        city,
        address,
        price_per_night: pricePerNight,
        capacity,
        amenities: selectedAmenities,
        contact_phone: contactPhone,
        contact_email: contactEmail,
        check_in_time: checkInTime,
        check_out_time: checkOutTime,
        house_rules: houseRules
      }
      
      const { supabase } = await import('../../lib/supabase');
      const { data: { session } } = await supabase.auth.getSession();
      const token = session?.access_token || '';
      
      const response = await fetch('/api/v1/applications/property', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      })

      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to submit application')
      }

      handleNext('submitted')
    } catch (err: any) {
      setError(err.message || 'An error occurred')
    } finally {
      setIsSubmitting(false)
    }
  }

  // Top Nav
  const TopNav = () => (
    <header className="bg-black/20 backdrop-blur-md border-b border-white/10 sticky top-0 z-50 px-4 md:px-8 py-4 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-2 text-white text-lg md:text-xl font-serif cursor-pointer" onClick={() => onNavigate('/home')}>
        <span className="text-xl md:text-2xl drop-shadow-md">🌿</span>
        <span className="hidden md:inline tracking-widest">YATREN</span>
      </div>

      {step !== 'submitted' && (
        <div className="flex-1 max-w-xl mx-8 hidden lg:block">
          <div className="flex justify-between text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-2">
            <span>List Your Property</span>
            <span className="text-green-400">{progressPercent}% Complete</span>
          </div>
          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden flex shadow-inner">
            <div className="h-full bg-green-500 transition-all duration-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]" style={{ width: `${progressPercent}%` }}></div>
          </div>
        </div>
      )}

      <div className="flex items-center gap-4">
        {step !== 'submitted' && (
          <button className="text-xs font-bold text-stone-300 hover:text-white transition-colors bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">Save Draft</button>
        )}
        <button className="text-sm font-bold text-stone-300 hover:text-white transition-colors bg-white/5 border border-white/10 px-4 py-1.5 rounded-lg" onClick={() => onNavigate('/home')}>Exit</button>
      </div>
    </header>
  )

  return (
    <CinematicLayout hideHeader={true} onNavigate={onNavigate}>
      <div className="min-h-screen flex flex-col font-sans text-white pb-24 lg:pb-0">
      <TopNav />

      {/* Mobile Progress Bar */}
      {step !== 'submitted' && (
        <div className="lg:hidden w-full h-1 bg-white/10 shadow-inner">
          <div className="h-full bg-green-500 transition-all duration-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]" style={{ width: `${progressPercent}%` }}></div>
        </div>
      )}

      <main className="flex-1 flex flex-col max-w-6xl mx-auto w-full relative z-10">

        {/* Layout Wrapper for Wizard Steps */}
        {step !== 'submitted' && (
          <div className="flex-1 flex flex-col md:flex-row gap-8 lg:gap-16 p-4 sm:p-6 md:p-8 lg:py-12">

            {/* Left Sidebar (Desktop) */}
            <aside className="hidden md:block w-64 shrink-0">
              <nav className="sticky top-[100px] space-y-6 border-l-2 border-white/10 pl-4">
                {steps.map((s, i) => {
                  const isPast = i < currentStepIndex
                  const isCurrent = i === currentStepIndex
                  return (
                    <div key={s.id} className="relative">
                      {isPast && <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-green-500 ring-4 ring-black shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>}
                      {isCurrent && <div className="absolute -left-[23px] top-0.5 w-3.5 h-3.5 rounded-full bg-black border-4 border-green-400 shadow-[0_0_10px_rgba(74,222,128,0.5)]"></div>}
                      {!isPast && !isCurrent && <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-white/20 ring-4 ring-black"></div>}
                      <div className={`font-bold text-sm transition-colors ${isCurrent ? 'text-white' : isPast ? 'text-stone-300' : 'text-stone-500'}`}>
                        {s.label}
                      </div>
                    </div>
                  )
                })}
              </nav>
            </aside>

            {/* Right Content Area */}
            <div className="flex-1 max-w-2xl">

              {/* ==================== STEP 1: TYPE ==================== */}
              {step === 'type' && (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div>
                    <h2 className="text-3xl font-serif text-white mb-2 font-bold">What type of property?</h2>
                    <p className="text-stone-300 font-medium">Select the category that best describes your property.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {PROPERTY_TYPES.map(pt => (
                      <button
                        key={pt.id}
                        onClick={() => setPropertyType(pt.id)}
                        className={`p-4 rounded-xl border-2 text-left transition-colors flex gap-4 items-start backdrop-blur-md ${propertyType === pt.id ? 'border-green-500 bg-green-500/20 shadow-[0_0_15px_rgba(16,185,129,0.3)]' : 'border-white/10 bg-black/40 hover:bg-white/5 hover:border-green-400/50 hover:shadow-sm'}`}
                      >
                        <span className="text-2xl mt-0.5 drop-shadow-md">{pt.emoji}</span>
                        <div>
                          <div className={`font-bold mb-1 ${propertyType === pt.id ? 'text-white' : 'text-stone-200'}`}>{pt.label}</div>
                          <div className={`text-xs font-medium ${propertyType === pt.id ? 'text-green-300' : 'text-stone-400'}`}>{pt.desc}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* ==================== STEP 2: DETAILS ==================== */}
              {step === 'details' && (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div>
                    <h2 className="text-3xl font-serif text-white mb-2 font-bold">Property Details</h2>
                    <p className="text-stone-300 font-medium">Provide the key details about your property.</p>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-xs font-bold text-stone-300 uppercase tracking-wider mb-2">Property Name *</label>
                      <input
                        type="text"
                        value={propertyName}
                        onChange={e => setPropertyName(e.target.value)}
                        className="w-full bg-black/40 backdrop-blur-md border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-white placeholder-stone-500 shadow-inner"
                        placeholder="e.g. Netarhat Nature Lodge"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-300 uppercase tracking-wider mb-2">Description *</label>
                      <textarea
                        rows={5}
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                        className="w-full bg-black/40 backdrop-blur-md border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-white placeholder-stone-500 shadow-inner"
                        placeholder="Describe your property — what makes it special, the surrounding area, and what guests can expect."
                      ></textarea>
                      <p className="text-[10px] text-stone-400 mt-1 text-right">{description.length} / 1000 characters</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-stone-300 uppercase tracking-wider mb-2">Price per Night (₹) *</label>
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-medium text-stone-400">₹</span>
                          <input
                            type="number"
                            value={pricePerNight}
                            onChange={e => setPricePerNight(e.target.value)}
                            className="w-full bg-black/40 backdrop-blur-md border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-white placeholder-stone-500 shadow-inner"
                            placeholder="2500"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-stone-300 uppercase tracking-wider mb-2">Max Guests *</label>
                        <input
                          type="number"
                          value={capacity}
                          onChange={e => setCapacity(e.target.value)}
                          className="w-full bg-black/40 backdrop-blur-md border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-white placeholder-stone-500 shadow-inner"
                          placeholder="6"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-stone-300 uppercase tracking-wider mb-2">Check-in Time</label>
                        <input
                          type="time"
                          value={checkInTime}
                          onChange={e => setCheckInTime(e.target.value)}
                          className="w-full bg-black/40 backdrop-blur-md border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-white placeholder-stone-500 shadow-inner [color-scheme:dark]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-stone-300 uppercase tracking-wider mb-2">Check-out Time</label>
                        <input
                          type="time"
                          value={checkOutTime}
                          onChange={e => setCheckOutTime(e.target.value)}
                          className="w-full bg-black/40 backdrop-blur-md border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-white placeholder-stone-500 shadow-inner [color-scheme:dark]"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ==================== STEP 3: LOCATION ==================== */}
              {step === 'location' && (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div>
                    <h2 className="text-3xl font-serif text-white mb-2 font-bold">Property Location</h2>
                    <p className="text-stone-300 font-medium">Help travelers find your property.</p>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-xs font-bold text-stone-300 uppercase tracking-wider mb-2">District *</label>
                      <select
                        value={district}
                        onChange={e => setDistrict(e.target.value)}
                        className="w-full bg-black/40 backdrop-blur-md border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all appearance-none text-white [&>option]:bg-stone-900 shadow-inner"
                      >
                        <option value="">Select District</option>
                        {JHARKHAND_DISTRICTS.map(d => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-300 uppercase tracking-wider mb-2">City / Town *</label>
                      <input
                        type="text"
                        value={city}
                        onChange={e => setCity(e.target.value)}
                        className="w-full bg-black/40 backdrop-blur-md border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-white placeholder-stone-500 shadow-inner"
                        placeholder="e.g. Netarhat, Betla, Ranchi"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-300 uppercase tracking-wider mb-2">Full Address *</label>
                      <textarea
                        rows={3}
                        value={address}
                        onChange={e => setAddress(e.target.value)}
                        className="w-full bg-black/40 backdrop-blur-md border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-white placeholder-stone-500 shadow-inner"
                        placeholder="Street address, landmark, and any directions for travelers"
                      ></textarea>
                    </div>

                    <div className="bg-blue-500/10 backdrop-blur-md border border-blue-500/20 rounded-xl p-4 flex gap-4 items-center shadow-sm">
                      <div className="w-10 h-10 bg-blue-500/20 text-blue-400 rounded-lg flex items-center justify-center text-xl shrink-0 border border-blue-500/30">📍</div>
                      <div className="flex-1">
                        <h4 className="font-bold text-blue-300 text-sm">GPS Coordinates (Optional)</h4>
                        <p className="text-[10px] text-blue-200/70 mt-0.5">Helps travelers navigate to your property on the map.</p>
                      </div>
                      <button className="text-xs font-bold text-blue-300 bg-blue-500/20 px-4 py-2 rounded-lg hover:bg-blue-500/30 border border-blue-500/30 transition-colors">Locate on Map</button>
                    </div>
                  </div>
                </div>
              )}

              {/* ==================== STEP 4: AMENITIES ==================== */}
              {step === 'amenities' && (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div>
                    <h2 className="text-3xl font-serif text-white mb-2 font-bold">Amenities & Rules</h2>
                    <p className="text-stone-300 font-medium">Select the amenities available at your property.</p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-300 uppercase tracking-wider mb-3">Available Amenities</label>
                    <div className="flex flex-wrap gap-2">
                      {AMENITY_OPTIONS.map(amenity => (
                        <button
                          key={amenity}
                          onClick={() => toggleAmenity(amenity)}
                          className={`px-4 py-2 rounded-xl border text-sm font-bold transition-all backdrop-blur-md ${
                            selectedAmenities.includes(amenity)
                              ? 'border-green-500 bg-green-500/20 text-white shadow-[0_0_10px_rgba(16,185,129,0.2)]'
                              : 'border-white/10 bg-black/40 text-stone-300 hover:bg-white/5 hover:border-green-400/50 hover:text-white'
                          }`}
                        >
                          {selectedAmenities.includes(amenity) ? '✓ ' : '+ '}{amenity}
                        </button>
                      ))}
                    </div>
                    <p className="text-xs text-stone-400 mt-3">{selectedAmenities.length} amenities selected</p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-300 uppercase tracking-wider mb-2">House Rules (Optional)</label>
                    <textarea
                      rows={4}
                      value={houseRules}
                      onChange={e => setHouseRules(e.target.value)}
                      className="w-full bg-black/40 backdrop-blur-md border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-white placeholder-stone-500 shadow-inner"
                      placeholder="e.g. No smoking inside, quiet hours after 10 PM, pets not allowed..."
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-300 uppercase tracking-wider mb-3">Property Photos</label>
                    <div className="border-2 border-dashed border-white/20 rounded-2xl p-8 text-center bg-black/20 backdrop-blur-md hover:bg-white/5 transition-colors cursor-pointer group">
                      <div className="text-4xl mb-3 text-stone-400 group-hover:scale-110 transition-transform">📸</div>
                      <h4 className="font-bold text-white mb-1">Upload Property Photos</h4>
                      <p className="text-xs text-stone-400 max-w-sm mx-auto mb-6">Upload clear, well-lit images of rooms, common areas, surroundings, and entrance. Minimum 3 photos recommended.</p>
                      <button className="text-xs font-bold text-white bg-white/10 border border-white/20 px-6 py-2.5 rounded-xl hover:bg-white/20 transition-colors">Select Files</button>
                    </div>
                  </div>
                </div>
              )}

              {/* ==================== STEP 5: CONTACT ==================== */}
              {step === 'contact' && (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div>
                    <h2 className="text-3xl font-serif text-white mb-2 font-bold">Contact Information</h2>
                    <p className="text-stone-300 font-medium">How can guests and the YATREN team reach you?</p>
                  </div>

                  <div className="bg-amber-500/10 backdrop-blur-md border border-amber-500/20 p-5 rounded-2xl flex gap-4 items-start shadow-sm">
                    <span className="text-amber-400 text-2xl shrink-0 mt-0.5 drop-shadow">🔒</span>
                    <div>
                      <h4 className="font-bold text-amber-300 text-sm mb-1">Privacy Note</h4>
                      <p className="text-xs text-amber-200/80 font-medium leading-relaxed">Contact details are shared with guests only after confirmed booking. They will not be displayed publicly.</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-xs font-bold text-stone-300 uppercase tracking-wider mb-2">Phone Number *</label>
                      <div className="flex">
                        <span className="bg-black/60 border border-white/20 border-r-0 rounded-l-xl px-4 py-3 text-stone-400 font-bold backdrop-blur-md flex items-center">+91</span>
                        <input
                          type="tel"
                          value={contactPhone}
                          onChange={e => setContactPhone(e.target.value)}
                          className="w-full bg-black/40 backdrop-blur-md border border-white/20 rounded-r-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-white placeholder-stone-500 shadow-inner"
                          placeholder="10-digit mobile number"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-300 uppercase tracking-wider mb-2">Email Address *</label>
                      <input
                        type="email"
                        value={contactEmail}
                        onChange={e => setContactEmail(e.target.value)}
                        className="w-full bg-black/40 backdrop-blur-md border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-white placeholder-stone-500 shadow-inner"
                        placeholder="property@example.com"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* ==================== STEP 6: REVIEW ==================== */}
              {step === 'review' && (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div>
                    <h2 className="text-3xl font-serif text-white mb-2 font-bold">Review & Submit</h2>
                    <p className="text-stone-300 font-medium">Your property listing will be reviewed by the YATREN team before becoming publicly visible.</p>
                  </div>

                  <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-3xl overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
                    <div className="h-56 bg-black/50 relative overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center text-stone-500 text-sm font-medium">No Photos Uploaded</div>
                      <div className="absolute top-4 left-4 z-10">
                        <span className="bg-black/60 backdrop-blur-md border border-white/20 text-xs font-bold text-white px-4 py-2 rounded-full shadow-lg">
                          {PROPERTY_TYPES.find(pt => pt.id === propertyType)?.emoji} {PROPERTY_TYPES.find(pt => pt.id === propertyType)?.label || 'Property'}
                        </span>
                      </div>
                      <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-black/80 to-transparent"></div>
                    </div>
                    <div className="p-8">
                      <div className="flex justify-between items-start mb-6">
                        <div>
                          <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1 block">Property Application</span>
                          <h3 className="text-2xl font-serif font-bold text-white">{propertyName || 'Untitled Property'}</h3>
                        </div>
                        <button onClick={() => handleNext('details')} className="text-xs font-bold text-green-400 hover:text-green-300 bg-green-500/10 hover:bg-green-500/20 px-3 py-1.5 rounded-lg transition-colors border border-green-500/20">Edit</button>
                      </div>

                      <div className="grid grid-cols-2 gap-y-6 gap-x-4 text-sm mb-8 border-t border-b border-white/10 py-6">
                        <div>
                          <span className="text-stone-400 block mb-1 text-xs">Location</span>
                          <span className="font-bold text-white">{city || '—'}, {district || '—'}</span>
                        </div>
                        <div>
                          <span className="text-stone-400 block mb-1 text-xs">Price</span>
                          <span className="font-bold text-white">₹{pricePerNight || '—'} / night</span>
                        </div>
                        <div>
                          <span className="text-stone-400 block mb-1 text-xs">Capacity</span>
                          <span className="font-bold text-white">{capacity || '—'} guests</span>
                        </div>
                        <div>
                          <span className="text-stone-400 block mb-1 text-xs">Amenities</span>
                          <span className="font-bold text-white">{selectedAmenities.length} selected</span>
                        </div>
                        <div>
                          <span className="text-stone-400 block mb-1 text-xs">Check-in / out</span>
                          <span className="font-bold text-white">{checkInTime} / {checkOutTime}</span>
                        </div>
                        <div>
                          <span className="text-stone-400 block mb-1 text-xs">Contact</span>
                          <span className="font-bold text-white">{contactPhone || '—'}</span>
                        </div>
                      </div>

                      <div className="text-xs text-stone-300 bg-white/5 p-5 rounded-2xl border border-white/10 flex items-start gap-4 leading-relaxed">
                        <span className="text-xl">⚖️</span>
                        <p>By submitting this application, you confirm that all information is truthful, factually accurate, that you have the legal right to list this property, and that it complies with local regulations and safety standards.</p>
                      </div>
                      {error && (
                        <div className="mt-6 text-sm font-bold text-red-300 bg-red-500/20 border border-red-500/30 p-4 rounded-xl flex gap-3">
                           <span className="text-xl">⚠️</span> {error}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== SUBMITTED ==================== */}
        {step === 'submitted' && (
          <div className="flex-1 flex items-center justify-center p-6 relative z-10 w-full h-full min-h-[80vh]">
            <div className="bg-black/40 backdrop-blur-xl p-10 md:p-14 rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] border border-white/10 max-w-lg w-full text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-64 h-64 bg-green-500 rounded-full mix-blend-overlay filter blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2"></div>
              
              <div className="w-24 h-24 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center text-5xl mb-8 mx-auto shadow-[0_0_20px_rgba(16,185,129,0.3)] border border-green-500/30">
                ✓
              </div>
              <h1 className="text-3xl font-serif text-white mb-4 font-bold relative z-10">Application Submitted</h1>
              <p className="text-stone-300 font-medium mb-8 leading-relaxed relative z-10">Thank you! Your property listing application has been securely submitted to the YATREN verification team.</p>

              <div className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 text-left shadow-sm relative z-10 backdrop-blur-sm">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs font-bold text-stone-400 uppercase tracking-widest">Property</span>
                  <span className="text-sm font-bold text-white">{propertyName || 'Your Property'}</span>
                </div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs font-bold text-stone-400 uppercase tracking-widest">Type</span>
                  <span className="text-sm font-bold text-white">{PROPERTY_TYPES.find(pt => pt.id === propertyType)?.label || '—'}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-stone-400 uppercase tracking-widest">Status</span>
                  <span className="text-[10px] font-bold text-amber-300 uppercase tracking-wider bg-amber-500/20 px-3 py-1.5 rounded-full border border-amber-500/30">Pending Review</span>
                </div>
              </div>

              <div className="w-full bg-blue-500/10 border border-blue-500/20 rounded-2xl p-6 mb-8 text-left relative z-10 backdrop-blur-sm">
                <h4 className="font-bold text-blue-300 text-sm mb-3">What happens next?</h4>
                <ol className="text-xs text-blue-200/80 space-y-2 list-decimal list-inside leading-relaxed">
                  <li>Our team will review your application within 2-3 business days.</li>
                  <li>You'll receive a notification once approved or if changes are needed.</li>
                  <li>Once approved, your property goes live on "Find a Stay" and you gain Host capabilities.</li>
                </ol>
              </div>

              <button onClick={() => onNavigate('/home')} className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-4 rounded-xl shadow-[0_4px_14px_rgba(22,163,74,0.4)] transition-all relative z-10 text-lg tracking-wide">
                Back to Home
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Bottom Sticky Action Bar */}
      {step !== 'submitted' && (
        <div className="sticky bottom-0 bg-black/60 backdrop-blur-xl border-t border-white/10 p-4 md:px-8 shadow-[0_-10px_30px_rgba(0,0,0,0.3)] z-40">
          <div className="max-w-6xl mx-auto flex justify-between items-center">
            <button
              onClick={() => {
                if (currentStepIndex > 0) handleNext(steps[currentStepIndex - 1].id)
                else onNavigate('/home')
              }}
              className="text-sm font-bold text-stone-300 px-6 py-3 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/10 rounded-xl transition-all"
            >
              Back
            </button>

            {step === 'review' ? (
              <button
                onClick={submitApplication}
                disabled={isSubmitting}
                className="bg-green-500 text-stone-950 font-bold px-8 py-3 rounded-xl shadow-[0_4px_14px_rgba(16,185,129,0.3)] hover:bg-green-400 transition-all disabled:opacity-70 flex items-center gap-2"
              >
                {isSubmitting ? 'Submitting...' : 'Submit for Review'}
              </button>
            ) : (
              <button
                onClick={() => handleNext(steps[currentStepIndex + 1].id)}
                className="bg-white text-stone-900 font-bold px-8 py-3 rounded-xl shadow-sm hover:bg-stone-200 transition-all"
              >
                Continue
              </button>
            )}
          </div>
        </div>
      )}
      </div>
    </CinematicLayout>
  )
}
