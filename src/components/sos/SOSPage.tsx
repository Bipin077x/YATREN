import { useState, useEffect } from 'react'

export interface SOSPageProps {
  onNavigate: (href: string) => void
}

type SOSState = 'inactive' | 'confirming' | 'active'

export function SOSPage({ onNavigate }: SOSPageProps) {
  const [sosState, setSosState] = useState<SOSState>('inactive')
  const [timer, setTimer] = useState(0)

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>
    if (sosState === 'active') {
      interval = setInterval(() => setTimer(t => t + 1), 1000)
    } else {
      setTimer(0)
    }
    return () => clearInterval(interval)
  }, [sosState])

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0')
    const s = (seconds % 60).toString().padStart(2, '0')
    return `${m}:${s}`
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
          <button onClick={() => onNavigate('/my-trips')} className="hover:text-green-700">My Trips</button>
        </nav>
      </div>
      <div className="flex items-center gap-4 md:gap-6">
        <button className="text-red-600 font-bold text-sm bg-red-50 px-3 py-1.5 rounded-lg border border-red-200">🚨 SOS</button>
        <button className="relative p-2 text-stone-600 hover:bg-stone-100 rounded-full hidden md:flex" onClick={() => onNavigate('/notifications')}>🔔</button>
        <div className="w-8 h-8 md:w-10 md:h-10 bg-green-700 text-white rounded-full flex items-center justify-center font-bold shadow-sm cursor-pointer" onClick={() => onNavigate('/profile')}>B</div>
      </div>
    </header>
  )

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900 pb-24 lg:pb-0 flex flex-col">
      <TopNav />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10 w-full flex-1 flex flex-col md:flex-row gap-6 lg:gap-10">
        
        {/* Left Column: SOS & Core Actions */}
        <div className="w-full md:w-1/2 lg:w-5/12 flex flex-col gap-6">
          
          {/* Header */}
          <div>
            <h1 className="text-3xl font-serif text-green-950 mb-1">Emergency Assistance</h1>
            <p className="text-stone-500 font-medium text-sm">Get help quickly and access nearby emergency services.</p>
          </div>

          {/* Location Status */}
          <div className="bg-white border border-stone-200 p-4 rounded-2xl shadow-sm flex justify-between items-center">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-lg shrink-0">📍</span>
              <div>
                <div className="font-bold text-stone-900 text-sm">Location Available</div>
                <div className="text-xs text-stone-500">Ranchi, Jharkhand (Accuracy: High)</div>
              </div>
            </div>
            <span className="w-3 h-3 rounded-full bg-green-500 shadow-sm animate-pulse"></span>
          </div>

          {/* PRIMARY SOS BUTTON */}
          <div className={`p-8 md:p-10 rounded-3xl border-2 flex flex-col items-center justify-center text-center transition-all duration-300 relative overflow-hidden ${
            sosState === 'active' 
              ? 'bg-red-50 border-red-600 shadow-[0_0_40px_rgba(220,38,38,0.3)]' 
              : 'bg-white border-stone-200 shadow-md hover:border-red-300'
          }`}>
            
            {sosState === 'active' && (
              <div className="absolute inset-0 bg-red-600/5 animate-pulse"></div>
            )}

            {sosState === 'inactive' && (
              <>
                <button 
                  onClick={() => setSosState('confirming')}
                  className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-red-600 hover:bg-red-700 text-white text-5xl md:text-6xl flex items-center justify-center shadow-[0_8px_30px_rgb(220,38,38,0.5)] transition-transform hover:scale-105 active:scale-95 mb-6 focus:outline-none focus:ring-4 focus:ring-red-300"
                >
                  🚨
                </button>
                <h2 className="text-2xl font-bold text-red-700 mb-2">SOS</h2>
                <p className="text-sm text-stone-600 max-w-xs font-medium">Request immediate emergency assistance and share location.</p>
              </>
            )}

            {sosState === 'confirming' && (
              <div className="animate-in fade-in zoom-in-95 duration-200 flex flex-col items-center w-full">
                <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-600 text-2xl flex items-center justify-center mb-4">⚠️</div>
                <h2 className="text-2xl font-bold text-stone-900 mb-2">Confirm SOS?</h2>
                <p className="text-sm text-stone-600 max-w-xs mb-8">This may share your current location with configured emergency contacts and services.</p>
                
                <div className="flex flex-col w-full gap-3">
                  <button 
                    onClick={() => setSosState('active')}
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl shadow-lg text-lg transition-colors"
                  >
                    Confirm SOS
                  </button>
                  <button 
                    onClick={() => setSosState('inactive')}
                    className="w-full bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold py-3 rounded-xl transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {sosState === 'active' && (
              <div className="animate-in fade-in duration-300 flex flex-col items-center w-full relative z-10">
                <div className="w-20 h-20 rounded-full bg-red-600 text-white text-3xl flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(220,38,38,0.5)] animate-bounce">🚨</div>
                <h2 className="text-3xl font-black text-red-700 mb-1 tracking-wider uppercase">SOS Active</h2>
                <p className="text-sm font-bold text-red-900 mb-6">Emergency assistance initiated.</p>
                
                <div className="w-full bg-white rounded-xl border border-red-200 p-4 mb-8 text-left">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-stone-500 uppercase">Active For</span>
                    <span className="text-lg font-bold text-red-600 font-mono">{formatTime(timer)}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-bold text-stone-900">
                    <span className="w-2 h-2 rounded-full bg-green-500 shrink-0"></span>
                    Location sharing active
                  </div>
                </div>

                <button 
                  onClick={() => {
                    if(confirm("Are you sure you want to cancel the active SOS?")) setSosState('inactive')
                  }}
                  className="w-full bg-white border-2 border-stone-200 text-stone-700 font-bold py-3 rounded-xl hover:bg-stone-50 transition-colors"
                >
                  Cancel SOS
                </button>
              </div>
            )}
          </div>

          {/* Quick Call Services */}
          <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm">
            <div className="p-5 border-b border-stone-100">
              <h3 className="font-bold text-stone-900">Emergency Services</h3>
              <p className="text-xs text-stone-500">Official verified numbers.</p>
            </div>
            <div className="grid grid-cols-2 divide-x divide-y divide-stone-100">
              <button className="p-4 flex flex-col items-center justify-center gap-2 hover:bg-stone-50 transition-colors">
                <span className="text-3xl">👮</span>
                <span className="text-xs font-bold text-stone-900 uppercase tracking-wide">Police (112)</span>
              </button>
              <button className="p-4 flex flex-col items-center justify-center gap-2 hover:bg-stone-50 transition-colors">
                <span className="text-3xl">🚑</span>
                <span className="text-xs font-bold text-stone-900 uppercase tracking-wide">Ambulance (108)</span>
              </button>
              <button className="p-4 flex flex-col items-center justify-center gap-2 hover:bg-stone-50 transition-colors">
                <span className="text-3xl">🏥</span>
                <span className="text-xs font-bold text-stone-900 uppercase tracking-wide">Hospital</span>
              </button>
              <button className="p-4 flex flex-col items-center justify-center gap-2 hover:bg-stone-50 transition-colors">
                <span className="text-3xl">🚒</span>
                <span className="text-xs font-bold text-stone-900 uppercase tracking-wide">Fire (101)</span>
              </button>
            </div>
          </div>

        </div>

        {/* Right Column: Context, Maps & Contacts */}
        <div className="w-full md:w-1/2 lg:w-7/12 flex flex-col gap-6">
          
          {/* Active Safety Alerts */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 shadow-sm">
            <h3 className="font-bold text-amber-900 flex items-center gap-2 mb-3">
              <span>⚠️</span> Current Safety Alerts
            </h3>
            <div className="bg-white rounded-xl p-4 border border-amber-100 shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-bold text-amber-800 bg-amber-100 px-2 py-1 rounded uppercase tracking-wider">Heavy Rain</span>
                <span className="text-xs text-stone-400 font-medium">Updated 30m ago</span>
              </div>
              <h4 className="font-bold text-stone-900 mb-1">Ranchi & Surrounding Areas</h4>
              <p className="text-sm text-stone-600 mb-3">Heavy rainfall expected. Avoid low-lying areas and forest routes. Source: IMD.</p>
              <div className="text-xs font-bold text-stone-500 uppercase tracking-wider">Recommended: Move to safe location</div>
            </div>
          </div>

          {/* GIS Map Context */}
          <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm flex flex-col">
            <div className="p-4 border-b border-stone-100 flex justify-between items-center bg-stone-50">
              <div>
                <h3 className="font-bold text-stone-900">Nearby Help</h3>
                <p className="text-xs text-stone-500">Based on your current location.</p>
              </div>
              <div className="text-xs font-bold text-green-700 bg-green-50 px-2 py-1 rounded border border-green-200 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-green-500"></span> Live Data
              </div>
            </div>
            
            <div className="h-48 bg-stone-200 relative overflow-hidden shrink-0 border-b border-stone-200">
              {/* Simulated Map */}
              <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover opacity-60 mix-blend-multiply" alt="Map View" />
              <div className="absolute inset-0 bg-stone-900/10"></div>
              
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="w-6 h-6 bg-blue-600 rounded-full border-2 border-white shadow-lg flex items-center justify-center z-10 relative">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                </div>
                <div className="absolute -inset-4 bg-blue-500/20 rounded-full animate-ping"></div>
              </div>
              
              {/* Nearby Hospital Pin */}
              <div className="absolute top-[30%] left-[65%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="bg-white text-red-600 text-lg w-8 h-8 rounded-full flex items-center justify-center shadow-lg z-10 border border-stone-200">🏥</div>
              </div>
              
              <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur px-3 py-1.5 rounded-lg text-[10px] font-bold text-stone-700 shadow-sm border border-stone-200">
                Data Cached for Offline Use
              </div>
            </div>

            <div className="p-0 divide-y divide-stone-100">
              <div className="p-4 flex justify-between items-center hover:bg-stone-50 transition-colors">
                <div className="flex gap-4 items-center">
                  <div className="w-10 h-10 bg-stone-100 rounded-full flex items-center justify-center text-lg">🏥</div>
                  <div>
                    <h4 className="font-bold text-stone-900 text-sm">RIMS District Hospital</h4>
                    <div className="text-xs text-stone-500 flex items-center gap-2">
                      <span className="font-bold text-red-600">2.4 km</span>
                      <span>•</span>
                      <span>🚗 8 min</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="w-10 h-10 rounded-full bg-stone-100 text-stone-700 hover:bg-stone-200 flex items-center justify-center font-bold" title="Directions">🧭</button>
                  <button className="w-10 h-10 rounded-full bg-green-100 text-green-700 hover:bg-green-200 flex items-center justify-center font-bold" title="Call">📞</button>
                </div>
              </div>
              
              <div className="p-4 flex justify-between items-center hover:bg-stone-50 transition-colors">
                <div className="flex gap-4 items-center">
                  <div className="w-10 h-10 bg-stone-100 rounded-full flex items-center justify-center text-lg">👮</div>
                  <div>
                    <h4 className="font-bold text-stone-900 text-sm">City Police Station</h4>
                    <div className="text-xs text-stone-500 flex items-center gap-2">
                      <span className="font-bold text-stone-700">3.1 km</span>
                      <span>•</span>
                      <span>🚗 11 min</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="w-10 h-10 rounded-full bg-stone-100 text-stone-700 hover:bg-stone-200 flex items-center justify-center font-bold" title="Directions">🧭</button>
                  <button className="w-10 h-10 rounded-full bg-green-100 text-green-700 hover:bg-green-200 flex items-center justify-center font-bold" title="Call">📞</button>
                </div>
              </div>
            </div>
          </div>

          {/* Emergency Contacts & Trip Context */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-stone-900">Emergency Contact</h3>
                <span className="text-[10px] font-bold text-stone-500 uppercase tracking-wider flex items-center gap-1">🔒 Private</span>
              </div>
              
              <div className="bg-stone-50 border border-stone-100 rounded-xl p-4 mb-4">
                <h4 className="font-bold text-stone-900 text-sm">Rahul Nayak</h4>
                <p className="text-xs text-stone-500 mb-3">Brother</p>
                <div className="flex gap-2">
                  <button className="flex-1 bg-white border border-stone-200 text-stone-700 text-xs font-bold py-2 rounded-lg hover:bg-stone-50 shadow-sm text-center">📞 Call</button>
                  <button className="flex-1 bg-white border border-stone-200 text-stone-700 text-xs font-bold py-2 rounded-lg hover:bg-stone-50 shadow-sm text-center">📍 Share</button>
                </div>
              </div>
              <button className="w-full text-xs font-bold text-green-700 bg-green-50 py-2.5 rounded-lg hover:bg-green-100 transition-colors">+ Add Another</button>
            </div>

            <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm">
              <h3 className="font-bold text-stone-900 mb-1">Your Trip Context</h3>
              <p className="text-xs text-stone-500 mb-4">This information helps services locate you.</p>
              
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="text-lg">🧳</span>
                  <div>
                    <div className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">Active Trip</div>
                    <div className="font-bold text-stone-900 text-sm">Jharkhand Nature Escape (Day 1)</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-lg">🏡</span>
                  <div>
                    <div className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">Tonight's Stay</div>
                    <div className="font-bold text-stone-900 text-sm">Netarhat Eco Lodge</div>
                    <button className="text-[10px] font-bold text-green-700 hover:underline mt-1">Contact Host</button>
                  </div>
                </div>
              </div>
            </div>
            
          </div>
          
          <div className="text-center pt-2">
            <button className="text-xs font-bold text-stone-400 hover:text-stone-700 transition-colors">Contact Platform Support (Non-Emergency) →</button>
          </div>

        </div>
      </main>

    </div>
  )
}
