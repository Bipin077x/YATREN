import { useState } from 'react'
import { CinematicLayout } from '../layout/CinematicLayout'

export interface ArtisanApplicationPageProps {
  onNavigate: (href: string) => void
}

type AppStep = 'category' | 'details' | 'location' | 'products' | 'review' | 'submitted'

const CATEGORIES = [
  { id: 'Handicrafts', label: 'Handicrafts', emoji: '🏺', desc: 'Traditional crafts and artifacts' },
  { id: 'Handloom', label: 'Handloom', emoji: '🧵', desc: 'Textiles and weaving' },
  { id: 'Tribal Art', label: 'Tribal Art', emoji: '🎨', desc: 'Indigenous tribal paintings and art' },
  { id: 'Painting', label: 'Painting', emoji: '🖌️', desc: 'Paitkar, Sohrai, Khovar etc.' },
  { id: 'Bamboo', label: 'Bamboo Craft', emoji: '🎋', desc: 'Cane and bamboo works' },
  { id: 'Metalwork', label: 'Metalwork', emoji: '⚒️', desc: 'Dokra, brass, iron crafts' },
  { id: 'Terracotta', label: 'Terracotta', emoji: '🏺', desc: 'Clay and terracotta pottery' },
  { id: 'Woodwork', label: 'Woodwork', emoji: '🪵', desc: 'Wood carving and furniture' },
]

const JHARKHAND_DISTRICTS = [
  'Bokaro', 'Chatra', 'Deoghar', 'Dhanbad', 'Dumka', 'East Singhbhum', 'Garhwa',
  'Giridih', 'Godda', 'Gumla', 'Hazaribagh', 'Jamtara', 'Khunti', 'Koderma',
  'Latehar', 'Lohardaga', 'Pakur', 'Palamu', 'Ramgarh', 'Ranchi', 'Sahebganj',
  'Saraikela-Kharsawan', 'Simdega', 'West Singhbhum',
]

