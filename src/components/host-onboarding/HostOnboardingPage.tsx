import { useState, useEffect } from 'react'
import { CinematicLayout } from '../layout/CinematicLayout'

export interface HostOnboardingPageProps {
  onNavigate: (href: string) => void
}

type OnboardingStep = 'entry' | 'account' | 'profile' | 'verification' | 'listing' | 'availability' | 'review' | 'submit'

export function HostOnboardingPage({ onNavigate }: HostOnboardingPageProps) {
  const [step, setStep] = useState<OnboardingStep>('entry')
  const [hostType, setHostType] = useState<string[]>([])
  
  // Example sub-states for the complex forms
  const [isVerifying, setIsVerifying] = useState(false)
  const [verificationDone, setVerificationDone] = useState(false)
  const [aiSuggesting, setAiSuggesting] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Experience form data
  const [experienceName, setExperienceName] = useState('')
  const [price, setPrice] = useState('850')
  const [capacity, setCapacity] = useState('4')

  // Handlers
  const handleNext = (nextStep: OnboardingStep) => {
    setStep(nextStep)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const toggleHostType = (type: string) => {
    setHostType(prev => prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type])
  }

  const submitApplication = async () => {
    setIsSubmitting(true)
    setError(null)
    try {
      const payload = {
        experience_name: experienceName || 'Untitled Experience',
        category: hostType[0] || 'experience',
        description: 'Host provided description',
        duration_minutes: 120,
        price,
        max_group_size: capacity
      }
      
      const { supabase } = await import('../../lib/supabase');
      const { data: { session } } = await supabase.auth.getSession();
      const token = session?.access_token || '';
      
      const response = await fetch('/api/v1/applications/experience', {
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

      handleNext('submit')
    } catch (err: any) {
      setError(err.message || 'An error occurred')
    } finally {
      setIsSubmitting(false)
    }
  }

  // Progress Helper
  const steps: { id: OnboardingStep; label: string }[] = [
    { id: 'account', label: '1 Account' },
    { id: 'profile', label: '2 Profile' },
    { id: 'verification', label: '3 Verification' },
    { id: 'listing', label: '4 Listing' },
    { id: 'availability', label: '5 Availability' },
    { id: 'review', label: '6 Review' },
  ]
  const currentStepIndex = steps.findIndex(s => s.id === step)
  const progressPercent = currentStepIndex >= 0 ? Math.round(((currentStepIndex + 1) / steps.length) * 100) : 0

  // Top Nav (Simplified for wizard)
  const TopNav = () => (
    <header className="bg-stone-950/30 backdrop-blur-md border-b border-white/10 sticky top-0 z-50 px-4 md:px-8 py-4 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-2 text-white text-lg md:text-xl font-serif cursor-pointer" onClick={() => onNavigate('/home')}>
        <span className="text-xl md:text-2xl">🌿</span>
        <span className="hidden md:inline font-bold tracking-tight">YATREN</span>
      </div>
      
      {step !== 'entry' && step !== 'submit' && (
        <div className="flex-1 max-w-xl mx-8 hidden lg:block">
          <div className="flex justify-between text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-2">
            <span>Progress</span>
            <span className="text-green-400">{progressPercent}% Complete</span>
          </div>
          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden flex">
            <div className="h-full bg-green-500 transition-all duration-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]" style={{ width: `${progressPercent}%` }}></div>
          </div>
        </div>
      )}

      <div className="flex items-center gap-4">
        {step !== 'entry' && step !== 'submit' && (
          <button className="text-xs font-bold text-stone-300 hover:text-white transition-colors">Save Draft</button>
        )}
        <button className="text-sm font-bold text-stone-300 hover:text-white" onClick={() => onNavigate('/home')}>Exit</button>
      </div>
    </header>
  )

  return (
    <CinematicLayout hideHeader={true} onNavigate={onNavigate}>
      <div className="w-full flex flex-col font-sans text-white pb-24 lg:pb-0 min-h-screen">
      <TopNav />

      {/* Mobile Progress Bar */}
      {step !== 'entry' && step !== 'submit' && (
        <div className="lg:hidden w-full h-1 bg-white/10">
          <div className="h-full bg-green-500 transition-all duration-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]" style={{ width: `${progressPercent}%` }}></div>
        </div>
      )}

      <main className="flex-1 flex flex-col max-w-6xl mx-auto w-full">
        
        {/* ==================== STEP 0: ENTRY ==================== */}
        {step === 'entry' && (
          <div className="flex-1 flex flex-col lg:flex-row items-center justify-center p-6 gap-12 animate-in fade-in duration-500 my-auto">
            <div className="w-full lg:w-1/2 space-y-6">
              <h1 className="text-4xl md:text-5xl font-serif text-white leading-tight drop-shadow-md">Become a Host</h1>
              <p className="text-lg text-stone-300 font-medium">Share authentic local experiences, eco-stays, and handcrafted products directly with travelers.</p>
              
              <div className="space-y-4 py-4">
                <div className="flex items-start gap-4 bg-black/20 backdrop-blur-md p-4 rounded-xl border border-white/10">
                  <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-300 shrink-0 text-xl border border-green-500/30">🤝</div>
                  <div>
                    <h3 className="font-bold text-white">Direct Connection</h3>
                    <p className="text-sm text-stone-300">Connect directly with travelers looking for authentic experiences.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 bg-black/20 backdrop-blur-md p-4 rounded-xl border border-white/10">
                  <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-300 shrink-0 text-xl border border-amber-500/30">🌿</div>
                  <div>
                    <h3 className="font-bold text-white">Sustainable Tourism</h3>
                    <p className="text-sm text-stone-300">Join a verified network promoting responsible and eco-friendly travel.</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button onClick={() => handleNext('account')} className="flex-1 lg:flex-none bg-green-600 hover:bg-green-500 text-white font-bold py-4 px-8 rounded-xl transition-all shadow-[0_4px_14px_rgba(22,163,74,0.3)] text-center">
                  Get Started
                </button>
                <button className="flex-1 lg:flex-none bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold py-4 px-8 rounded-xl transition-colors text-center shadow-sm backdrop-blur-md">
                  Learn More
                </button>
              </div>
            </div>
            
            <div className="w-full lg:w-1/2 h-[400px] lg:h-[600px] rounded-3xl overflow-hidden relative shadow-lg">
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1200&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover" alt="Local Host" />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-white font-serif text-xl md:text-2xl font-bold leading-snug">"Hosting allows us to share our tribal art directly while preserving our culture."</p>
                <p className="text-stone-300 font-bold text-sm mt-2">— Artisan from Khunti</p>
              </div>
            </div>
          </div>
        )}

        {/* Layout Wrapper for Wizard Steps */}
        {step !== 'entry' && step !== 'submit' && (
          <div className="flex-1 flex flex-col md:flex-row gap-8 lg:gap-16 p-4 sm:p-6 md:p-8 lg:py-12 animate-in fade-in slide-in-from-right-4 duration-300">
            
            {/* Left Sidebar (Desktop) */}
            <aside className="hidden md:block w-64 shrink-0">
              <nav className="sticky top-[100px] space-y-6 border-l-2 border-white/20 pl-4">
                {steps.map((s, i) => {
                  const isPast = i < currentStepIndex
                  const isCurrent = i === currentStepIndex
                  return (
                    <div key={s.id} className="relative">
                      {isPast && <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-green-500 ring-4 ring-stone-900 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>}
                      {isCurrent && <div className="absolute -left-[23px] top-0.5 w-3.5 h-3.5 rounded-full bg-stone-950 border-4 border-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>}
                      {!isPast && !isCurrent && <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-white/20 ring-4 ring-stone-900"></div>}
                      
                      <div className={`font-bold text-sm transition-colors ${isCurrent ? 'text-green-400' : isPast ? 'text-stone-300' : 'text-stone-500'}`}>
                        {s.label}
                      </div>
                    </div>
                  )
                })}
              </nav>
            </aside>

            {/* Right Content Area */}
            <div className="flex-1 max-w-2xl">
              
              {/* ==================== STEP 1: ACCOUNT ==================== */}
              {step === 'account' && (
                <div className="space-y-8 animate-in fade-in duration-300 bg-black/20 backdrop-blur-md p-8 rounded-3xl border border-white/10 shadow-lg">
                  <div>
                    <h2 className="text-3xl font-serif text-white mb-2">What would you like to offer?</h2>
                    <p className="text-stone-300 font-medium">Select one or more categories for your host account.</p>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button onClick={() => toggleHostType('experience')} className={`p-4 rounded-xl border-2 text-left transition-colors flex gap-4 items-start ${hostType.includes('experience') ? 'border-green-500 bg-green-500/20' : 'border-white/10 bg-white/5 hover:border-green-400/50'}`}>
                      <span className="text-2xl mt-0.5">🧭</span>
                      <div>
                        <div className="font-bold text-white mb-1">Experiences</div>
                        <div className="text-xs text-stone-300 font-medium">Tours, workshops, local activities</div>
                      </div>
                    </button>
                    <button onClick={() => toggleHostType('ecostay')} className={`p-4 rounded-xl border-2 text-left transition-colors flex gap-4 items-start ${hostType.includes('ecostay') ? 'border-green-500 bg-green-500/20' : 'border-white/10 bg-white/5 hover:border-green-400/50'}`}>
                      <span className="text-2xl mt-0.5">🏡</span>
                      <div>
                        <div className="font-bold text-white mb-1">Eco Stay</div>
                        <div className="text-xs text-stone-300 font-medium">Homestays, lodges, camps</div>
                      </div>
                    </button>
                    <button onClick={() => toggleHostType('crafts')} className={`p-4 rounded-xl border-2 text-left transition-colors flex gap-4 items-start ${hostType.includes('crafts') ? 'border-green-500 bg-green-500/20' : 'border-white/10 bg-white/5 hover:border-green-400/50'}`}>
                      <span className="text-2xl mt-0.5">🧑‍🎨</span>
                      <div>
                        <div className="font-bold text-white mb-1">Crafts</div>
                        <div className="text-xs text-stone-300 font-medium">Handmade local products</div>
                      </div>
                    </button>
                    <button onClick={() => toggleHostType('community')} className={`p-4 rounded-xl border-2 text-left transition-colors flex gap-4 items-start ${hostType.includes('community') ? 'border-green-500 bg-green-500/20' : 'border-white/10 bg-white/5 hover:border-green-400/50'}`}>
                      <span className="text-2xl mt-0.5">🏘️</span>
                      <div>
                        <div className="font-bold text-white mb-1">Community Tourism</div>
                        <div className="text-xs text-stone-300 font-medium">Community-led programs</div>
                      </div>
                    </button>
                  </div>

                  <div className="h-px bg-white/10 my-8"></div>

                  <div>
                    <h2 className="text-2xl font-serif text-white mb-6">Create Account</h2>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">First Name</label>
                          <input type="text" className="w-full bg-white/5 border border-white/10 text-white rounded-lg p-3 font-medium focus:outline-none focus:border-green-500 placeholder-stone-500" placeholder="e.g. Ramesh" />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">Last Name</label>
                          <input type="text" className="w-full bg-white/5 border border-white/10 text-white rounded-lg p-3 font-medium focus:outline-none focus:border-green-500 placeholder-stone-500" placeholder="e.g. Kumar" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">Email Address</label>
                        <input type="email" className="w-full bg-white/5 border border-white/10 text-white rounded-lg p-3 font-medium focus:outline-none focus:border-green-500 placeholder-stone-500" placeholder="name@example.com" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">Phone Number</label>
                        <div className="flex">
                          <span className="bg-white/10 border border-white/10 border-r-0 rounded-l-lg p-3 text-stone-300 font-bold">+91</span>
                          <input type="tel" className="w-full bg-white/5 border border-white/10 text-white rounded-r-lg p-3 font-medium focus:outline-none focus:border-green-500 placeholder-stone-500" placeholder="10-digit mobile number" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ==================== STEP 2: PROFILE ==================== */}
              {step === 'profile' && (
                <div className="space-y-8 animate-in fade-in duration-300 bg-black/20 backdrop-blur-md p-8 rounded-3xl border border-white/10 shadow-lg">
                  <div>
                    <h2 className="text-3xl font-serif text-white mb-2">About You</h2>
                    <p className="text-stone-300 font-medium">Tell travelers about your background and local connection.</p>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">Host Role</label>
                      <select className="w-full bg-white/5 border border-white/10 text-white rounded-lg p-3 font-medium focus:outline-none focus:border-green-500 [&>option]:bg-stone-900">
                        <option>Select role</option>
                        <option>Local Guide</option>
                        <option>Artisan</option>
                        <option>Homestay Host</option>
                        <option>Community Representative</option>
                        <option>Business Owner</option>
                      </select>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label className="block text-xs font-bold text-stone-400 uppercase tracking-wider">Your Host Story</label>
                        <button 
                          onClick={() => setAiSuggesting(true)}
                          className="text-xs font-bold text-blue-300 bg-blue-500/20 px-2 py-1 rounded flex items-center gap-1 hover:bg-blue-500/30 transition-colors border border-blue-500/40"
                        >
                          🤖 AI Assist
                        </button>
                      </div>
                      
                      {aiSuggesting ? (
                        <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 mb-3 shadow-sm backdrop-blur-md">
                          <div className="text-[10px] font-bold text-blue-300 uppercase tracking-wider mb-2">AI Suggested Draft • Review required</div>
                          <p className="text-sm text-white font-medium mb-3">"I am a passionate local artisan from Khunti with over 15 years of experience in traditional Dokra casting. My family has preserved this heritage craft for generations. I love sharing our ancestral techniques and stories with travelers, providing an authentic hands-on experience in our village."</p>
                          <div className="flex gap-2">
                            <button onClick={() => setAiSuggesting(false)} className="text-xs font-bold bg-blue-600 text-white px-3 py-1.5 rounded shadow-sm hover:bg-blue-500">Use Draft</button>
                            <button onClick={() => setAiSuggesting(false)} className="text-xs font-bold text-blue-300 bg-blue-500/20 px-3 py-1.5 rounded hover:bg-blue-500/30">Discard</button>
                          </div>
                        </div>
                      ) : (
                        <textarea 
                          rows={5} 
                          className="w-full bg-white/5 border border-white/10 text-white rounded-lg p-3 font-medium focus:outline-none focus:border-green-500 placeholder-stone-500" 
                          placeholder="Describe your experience, skills, local knowledge, and connection to the region. Please remain factual and authentic."
                        ></textarea>
                      )}
                      <p className="text-[10px] text-stone-500 mt-1 text-right">0 / 500 characters</p>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">Languages Spoken</label>
                      <div className="flex flex-wrap gap-2">
                        {['Hindi', 'English', 'Santhali', 'Mundari', 'Ho', 'Kurukh', 'Bengali'].map(lang => (
                          <button key={lang} className="px-3 py-1.5 rounded-lg border border-white/10 text-sm font-bold text-stone-300 bg-white/5 hover:bg-white/10 transition-colors">
                            + {lang}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-xl p-6 flex items-start gap-4 shadow-sm backdrop-blur-md">
                      <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center border-2 border-dashed border-white/20 text-stone-400 shrink-0 cursor-pointer hover:bg-white/10 transition-colors">
                        📷
                      </div>
                      <div>
                        <h4 className="font-bold text-white mb-1">Profile Photo</h4>
                        <p className="text-xs text-stone-400 mb-3">Upload a clear photo of yourself. Travelers trust listings with authentic host photos.</p>
                        <button className="text-xs font-bold text-white bg-white/10 px-3 py-1.5 rounded-lg hover:bg-white/20 border border-white/10">Upload Image</button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ==================== STEP 3: VERIFICATION ==================== */}
              {step === 'verification' && (
                <div className="space-y-8 animate-in fade-in duration-300 bg-black/20 backdrop-blur-md p-8 rounded-3xl border border-white/10 shadow-lg">
                  <div>
                    <h2 className="text-3xl font-serif text-white mb-2">Verify Your Identity</h2>
                    <p className="text-stone-300 font-medium">To maintain trust and safety, we require verification for all hosts.</p>
                  </div>

                  <div className="bg-amber-500/10 border border-amber-500/30 p-4 rounded-xl flex gap-3 shadow-sm backdrop-blur-md">
                    <span className="text-amber-500 text-xl shrink-0">🔒</span>
                    <div>
                      <h4 className="font-bold text-amber-300 text-sm mb-1">Privacy Guarantee</h4>
                      <p className="text-xs text-amber-100/70 font-medium">Documents are strictly private, encrypted, and used exclusively for verification. They will never be displayed publicly.</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="border border-white/10 rounded-2xl p-6 bg-white/5 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4 backdrop-blur-md">
                      <div>
                        <h3 className="font-bold text-white mb-1">Government ID</h3>
                        <p className="text-xs text-stone-400">Aadhaar, PAN, or Passport for identity verification.</p>
                      </div>
                      <button className="text-xs font-bold text-white bg-white/10 border border-white/10 px-4 py-2 rounded-lg hover:bg-white/20 transition-colors shrink-0">Upload Document</button>
                    </div>

                    <div className="border border-white/10 rounded-2xl p-6 bg-white/5 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4 backdrop-blur-md">
                      <div>
                        <h3 className="font-bold text-white mb-1 flex items-center gap-2">Phone Number <span className="bg-white/10 text-stone-300 text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded border border-white/10">Pending</span></h3>
                        <p className="text-xs text-stone-400">+91 98765 43210</p>
                      </div>
                      {isVerifying ? (
                        <div className="flex items-center gap-2">
                          <input type="text" placeholder="123456" className="w-24 bg-white/5 border border-white/20 rounded px-2 py-1.5 text-sm text-center font-mono text-white focus:outline-none focus:border-green-500 placeholder-stone-500" />
                          <button onClick={() => { setIsVerifying(false); setVerificationDone(true); }} className="text-xs font-bold text-white bg-green-600 px-3 py-2 rounded-lg hover:bg-green-500">Verify</button>
                        </div>
                      ) : verificationDone ? (
                        <div className="text-sm font-bold text-green-400 flex items-center gap-1">✓ Verified</div>
                      ) : (
                        <button onClick={() => setIsVerifying(true)} className="text-xs font-bold text-white bg-white/10 border border-white/10 px-4 py-2 rounded-lg hover:bg-white/20 transition-colors shrink-0">Send OTP</button>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* ==================== STEP 4: LISTING ==================== */}
              {step === 'listing' && (
                <div className="space-y-8 animate-in fade-in duration-300 bg-black/20 backdrop-blur-md p-8 rounded-3xl border border-white/10 shadow-lg">
                  <div>
                    <h2 className="text-3xl font-serif text-white mb-2">Create Experience</h2>
                    <p className="text-stone-300 font-medium">Add the details of the local experience you will host.</p>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">Experience Title</label>
                      <input type="text" value={experienceName} onChange={(e) => setExperienceName(e.target.value)} className="w-full bg-white/5 border border-white/10 text-white rounded-lg p-3 font-medium focus:outline-none focus:border-green-500 placeholder-stone-500" placeholder="e.g. Dokra Craft Casting Workshop" />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">Public Location</label>
                      <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex gap-4 items-center shadow-sm backdrop-blur-md">
                        <div className="w-10 h-10 bg-blue-500/20 text-blue-300 rounded-lg flex items-center justify-center text-xl shrink-0 border border-blue-500/30">📍</div>
                        <div className="flex-1">
                          <h4 className="font-bold text-white text-sm">Select Meeting Point</h4>
                          <p className="text-[10px] text-stone-400 mt-0.5">Choose a public landmark or approximate area. Exact addresses are shared only after booking confirmation.</p>
                        </div>
                        <button className="text-xs font-bold text-white bg-white/10 px-3 py-1.5 rounded hover:bg-white/20 border border-white/10">Open Map</button>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-serif text-white mb-3 border-b border-white/10 pb-2">Cultural & Sustainability Responsibility</h3>
                      
                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">Cultural Guidelines for Travelers</label>
                          <textarea rows={3} className="w-full bg-white/5 border border-white/10 text-white rounded-lg p-3 text-sm focus:outline-none focus:border-green-500 placeholder-stone-500" placeholder="E.g., Photography restrictions, respectful dress expectations, local etiquette..."></textarea>
                        </div>

                        <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 shadow-sm backdrop-blur-md">
                          <label className="flex items-start gap-3 cursor-pointer">
                            <input type="checkbox" className="mt-1 rounded border-green-500/50 text-green-500 focus:ring-green-400 bg-black/20" />
                            <div>
                              <div className="font-bold text-green-300 text-sm">Direct Community Benefit</div>
                              <div className="text-xs text-green-100/70 mt-1">Check this if your experience directly employs locals, sources local materials, or profits a community cooperative.</div>
                            </div>
                          </label>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-serif text-white mb-3 border-b border-white/10 pb-2">Media</h3>
                      <div className="border-2 border-dashed border-white/20 rounded-2xl p-8 text-center bg-white/5 hover:bg-white/10 transition-colors cursor-pointer backdrop-blur-md">
                        <div className="text-4xl mb-3 text-stone-500">📸</div>
                        <h4 className="font-bold text-white">Upload Authentic Photos</h4>
                        <p className="text-xs text-stone-400 mt-1 max-w-sm mx-auto">Use clear, original images. Avoid misleading edits. You must have permission to use these images.</p>
                        <button className="mt-4 text-xs font-bold text-white bg-white/10 border border-white/10 px-4 py-2 rounded-lg shadow-sm hover:bg-white/20">Select Files</button>
                      </div>
                    </div>

                  </div>
                </div>
              )}

              {/* ==================== STEP 5: AVAILABILITY ==================== */}
              {step === 'availability' && (
                <div className="space-y-8 animate-in fade-in duration-300 bg-black/20 backdrop-blur-md p-8 rounded-3xl border border-white/10 shadow-lg">
                  <div>
                    <h2 className="text-3xl font-serif text-white mb-2">Availability & Pricing</h2>
                    <p className="text-stone-300 font-medium">Set when you can host and how much it costs.</p>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-white/5 border border-white/10 rounded-xl p-6 shadow-sm backdrop-blur-md">
                      <h3 className="font-bold text-white mb-4 border-b border-white/10 pb-2">Pricing (per person)</h3>
                      <div className="flex items-center gap-4">
                        <span className="text-2xl font-medium text-stone-500">₹</span>
                        <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="850" className="flex-1 bg-white/5 border border-white/10 rounded-lg p-3 text-lg font-bold text-white focus:outline-none focus:border-green-500 placeholder-stone-500" />
                      </div>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-xl p-6 shadow-sm backdrop-blur-md">
                      <h3 className="font-bold text-white mb-4 border-b border-white/10 pb-2">Group Size</h3>
                      <div className="flex gap-4">
                        <div className="flex-1">
                          <label className="block text-xs font-bold text-stone-400 mb-1">Minimum Guests</label>
                          <select className="w-full bg-white/5 border border-white/10 text-white rounded-lg p-2 font-medium focus:outline-none [&>option]:bg-stone-900">
                            <option>1</option>
                            <option>2</option>
                            <option>3</option>
                          </select>
                        </div>
                        <div className="flex-1">
                          <label className="block text-xs font-bold text-stone-400 mb-1">Maximum Guests</label>
                          <select value={capacity} onChange={(e) => setCapacity(e.target.value)} className="w-full bg-white/5 border border-white/10 text-white rounded-lg p-2 font-medium focus:outline-none [&>option]:bg-stone-900">
                            <option value="4">4</option>
                            <option value="6">6</option>
                            <option value="8">8</option>
                            <option value="10">10</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-xl p-6 shadow-sm backdrop-blur-md">
                      <h3 className="font-bold text-white mb-4 border-b border-white/10 pb-2">Schedule</h3>
                      <div className="space-y-3">
                        <label className="flex items-center justify-between p-3 border border-white/10 rounded-lg cursor-pointer hover:border-green-500/50 hover:bg-green-500/10 transition-colors bg-black/20">
                          <span className="font-medium text-sm text-stone-300">Every Day</span>
                          <input type="radio" name="schedule" className="text-green-500 focus:ring-green-400 bg-black/20 border-white/20" />
                        </label>
                        <label className="flex items-center justify-between p-3 border border-white/10 rounded-lg cursor-pointer hover:border-green-500/50 hover:bg-green-500/10 transition-colors bg-black/20">
                          <span className="font-medium text-sm text-stone-300">Weekends Only</span>
                          <input type="radio" name="schedule" className="text-green-500 focus:ring-green-400 bg-black/20 border-white/20" />
                        </label>
                        <label className="flex items-center justify-between p-3 border border-white/10 rounded-lg cursor-pointer hover:border-green-500/50 hover:bg-green-500/10 transition-colors bg-black/20">
                          <span className="font-medium text-sm text-stone-300">Custom Calendar</span>
                          <input type="radio" name="schedule" className="text-green-500 focus:ring-green-400 bg-black/20 border-white/20" />
                        </label>
                      </div>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-xl p-6 shadow-sm backdrop-blur-md">
                      <h3 className="font-bold text-white mb-4 border-b border-white/10 pb-2">Cancellation Policy</h3>
                      <select className="w-full bg-white/5 border border-white/10 text-white rounded-lg p-3 text-sm font-medium focus:outline-none [&>option]:bg-stone-900">
                        <option>Flexible (Full refund 24h prior)</option>
                        <option>Moderate (Full refund 5 days prior)</option>
                        <option>Strict (50% refund 7 days prior)</option>
                      </select>
                    </div>

                  </div>
                </div>
              )}

              {/* ==================== STEP 6: REVIEW ==================== */}
              {step === 'review' && (
                <div className="space-y-8 animate-in fade-in duration-300 bg-black/20 backdrop-blur-md p-8 rounded-3xl border border-white/10 shadow-lg">
                  <div>
                    <h2 className="text-3xl font-serif text-white mb-2">Review & Submit</h2>
                    <p className="text-stone-300 font-medium">Your listing will be reviewed by the platform team before becoming publicly visible.</p>
                  </div>

                  {/* Quality Check Alert */}
                  <div className="bg-blue-500/10 border border-blue-500/30 p-5 rounded-2xl shadow-sm backdrop-blur-md">
                    <div className="flex justify-between items-center mb-3">
                      <div className="text-xs font-bold text-blue-300 uppercase tracking-wider">Listing Quality Check</div>
                      <span className="font-bold text-blue-200">82% Complete</span>
                    </div>
                    <div className="text-xs text-blue-100/80 space-y-1">
                      <div className="opacity-60 flex items-center gap-1">✓ Core details provided</div>
                      <div className="opacity-60 flex items-center gap-1">✓ Pricing established</div>
                      <div className="font-bold flex items-center gap-1">⚠️ Recommendation: Add more diverse photos</div>
                    </div>
                  </div>

                  <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden shadow-sm backdrop-blur-md">
                    <div className="h-48 bg-stone-900 relative border-b border-white/10">
                      <div className="absolute inset-0 flex items-center justify-center text-stone-500">No Cover Image Uploaded</div>
                    </div>
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1 block">Experience Draft</span>
                          <h3 className="text-xl font-bold text-white">{experienceName || 'Dokra Craft Casting Workshop'}</h3>
                        </div>
                        <button onClick={() => handleNext('listing')} className="text-xs font-bold text-stone-400 hover:text-green-400 underline">Edit</button>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm mb-6 border-t border-b border-white/10 py-4">
                        <div>
                          <span className="text-stone-400 block mb-0.5 text-xs">Host</span>
                          <span className="font-bold text-white">Bipin Nayak</span>
                        </div>
                        <div>
                          <span className="text-stone-400 block mb-0.5 text-xs">Location</span>
                          <span className="font-bold text-white">Khunti</span>
                        </div>
                        <div>
                          <span className="text-stone-400 block mb-0.5 text-xs">Price</span>
                          <span className="font-bold text-white">₹{price} / person</span>
                        </div>
                        <div>
                          <span className="text-stone-400 block mb-0.5 text-xs">Capacity</span>
                          <span className="font-bold text-white">1 – {capacity} Guests</span>
                        </div>
                      </div>

                      <div className="text-xs text-stone-300 bg-white/5 p-4 rounded-lg border border-white/10 flex items-start gap-3">
                        <span className="text-lg">⚖️</span>
                        <p>By submitting this listing, you confirm that all information is truthful, factually accurate, respects local cultural sensitivities, and that you possess all necessary rights and permissions.</p>
                      </div>
                      {error && (
                        <div className="mt-4 text-xs font-bold text-red-300 bg-red-500/10 border border-red-500/30 p-3 rounded-lg">
                          Error: {error}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}


            </div>
          </div>
        )}

        {/* ==================== STEP 7: SUBMIT CONFIRMATION ==================== */}
        {step === 'submit' && (
          <div className="flex-1 flex flex-col items-center justify-center text-center max-w-lg mx-auto py-12 lg:py-24 animate-in zoom-in-95 duration-500">
            <div className="w-24 h-24 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center text-5xl mb-6 shadow-[0_0_20px_rgba(34,197,94,0.3)] border border-green-500/30">
              ✓
            </div>
            <h1 className="text-3xl font-serif text-white mb-3">Submitted for Review</h1>
            <p className="text-stone-300 font-medium mb-6">Thank you, Bipin! Your listing application has been securely submitted to the YATREN team.</p>
            
            <div className="w-full bg-black/30 backdrop-blur-md border border-white/10 rounded-xl p-5 mb-8 text-left shadow-sm">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-stone-400 uppercase tracking-wider">Application ID</span>
                <span className="text-sm font-mono font-bold text-white">JHE-APP-9204</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-stone-400 uppercase tracking-wider">Status</span>
                <span className="text-xs font-bold text-blue-300 bg-blue-500/20 px-2 py-1 rounded border border-blue-500/30">Under Review</span>
              </div>
            </div>
            
            <p className="text-sm text-stone-400 mb-8">We will notify you via email and in-app notification once the review is complete or if changes are required.</p>
            
            <button onClick={() => onNavigate('/profile')} className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-4 rounded-xl shadow-[0_4px_14px_rgba(22,163,74,0.3)] transition-colors">
              Go to Host Dashboard
            </button>
          </div>
        )}
      </main>

      {/* Bottom Sticky Action Bar (Wizard Controls) */}
      {step !== 'entry' && step !== 'submit' && (
        <div className="sticky bottom-0 bg-stone-950/80 backdrop-blur-xl border-t border-white/10 p-4 md:px-8 z-40 shrink-0">
          <div className="max-w-6xl mx-auto flex justify-between items-center">
            <button 
              onClick={() => {
                if (currentStepIndex > 0) handleNext(steps[currentStepIndex - 1].id)
                else handleNext('entry')
              }}
              className="text-sm font-bold text-stone-300 px-4 py-2 hover:bg-white/10 hover:text-white rounded-lg transition-colors"
            >
              Back
            </button>
            
            {step === 'review' ? (
              <button 
                onClick={submitApplication}
                disabled={isSubmitting}
                className="bg-green-600 text-white font-bold px-8 py-3 rounded-xl shadow-[0_4px_14px_rgba(22,163,74,0.3)] hover:bg-green-500 transition-colors disabled:opacity-50"
              >
                {isSubmitting ? 'Submitting...' : 'Submit for Verification'}
              </button>
            ) : (
              <button 
                onClick={() => handleNext(steps[currentStepIndex + 1].id)}
                className="bg-white text-stone-900 font-bold px-8 py-3 rounded-xl shadow-[0_4px_14px_rgba(255,255,255,0.2)] hover:bg-stone-200 transition-colors"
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
