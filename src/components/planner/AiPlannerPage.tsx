import { useState, useEffect } from 'react';
import { api } from '../../lib/api';
import { Reveal } from '../ui/Reveal';
import { supabase } from '../../lib/supabase';

export interface AiPlannerPageProps {
  onNavigate: (href: string) => void
}

type Step = 'destination' | 'preferences' | 'details' | 'generating' | 'itinerary'

export function AiPlannerPage({ onNavigate }: AiPlannerPageProps) {
  const [currentStep, setCurrentStep] = useState<Step>('destination')
  const [destMode, setDestMode] = useState<'manual' | 'map'>('manual')
  
  // Form State
  const [days, setDays] = useState<number>(3)
  const [budget, setBudget] = useState('Moderate')
  const [pace, setPace] = useState('Balanced')
  const [travelers, setTravelers] = useState<number>(2)
  const [interests, setInterests] = useState<string[]>(['Nature', 'Culture'])
  const [activeDay, setActiveDay] = useState(1)
  
  const [itinerary, setItinerary] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generateError, setGenerateError] = useState('');
  const [isSavingTrip, setIsSavingTrip] = useState(false);

  const toggleInterest = (label: string) => {
    setInterests(prev => prev.includes(label) ? prev.filter(i => i !== label) : [...prev, label])
  }

  // Top Nav
  const TopNav = () => (
    <header className="bg-white border-b border-stone-200 sticky top-0 z-50 px-4 md:px-8 py-4 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-4 md:gap-8">
        <div className="flex items-center gap-2 text-green-950 text-lg md:text-xl font-serif cursor-pointer" onClick={() => onNavigate('/home')}>
          <span className="text-xl md:text-2xl">🌿</span>
          <span className="hidden md:inline">YATREN</span>
        </div>
      </div>
      <div className="flex items-center gap-4 md:gap-6">
        <button onClick={() => onNavigate('/trips')} className="hidden md:block text-stone-500 hover:text-stone-800 font-medium text-sm">My Trips</button>
        <div className="w-8 h-8 md:w-10 md:h-10 bg-green-700 text-white rounded-full flex items-center justify-center font-bold shadow-sm cursor-pointer" onClick={() => onNavigate('/profile')}>B</div>
      </div>
    </header>
  )

  const handleGenerate = async () => {
    setCurrentStep('generating');
    setIsGenerating(true);
    setGenerateError('');
    try {
      const res = await api.post('/ais/plan', {
        days,
        travelers,
        budget,
        pace,
        interests
      });
      
      if (res.success && res.data) {
         setItinerary(res.data);
         setCurrentStep('itinerary');
      } else {
         throw new Error(res.error?.message || 'Failed to generate itinerary');
      }
    } catch (err: any) {
      console.error('Failed to generate trip:', err);
      setGenerateError('Unable to generate your itinerary. Please try again.');
      setCurrentStep('details');
    } finally {
      setIsGenerating(false);
    }
  }

  const handleSaveTrip = async () => {
    if (isSavingTrip || !itinerary) return;
    setIsSavingTrip(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        alert('Login required to save trips.');
        setIsSavingTrip(false);
        return;
      }
      
      // 1. Create Trip Record
      const { data: tripData, error: tripError } = await supabase.from('trips').insert({
        user_id: session.user.id,
        name: itinerary.title,
        start_date: new Date().toISOString(),
        end_date: new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString(),
        status: 'PLANNING'
      }).select().single();
      
      if (tripError) throw tripError;

      // 2. Extract Destinations and save references
      const destIds: Set<string> = new Set();
      itinerary.days.forEach((dayData: any) => {
         dayData.activities.forEach((act: any) => {
            if (act.destinationId) destIds.add(act.destinationId);
         });
      });

      const inserts = Array.from(destIds).map((dId, idx) => ({
         trip_id: tripData.id,
         destination_id: dId,
         order_index: idx
      }));

      if (inserts.length > 0) {
        const { error: destError } = await supabase.from('trip_destinations').insert(inserts);
        if (destError) throw destError;
      }
      
      alert('Trip saved successfully!');
      onNavigate('/trips');
    } catch (err: any) {
      console.error(err);
      alert('Unable to save your trip. Please try again.');
    } finally {
      setIsSavingTrip(false);
    }
  };

  const removeActivity = (dayIndex: number, activityIndex: number) => {
    const updatedItinerary = { ...itinerary };
    updatedItinerary.days[dayIndex].activities.splice(activityIndex, 1);
    setItinerary(updatedItinerary);
  }

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-800 pb-24 md:pb-0">
      <TopNav />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {currentStep !== 'itinerary' && (
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-5xl font-serif text-green-950 mb-3">Plan Your Jharkhand Trip</h1>
            <p className="text-stone-600 max-w-2xl mx-auto">Tell us what you want to experience. AI will build a personalized itinerary you can edit and book.</p>
          </div>
        )}

        {/* STEP 1: DESTINATION */}
        {currentStep === 'destination' && (
          <div className="max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6 md:p-8 space-y-8">
              <div>
                <h2 className="text-2xl font-serif text-green-950 mb-6">How many days?</h2>
                <div className="flex flex-wrap gap-3">
                  {[1, 2, 3, 5, 7].map(d => (
                    <button key={d} onClick={() => setDays(d)} className={`px-5 py-2.5 rounded-full border font-medium text-sm transition-colors ${days === d ? 'bg-green-700 border-green-700 text-white' : 'bg-white border-stone-300 text-stone-600 hover:border-green-600 hover:text-green-700'}`}>
                      {d} Day{d > 1 ? 's' : ''}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex justify-end pt-4">
                <button onClick={() => setCurrentStep('preferences')} className="px-8 py-3 bg-green-950 text-white font-bold rounded-xl hover:bg-green-900 transition-colors shadow-sm">
                  Continue →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: PREFERENCES */}
        {currentStep === 'preferences' && (
          <div className="max-w-3xl mx-auto animate-in fade-in slide-in-from-right-8 duration-500">
            <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6 md:p-8 space-y-10">
              
              <div>
                <h2 className="text-2xl font-serif text-green-950 mb-4">What's Your Budget?</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {['Budget', 'Moderate', 'Premium', 'Luxury'].map(b => (
                    <button key={b} onClick={() => setBudget(b)} className={`p-3 rounded-xl border text-center font-bold text-sm transition-colors ${budget === b ? 'bg-green-50 border-green-600 text-green-800' : 'bg-white border-stone-200 text-stone-600 hover:border-green-300'}`}>
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-serif text-green-950 mb-4">What do you love?</h2>
                <div className="flex flex-wrap gap-3">
                  {[
                    { label: 'Nature', icon: '🌿' },
                    { label: 'Waterfalls', icon: '💧' },
                    { label: 'Wildlife', icon: '🐘' },
                    { label: 'Adventure', icon: '🥾' },
                    { label: 'Culture', icon: '🏺' },
                    { label: 'Heritage', icon: '🏛️' },
                    { label: 'Food', icon: '🍲' },
                    { label: 'Photography', icon: '📸' }
                  ].map(interest => (
                    <button key={interest.label} onClick={() => toggleInterest(interest.label)} className={`px-4 py-2 rounded-full border text-sm font-bold flex items-center gap-2 transition-colors ${interests.includes(interest.label) ? 'bg-green-700 border-green-700 text-white shadow-sm' : 'bg-white border-stone-300 text-stone-600 hover:border-green-600'}`}>
                      <span>{interest.icon}</span> {interest.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-serif text-green-950 mb-4">What's Your Travel Pace?</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { title: 'Relaxed', desc: 'Fewer places, more time' },
                    { title: 'Balanced', desc: 'Mix of sights and rest' },
                    { title: 'Fast-Paced', desc: 'Max destinations' }
                  ].map(p => (
                    <button key={p.title} onClick={() => setPace(p.title)} className={`p-4 rounded-xl border text-left transition-colors ${pace === p.title ? 'bg-green-50 border-green-600 text-green-800' : 'bg-white border-stone-200 text-stone-600 hover:border-green-300'}`}>
                      <div className="font-bold mb-1">{p.title}</div>
                      <div className={`text-xs ${pace === p.title ? 'text-green-700' : 'text-stone-400'}`}>{p.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-between pt-4 border-t border-stone-200">
                <button onClick={() => setCurrentStep('destination')} className="px-6 py-3 text-stone-500 font-bold hover:text-stone-800">
                  ← Back
                </button>
                <button onClick={() => setCurrentStep('details')} className="px-8 py-3 bg-green-950 text-white font-bold rounded-xl hover:bg-green-900 transition-colors shadow-sm">
                  Continue →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: TRAVEL DETAILS */}
        {currentStep === 'details' && (
          <div className="max-w-3xl mx-auto animate-in fade-in slide-in-from-right-8 duration-500">
            <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6 md:p-8 space-y-10">
              
              {generateError && (
                 <div className="p-4 bg-red-50 text-red-700 font-bold rounded-xl border border-red-200">
                   {generateError}
                 </div>
              )}

              <div>
                <h2 className="text-2xl font-serif text-green-950 mb-4">Who is traveling?</h2>
                <div className="flex gap-4">
                  <div className="flex-1 bg-stone-50 p-4 rounded-xl border border-stone-200 flex justify-between items-center">
                    <span className="font-bold text-stone-700">Travelers</span>
                    <div className="flex items-center gap-3">
                      <button onClick={() => setTravelers(Math.max(1, travelers - 1))} className="w-8 h-8 rounded-full bg-white border border-stone-300 text-stone-600 font-bold">−</button>
                      <span className="font-bold">{travelers}</span>
                      <button onClick={() => setTravelers(travelers + 1)} className="w-8 h-8 rounded-full bg-white border border-stone-300 text-stone-600 font-bold">+</button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Planning Summary */}
              <div className="bg-stone-900 text-white p-6 rounded-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 text-6xl opacity-10">🤖</div>
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><span>🤖</span> Ready to generate?</h3>
                <div className="text-sm text-stone-300 mb-6">
                  We'll build a <strong>{days} Day</strong> trip for <strong>{travelers} Travelers</strong>, focusing on <strong>{interests.join(', ')}</strong> with a <strong>{budget}</strong> budget.
                </div>
                <div className="flex justify-between items-center">
                  <button onClick={() => setCurrentStep('preferences')} className="text-stone-400 font-bold hover:text-white">
                    ← Edit
                  </button>
                  <button onClick={handleGenerate} disabled={isGenerating} className="px-8 py-3 bg-green-600 text-white font-bold rounded-xl hover:bg-green-500 transition-colors shadow-sm text-lg">
                    Generate My Trip ✨
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: GENERATING STATE */}
        {currentStep === 'generating' && (
          <Reveal animation="scale-up" duration={1200} className="max-w-2xl mx-auto text-center py-20">
            <div className="relative w-32 h-32 mx-auto mb-8">
              <div className="absolute inset-0 border-4 border-stone-200 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-green-600 rounded-full border-t-transparent animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center text-4xl">🤖</div>
            </div>
            <h1 className="text-3xl font-serif text-green-950 mb-4">Creating your personalized itinerary...</h1>
            <div className="h-6 overflow-hidden">
              <div className="animate-[slideUp_4s_ease-in-out] space-y-6 text-stone-500 font-medium">
                <div>Analyzing YATREN destinations...</div>
                <div>Checking optimal routes...</div>
                <div>Preparing itinerary...</div>
              </div>
            </div>
          </Reveal>
        )}

        {/* STEP 5: ITINERARY RESULT */}
        {currentStep === 'itinerary' && itinerary && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
            
            <div className="bg-white border-b border-stone-200 pb-6 mb-6 px-4 md:px-0">
              <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 mb-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 bg-stone-100 text-stone-600 px-3 py-1 rounded text-xs font-bold uppercase tracking-wider mb-3">
                    🤖 AI Generated Itinerary
                  </div>
                  <h1 className="text-3xl md:text-4xl font-serif text-green-950 mb-2">{itinerary.title}</h1>
                  <p className="text-stone-600 font-medium">{itinerary.subtitle}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={handleGenerate} className="px-4 py-2 bg-stone-100 text-stone-700 font-bold rounded-lg hover:bg-stone-200 transition-colors text-sm border border-stone-200">
                    Regenerate Plan
                  </button>
                  <button onClick={handleSaveTrip} disabled={isSavingTrip} className="px-4 py-2 bg-green-950 text-white font-bold rounded-lg hover:bg-green-900 transition-colors text-sm shadow-sm flex items-center gap-2 disabled:opacity-50">
                    {isSavingTrip ? 'Saving...' : '❤️ Save Trip'}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
              {/* Left Column: Itinerary Editor */}
              <div className="lg:w-[60%] space-y-6">
                
                {/* Day Tabs */}
                <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
                  {itinerary.days.map((dayData: any, idx: number) => (
                    <button key={idx} onClick={() => setActiveDay(dayData.day)} className={`px-6 py-3 font-bold rounded-xl whitespace-nowrap transition-colors ${activeDay === dayData.day ? 'bg-green-700 text-white shadow-sm' : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-50'}`}>
                      Day {dayData.day}
                    </button>
                  ))}
                </div>

                {/* Day Content */}
                <div className="space-y-6">
                   {itinerary.days.filter((d: any) => d.day === activeDay).map((activeDayData: any, dIdx: number) => (
                      <div key={dIdx} className="relative border-l-2 border-stone-200 ml-4 space-y-8 pb-4">
                        <div className="mb-6 -ml-4 pl-4">
                           <h2 className="text-2xl font-serif font-bold text-green-950">{activeDayData.title}</h2>
                           <p className="text-stone-600 mt-1">{activeDayData.description}</p>
                        </div>
                        
                        {activeDayData.activities.map((act: any, aIdx: number) => (
                          <div key={aIdx} className="relative pl-8 group">
                            <div className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-green-500 border-2 border-white flex items-center justify-center text-[10px] text-white">✓</div>
                            <div className="flex flex-col md:flex-row gap-4 bg-white p-4 rounded-xl border border-stone-200 shadow-sm transition-colors hover:border-green-300">
                              <div className="w-16 shrink-0 text-center">
                                <div className="font-bold text-stone-900">{act.time}</div>
                              </div>
                              <div className="flex-1 flex gap-4">
                                {act.image && (
                                  <img src={act.image} className="w-20 h-20 rounded-lg object-cover hidden sm:block" alt={act.title} />
                                )}
                                <div className="flex-1">
                                  <div className="flex justify-between items-start mb-1">
                                    <h4 className="font-bold text-stone-900 flex items-center gap-2">
                                      {act.title}
                                    </h4>
                                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                      <button onClick={() => removeActivity(dIdx, aIdx)} className="text-xs bg-red-50 text-red-600 px-2 py-1 rounded font-bold hover:bg-red-100">Remove</button>
                                    </div>
                                  </div>
                                  <p className="text-xs text-stone-500 mb-2">{act.desc}</p>
                                  <div className="flex items-center gap-2 text-xs">
                                    <span className="font-bold text-stone-700 bg-stone-100 px-1.5 py-0.5 rounded">{act.type}</span>
                                    {act.district && <span className="text-stone-500">📍 {act.district}</span>}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                   ))}
                </div>
              </div>

              {/* Right Column: Map & Overview */}
              <div className="lg:w-[40%] flex flex-col gap-6">
                <div className="h-64 lg:h-96 bg-stone-200 rounded-2xl relative overflow-hidden border border-stone-200 shadow-sm sticky top-24">
                  {/* Basic map integration representation */}
                  {itinerary.days.map((d: any) => 
                     d.activities.map((a: any, i: number) => (
                       a.latitude && a.longitude ? (
                         <div key={`${d.day}-${i}`} className="absolute" style={{ 
                            top: `${Math.abs((a.latitude % 1) * 100)}%`, 
                            left: `${Math.abs((a.longitude % 1) * 100)}%` 
                          }}>
                           <div className="bg-green-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shadow-lg border-2 border-white">
                             {d.day}
                           </div>
                         </div>
                       ) : null
                     ))
                  )}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                     <p className="text-stone-500 font-bold bg-white/80 p-2 rounded">Dynamic GIS Map Ready</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

      </main>
    </div>
  )
}