export function ArtisanApplicationPage({ onNavigate }: ArtisanApplicationPageProps) {
  const [step, setStep] = useState<AppStep>('category')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Form data
  const [category, setCategory] = useState('')
  const [businessName, setBusinessName] = useState('')
  const [description, setDescription] = useState('')
  const [district, setDistrict] = useState('')
  const [locationText, setLocationText] = useState('')
  const [yearsOfExp, setYearsOfExp] = useState('')
  const [productTypesInput, setProductTypesInput] = useState('')
  const [materialsUsedInput, setMaterialsUsedInput] = useState('')

  const steps: { id: AppStep; label: string }[] = [
    { id: 'category', label: '1 Category' },
    { id: 'details', label: '2 Details' },
    { id: 'location', label: '3 Location' },
    { id: 'products', label: '4 Products' },
    { id: 'review', label: '5 Review' },
  ]

  const validateStep = (currentStep: AppStep): boolean => {
    switch (currentStep) {
      case 'category':
        return category !== ''
      case 'details':
        return businessName.trim() !== '' && description.trim() !== ''
      case 'location':
        return district !== '' && locationText.trim() !== ''
      case 'products':
        return productTypesInput.trim() !== '' && materialsUsedInput.trim() !== ''
      case 'review':
        return true
      default:
        return true
    }
  }

  const currentIndex = steps.findIndex(s => s.id === step)

  const nextStep = () => {
    if (!validateStep(step)) {
      setError('Please fill in all required fields to continue.')
      return
    }
    setError(null)
    
    if (currentIndex < steps.length - 1) {
      setStep(steps[currentIndex + 1].id)
    }
  }

  const prevStep = () => {
    setError(null)
    if (currentIndex > 0) {
      setStep(steps[currentIndex - 1].id)
    }
  }

  const handleSubmit = async () => {
    if (!validateStep('review')) return
    
    setIsSubmitting(true)
    setError(null)

    try {
      const { supabase } = await import('../../lib/supabase');
      const { data: { session } } = await supabase.auth.getSession();
      const token = session?.access_token || '';
      
      const payload = {
        business_name: businessName,
        category,
        description,
        district,
        location_text: locationText,
        years_of_exp: yearsOfExp || '0',
        product_types: productTypesInput.split(',').map(s => s.trim()).filter(s => s),
        materials_used: materialsUsedInput.split(',').map(s => s.trim()).filter(s => s),
        images: []
      }

      const res = await fetch('/api/v1/applications/artisan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      })

      const data = await res.json()

      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to submit application')
      }

      setStep('submitted')
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <CinematicLayout hideHeader={true} onNavigate={onNavigate}>
      <div className="min-h-screen flex flex-col font-sans text-white">
      <header className="bg-black/20 backdrop-blur-md border-b border-white/10 py-4 px-6 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('/')}>
          <div className="w-8 h-8 rounded bg-green-500/20 text-green-400 border border-green-500/30 flex items-center justify-center font-bold text-xl font-serif">Y</div>
          <span className="font-serif font-bold text-xl text-white hidden sm:block tracking-widest">YATREN</span>
        </div>
        <button 
          onClick={() => onNavigate('/profile')}
          className="text-sm font-bold text-stone-300 hover:text-white transition-colors bg-white/5 border border-white/10 px-4 py-2 rounded-lg"
        >
          Exit Setup
        </button>
      </header>

      {step === 'submitted' ? (
        <main className="flex-1 flex items-center justify-center p-6 relative z-10">
          <div className="bg-black/40 backdrop-blur-xl p-8 md:p-12 rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] border border-white/10 max-w-lg w-full text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-green-500 rounded-full mix-blend-overlay filter blur-3xl opacity-20 translate-x-1/2 -translate-y-1/2"></div>
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center text-4xl mx-auto mb-6 border border-green-500/30 shadow-[0_0_15px_rgba(16,185,129,0.5)]">🎉</div>
            <h1 className="text-3xl font-serif font-bold text-white mb-4 relative z-10">Application Submitted!</h1>
            <p className="text-stone-300 mb-8 leading-relaxed relative z-10">
              Thank you for applying to sell your crafts on the YATREN Marketplace. Our verification team will review your application and get back to you within 48 hours.
            </p>
            <button 
              onClick={() => onNavigate('/profile')}
              className="bg-green-600 hover:bg-green-500 text-white font-bold py-3 px-8 rounded-xl shadow-[0_4px_14px_rgba(22,163,74,0.4)] transition-all w-full sm:w-auto relative z-10"
            >
              Return to Profile
            </button>
          </div>
        </main>
      ) : (
        <main className="flex-1 max-w-4xl w-full mx-auto p-4 sm:p-8 flex flex-col lg:flex-row gap-8 lg:gap-16 relative z-10">
          
          <aside className="lg:w-64 shrink-0 hidden lg:block relative">
            <div className="sticky top-24">
              <h2 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-6">Setup Progress</h2>
              <div className="space-y-6 relative">
                <div className="absolute left-2.5 top-2.5 bottom-2.5 w-0.5 bg-white/10 -z-10"></div>
                {steps.map((s, idx) => {
                  const isActive = step === s.id
                  const isPast = currentIndex > idx
                  return (
                    <div key={s.id} className="flex items-center gap-4">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold border-2 transition-colors z-10 ${
                        isActive ? 'border-green-400 bg-black text-green-400 shadow-[0_0_10px_rgba(74,222,128,0.5)]' :
                        isPast ? 'border-green-500 bg-green-500 text-white' : 'border-white/20 bg-black text-stone-500'
                      }`}>
                        {isPast ? '✓' : idx + 1}
                      </div>
                      <span className={`text-sm font-bold transition-colors ${isActive ? 'text-white' : isPast ? 'text-stone-300' : 'text-stone-500'}`}>
                        {s.label}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          </aside>

          <div className="flex-1 pb-24">
            
            {/* Mobile Progress Bar */}
            <div className="lg:hidden mb-8">
              <div className="flex justify-between text-xs font-bold text-stone-400 mb-2">
                <span>Step {currentIndex + 1} of {steps.length}</span>
                <span className="text-white">{steps[currentIndex]?.label.substring(2)}</span>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-green-500 transition-all duration-500 ease-out shadow-[0_0_10px_rgba(16,185,129,0.8)]" 
                  style={{ width: `${((currentIndex + 1) / steps.length) * 100}%` }}
                ></div>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8 rounded-r">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-red-700 font-medium">{error}</p>
                  </div>
                </div>
              </div>
            )}

            {step === 'category' && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h1 className="text-3xl sm:text-4xl font-serif text-green-950 font-bold mb-4">What do you craft?</h1>
                <p className="text-stone-500 mb-8 text-lg">Select the category that best describes your artisanal products.</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {CATEGORIES.map(c => (
                    <button
                      key={c.id}
                      onClick={() => setCategory(c.id)}
                      className={`flex items-start gap-4 p-5 rounded-2xl border-2 transition-all text-left ${category === c.id ? 'border-green-700 bg-green-50 shadow-sm' : 'border-stone-200 bg-white hover:border-green-300 hover:shadow-sm'}`}
                    >
                      <div className="text-3xl">{c.emoji}</div>
                      <div>
                        <div className={`font-bold ${category === c.id ? 'text-green-900' : 'text-stone-800'}`}>{c.label}</div>
                        <div className={`text-sm mt-1 ${category === c.id ? 'text-green-700' : 'text-stone-500'}`}>{c.desc}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 'details' && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h1 className="text-3xl sm:text-4xl font-serif text-white font-bold mb-4">Tell us about your craft</h1>
                <p className="text-stone-300 mb-8 text-lg">Help buyers understand the story behind your products.</p>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-stone-300 mb-2">Business / Studio Name <span className="text-red-500">*</span></label>
                    <input 
                      type="text" 
                      value={businessName}
                      onChange={e => setBusinessName(e.target.value)}
                      placeholder="e.g. Ramesh Dokra Arts"
                      className="w-full bg-black/40 backdrop-blur-md border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-white placeholder-stone-500 shadow-inner"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-stone-300 mb-2">Description <span className="text-red-500">*</span></label>
                    <p className="text-xs text-stone-400 mb-2">Describe your crafting process, heritage, and the type of items you make.</p>
                    <textarea 
                      value={description}
                      onChange={e => setDescription(e.target.value)}
                      rows={5}
                      placeholder="We have been creating traditional brass metal crafts for 3 generations..."
                      className="w-full bg-black/40 backdrop-blur-md border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all resize-y text-white placeholder-stone-500 shadow-inner"
                    ></textarea>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-stone-300 mb-2">Years of Experience</label>
                    <input 
                      type="number" 
                      value={yearsOfExp}
                      onChange={e => setYearsOfExp(e.target.value)}
                      placeholder="e.g. 15"
                      className="w-full bg-black/40 backdrop-blur-md border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-white placeholder-stone-500 shadow-inner"
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 'location' && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h1 className="text-3xl sm:text-4xl font-serif text-white font-bold mb-4">Where are you located?</h1>
                <p className="text-stone-300 mb-8 text-lg">This helps us promote local crafts to travelers visiting your region.</p>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-stone-300 mb-2">District <span className="text-red-500">*</span></label>
                    <select 
                      value={district}
                      onChange={e => setDistrict(e.target.value)}
                      className="w-full bg-black/40 backdrop-blur-md border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all appearance-none text-white [&>option]:bg-stone-900 shadow-inner"
                    >
                      <option value="">Select a district...</option>
                      {JHARKHAND_DISTRICTS.map(d => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-stone-300 mb-2">Village / Location / Workshop Address <span className="text-red-500">*</span></label>
                    <textarea 
                      value={locationText}
                      onChange={e => setLocationText(e.target.value)}
                      rows={3}
                      placeholder="e.g. Craft Village, Near Main Road..."
                      className="w-full bg-black/40 backdrop-blur-md border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all resize-y text-white placeholder-stone-500 shadow-inner"
                    ></textarea>
                  </div>
                </div>
              </div>
            )}

            {step === 'products' && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h1 className="text-3xl sm:text-4xl font-serif text-white font-bold mb-4">Product Details</h1>
                <p className="text-stone-300 mb-8 text-lg">What materials and types of products do you create?</p>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-stone-300 mb-2">Types of Products <span className="text-red-500">*</span></label>
                    <p className="text-xs text-stone-400 mb-2">Comma separated (e.g. Sculptures, Jewelry, Baskets)</p>
                    <input 
                      type="text" 
                      value={productTypesInput}
                      onChange={e => setProductTypesInput(e.target.value)}
                      placeholder="Sculptures, Home Decor, Jewelry"
                      className="w-full bg-black/40 backdrop-blur-md border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-white placeholder-stone-500 shadow-inner"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-stone-300 mb-2">Materials Used <span className="text-red-500">*</span></label>
                    <p className="text-xs text-stone-400 mb-2">Comma separated (e.g. Brass, Bamboo, Clay)</p>
                    <input 
                      type="text" 
                      value={materialsUsedInput}
                      onChange={e => setMaterialsUsedInput(e.target.value)}
                      placeholder="Brass, Bronze, Copper"
                      className="w-full bg-black/40 backdrop-blur-md border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-white placeholder-stone-500 shadow-inner"
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 'review' && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h1 className="text-3xl sm:text-4xl font-serif text-white font-bold mb-4">Review Application</h1>
                <p className="text-stone-300 mb-8 text-lg">Please check your details before submitting.</p>
                
                <div className="bg-black/20 backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden shadow-sm">
                  <div className="bg-white/5 px-6 py-4 border-b border-white/10 flex justify-between items-center">
                    <h3 className="font-bold text-white">Business Details</h3>
                    <button onClick={() => setStep('details')} className="text-sm font-bold text-green-400 hover:text-green-300 hover:underline transition-colors">Edit</button>
                  </div>
                  <div className="p-6 space-y-4">
                    <div><span className="text-sm text-stone-400 block mb-1">Business Name</span><div className="font-medium text-white">{businessName}</div></div>
                    <div><span className="text-sm text-stone-400 block mb-1">Category</span><div className="font-medium text-white">{CATEGORIES.find(c => c.id === category)?.label}</div></div>
                    <div><span className="text-sm text-stone-400 block mb-1">Description</span><div className="font-medium text-white line-clamp-3">{description}</div></div>
                  </div>

                  <div className="bg-white/5 px-6 py-4 border-y border-white/10 flex justify-between items-center">
                    <h3 className="font-bold text-white">Location</h3>
                    <button onClick={() => setStep('location')} className="text-sm font-bold text-green-400 hover:text-green-300 hover:underline transition-colors">Edit</button>
                  </div>
                  <div className="p-6 space-y-4">
                    <div><span className="text-sm text-stone-400 block mb-1">District</span><div className="font-medium text-white">{district}</div></div>
                    <div><span className="text-sm text-stone-400 block mb-1">Address</span><div className="font-medium text-white">{locationText}</div></div>
                  </div>

                  <div className="bg-white/5 px-6 py-4 border-y border-white/10 flex justify-between items-center">
                    <h3 className="font-bold text-white">Products & Materials</h3>
                    <button onClick={() => setStep('products')} className="text-sm font-bold text-green-400 hover:text-green-300 hover:underline transition-colors">Edit</button>
                  </div>
                  <div className="p-6 space-y-4">
                    <div><span className="text-sm text-stone-400 block mb-1">Product Types</span><div className="font-medium text-white">{productTypesInput}</div></div>
                    <div><span className="text-sm text-stone-400 block mb-1">Materials</span><div className="font-medium text-white">{materialsUsedInput}</div></div>
                  </div>
                </div>
              </div>
            )}

          </div>
        </main>
      )}

      {/* Footer Navigation */}
      {step !== 'submitted' && (
        <div className="fixed bottom-0 left-0 right-0 bg-black/60 backdrop-blur-xl border-t border-white/10 p-4 z-40">
          <div className="max-w-4xl mx-auto flex justify-between items-center lg:ml-[max(auto,calc(50%-28rem+18rem))]">
            {step !== 'category' ? (
              <button 
                onClick={prevStep}
                className="px-6 py-3 font-bold text-stone-300 hover:text-white hover:bg-white/5 rounded-xl transition-colors border border-transparent hover:border-white/10"
                disabled={isSubmitting}
              >
                Back
              </button>
            ) : (
              <div></div>
            )}
            
            {step !== 'review' ? (
              <button 
                onClick={nextStep}
                className="px-8 py-3 bg-white text-stone-900 hover:bg-stone-200 font-bold rounded-xl transition-colors shadow-sm"
              >
                Next Step
              </button>
            ) : (
              <button 
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="px-8 py-3 bg-green-500 hover:bg-green-400 text-stone-950 font-bold rounded-xl transition-all shadow-[0_4px_14px_rgba(16,185,129,0.3)] flex items-center gap-2"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Application'}
              </button>
            )}
          </div>
        </div>
      )}
      </div>
    </CinematicLayout>
  )
}
