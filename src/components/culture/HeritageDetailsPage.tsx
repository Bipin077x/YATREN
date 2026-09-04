import { useState } from 'react'
import { MapCanvas } from '../gis/MapCanvas'
import type { TourismCategory } from '../gis/gisConfig'

// ─── DATA & SCHEMAS ─────────────────────────────────────────────────────────

type ContentType = 'site' | 'craft' | 'festival' | 'performance' | 'community'

interface ContentDetails {
  id: string
  type: ContentType
  typeName: string
  emoji: string
  title: string
  location: string
  rating: number
  reviewsCount: number
  period: string
  duration: string
  communityContext: string
  about: string
  timeline: { title: string; desc: string }[]
  significance: {
    heritage: string
    art: string
    tradition: string
    community: string
  }
}

const MALUTI_TEMPLES: ContentDetails = {
  id: 'maluti',
  type: 'site',
  typeName: 'Heritage Site',
  emoji: '🏛️',
  title: 'Maluti Temples',
  location: 'Dumka, Jharkhand',
  rating: 4.8,
  reviewsCount: 428,
  period: '17th–18th Century (Pala Dynasty influence)',
  duration: '2–3 Hours',
  communityContext: 'Terracotta temples depicting scenes from Ramayana & Mahabharata',
  about: 'Maluti is a small village near Shikaripara in Dumka district, home to a cluster of 72 surviving terracotta temples built under the Baj Basanta dynasty. Originally numbering 108, these temples are celebrated for their intricate terracotta panels detailing epics, historical scenes, and local mythology.',
  timeline: [
    { title: 'Early Period (17th Century)', desc: 'Construction begins under Raja Baj Basanta. The temples are built in local style rather than standard stone forms.' },
    { title: 'Development (18th Century)', desc: 'Various royal family branches build dedicated family shrines, expanding the temple clusters.' },
    { title: 'Preservation Focus (Present)', desc: 'Recognized as a site of national importance, undergoing restoration to secure the delicate terracotta facades.' }
  ],
  significance: {
    heritage: 'Unique concentration of 72 historic terracotta shrines in a single rural village.',
    art: 'Intricate terracotta clay plaques displaying highly detailed Pala-style relief sculptures.',
    tradition: 'Centuries-old active religious practices centered around Goddess Mowlakshi.',
    community: 'Managed and protected by local village community committees and regional guides.'
  }
}

export interface HeritageDetailsPageProps {
  onNavigate: (href: string) => void
}

export function HeritageDetailsPage({ onNavigate }: HeritageDetailsPageProps) {
  const [isSaved, setIsSaved] = useState(false)
  const [showShareModal, setShowShareModal] = useState(false)
  const [showTripModal, setShowTripModal] = useState(false)
  const [addedToTrip, setAddedToTrip] = useState(false)

  // Photo gallery state
  const [activePhoto, setActivePhoto] = useState(0)
  const [showLightbox, setShowLightbox] = useState(false)

  // AI assistant state
  const [aiQuery, setAiQuery] = useState('')
  const [aiResponse, setAiResponse] = useState<string | null>(null)

  // Events tabs
  const [eventsTab, setEventsTab] = useState<'upcoming' | 'past'>('upcoming')

  // Review filters
  const [reviewFilter, setReviewFilter] = useState('all')

  const photosList = [
    'https://images.unsplash.com/photo-1606788075765-d5108f97e20b?auto=format&fit=crop&q=80&w=1200', // Maluti temple terracotta
    'https://images.unsplash.com/photo-1620023610486-137a6b0c61c3?auto=format&fit=crop&q=80&w=800', // Temple structure
    'https://images.unsplash.com/photo-1596560548464-f01068e31f1a?auto=format&fit=crop&q=80&w=800', // Dumka green hills
  ]

  const handleAskAI = (e: React.FormEvent) => {
    e.preventDefault()
    if (!aiQuery.trim()) return

    const query = aiQuery.toLowerCase()
    if (query.includes('history') || query.includes('explain')) {
      setAiResponse('The Maluti temples were built between the 17th and 18th centuries by the kings of the Baj Basanta dynasty. Out of the original 108 temples, 72 still stand today, displaying brilliant terracotta craftsmanship detailing traditional stories.')
    } else if (query.includes('reach') || query.includes('how')) {
      setAiResponse('Maluti is situated in Dumka district near the West Bengal border. The nearest major town is Rampurhat (WB), which is roughly 16 km away, and Dumka town is 55 km away. Local buses and taxis connect the village.')
    } else if (query.includes('pack') || query.includes('visit')) {
      setAiResponse('We recommend wearing modest clothing suitable for religious heritage sites, carrying a sun hat, water bottle, and comfortable walking shoes. Hiring a certified local guide from the village is highly recommended!')
    } else {
      setAiResponse('Maluti is famous for terracotta panels detailing scenes from the Ramayana, Mahabharata, and rural lifestyle under the Pala and Bengal school influence.')
    }
    setAiQuery('')
  }

  return (
    <div className="min-h-screen bg-[#fcfaf6] text-[#1a3d2b] pb-24 font-sans">
      
      {/* ── Navbar Spacer ── */}
      <div className="h-16" />

      {/* ── Breadcrumbs ── */}
      <div className="max-w-[1200px] mx-auto px-4 py-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5a4538]">
        <button onClick={() => onNavigate('/home')} className="hover:text-[#1a3d2b] transition-colors">Home</button>
        <span>/</span>
        <button onClick={() => onNavigate('/culture-heritage')} className="hover:text-[#1a3d2b] transition-colors">Culture & Heritage</button>
        <span>/</span>
        <span>Heritage Sites</span>
        <span>/</span>
        <span className="text-[#1a3d2b]">{MALUTI_TEMPLES.title}</span>
      </div>

      {/* ── Immersive Hero Section ── */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mt-4">
        
        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 rounded-[32px] overflow-hidden shadow-md h-[300px] sm:h-[450px]">
          <div className="md:col-span-2 relative overflow-hidden group">
            <img 
              src={photosList[activePhoto]} 
              alt={MALUTI_TEMPLES.title} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
            
            {/* Title Overlay */}
            <div className="absolute bottom-6 left-6 text-white">
              <span className="text-[10px] font-bold uppercase tracking-widest bg-[#c4a35a]/90 text-[#1a3d2b] px-3 py-1 rounded-full inline-block mb-3">
                {MALUTI_TEMPLES.emoji} {MALUTI_TEMPLES.typeName}
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">{MALUTI_TEMPLES.title}</h1>
              <p className="text-sm font-semibold text-white/90 mt-1">📍 {MALUTI_TEMPLES.location}</p>
            </div>
            
            <button 
              onClick={() => setShowLightbox(true)}
              className="absolute bottom-6 right-6 bg-white/80 backdrop-blur-md hover:bg-white text-[#1a3d2b] px-4 py-2 rounded-full text-xs font-bold shadow-md transition-colors"
            >
              🖼️ View Gallery
            </button>
          </div>
          
          <div className="hidden md:flex flex-col gap-3 h-full">
            {photosList.slice(1).map((url, idx) => (
              <div key={idx} className="flex-1 relative overflow-hidden cursor-pointer group" onClick={() => setActivePhoto(idx + 1)}>
                <img src={url} alt="Details" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
            ))}
          </div>
        </div>

        {/* Action Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mt-6 border-b border-[#245c3a]/10 pb-6 font-bold text-xs uppercase tracking-wider">
          <div className="flex items-center gap-2">
            <span className="text-[#c4a35a] text-lg font-bold">★ {MALUTI_TEMPLES.rating}</span>
            <span className="text-[#5a4538] font-semibold">({MALUTI_TEMPLES.reviewsCount} Traveler Reviews)</span>
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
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
              className="flex-1 sm:flex-none bg-[#1a3d2b] hover:bg-[#245c3a] text-white px-6 py-3 rounded-full shadow-md transition-colors"
            >
              + Add to Trip
            </button>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
          
          {/* Left Column (7/12) */}
          <div className="lg:col-span-7 space-y-10">
            
            {/* Quick Facts */}
            <div className="bg-white rounded-3xl p-6 border border-[#245c3a]/10 shadow-sm grid grid-cols-2 gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#5a4538] block mb-1">Period</span>
                <span className="text-sm font-extrabold text-[#1a3d2b]">{MALUTI_TEMPLES.period}</span>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#5a4538] block mb-1">Recommended Visit</span>
                <span className="text-sm font-extrabold text-[#1a3d2b]">{MALUTI_TEMPLES.duration}</span>
              </div>
              <div className="col-span-2 border-t border-gray-100 pt-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#5a4538] block mb-1">Community Context</span>
                <span className="text-sm font-extrabold text-[#1a3d2b]">{MALUTI_TEMPLES.communityContext}</span>
              </div>
            </div>

            {/* About */}
            <div>
              <h2 className="text-2xl font-bold text-[#1a3d2b] mb-3">About the Heritage</h2>
              <p className="text-sm text-[#5a4538] font-medium leading-relaxed">
                {MALUTI_TEMPLES.about}
              </p>
            </div>

            {/* Timeline */}
            <div>
              <h2 className="text-2xl font-bold text-[#1a3d2b] mb-4">Historical Journey</h2>
              <div className="relative pl-6 border-l-2 border-[#245c3a]/20 space-y-6">
                {MALUTI_TEMPLES.timeline.map((item, idx) => (
                  <div key={idx} className="relative">
                    <div className="absolute -left-8.5 top-1 w-5 h-5 rounded-full bg-[#1a3d2b] border-4 border-white" />
                    <h4 className="text-xs font-bold text-[#c4a35a] uppercase tracking-widest mb-1">{item.title}</h4>
                    <p className="text-xs text-[#5a4538] font-medium leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Cultural Significance */}
            <div>
              <h2 className="text-2xl font-bold text-[#1a3d2b] mb-4">Why It Matters</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { title: 'Historic Architecture', desc: MALUTI_TEMPLES.significance.heritage, emoji: '🏛️' },
                  { title: 'Pala Terracotta Art', desc: MALUTI_TEMPLES.significance.art, emoji: '🎨' },
                  { title: 'Mowlakshi Tradition', desc: MALUTI_TEMPLES.significance.tradition, emoji: '🏺' },
                  { title: 'Community Connection', desc: MALUTI_TEMPLES.significance.community, emoji: '🏘️' }
                ].map((item, idx) => (
                  <div key={idx} className="bg-white rounded-2xl p-5 border border-[#ebe4d6] flex gap-4 shadow-sm">
                    <span className="text-3xl">{item.emoji}</span>
                    <div>
                      <h4 className="font-bold text-[#1a3d2b]">{item.title}</h4>
                      <p className="text-xs text-[#5a4538] mt-1 font-medium leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Expandable Cultural Context */}
            <div className="bg-white rounded-3xl p-6 border border-[#245c3a]/10">
              <h3 className="text-lg font-bold mb-4">Understanding the Terracotta Art</h3>
              <div className="space-y-4">
                {[
                  { label: 'Origins', content: 'The Baj Basanta dynasty kings constructed these temples to express devotion, building in clusters using local red clay instead of standard imported stone structures.' },
                  { label: 'Materials & Clay Preparation', content: 'Local clay was thoroughly refined, hand-pressed into wooden molds, carved with delicate tools, and slow-baked to achieve structural strength.' },
                  { label: 'Attributed Voices', content: '“Our ancestors guarded these shrines during severe storms; we take pride in explaining these panels to travelers who visit us.” — Local Guide & Curator' }
                ].map((sec, i) => (
                  <details key={i} className="group border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                    <summary className="font-bold text-xs uppercase tracking-wider text-[#1a3d2b] cursor-pointer flex justify-between items-center focus:outline-none py-1">
                      <span>{sec.label}</span>
                      <span className="text-lg group-open:rotate-180 transition-transform">↓</span>
                    </summary>
                    <p className="text-xs text-[#5a4538] mt-2 font-medium leading-relaxed pl-2 border-l border-gray-200">
                      {sec.content}
                    </p>
                  </details>
                ))}
              </div>
            </div>

            {/* GIS Location */}
            <div>
              <h2 className="text-2xl font-bold text-[#1a3d2b] mb-4">📍 Explore the Location</h2>
              <div className="h-72 rounded-3xl overflow-hidden relative border border-[#245c3a]/10">
                <MapCanvas onNavigate={onNavigate} />
              </div>
            </div>

            {/* Traveler Reviews */}
            <div>
              <h2 className="text-2xl font-bold text-[#1a3d2b] mb-4">Traveler Reviews</h2>
              <div className="bg-white rounded-3xl p-6 border border-[#ebe4d6] shadow-sm mb-6 text-center max-w-sm mx-auto sm:mx-0">
                <span className="text-5xl font-extrabold text-[#1a3d2b]">{MALUTI_TEMPLES.rating}</span>
                <span className="text-lg text-[#5a4538] font-bold">/5</span>
                <div className="text-[#c4a35a] text-sm mt-1">★★★★★</div>
                <span className="text-[10px] font-bold text-[#5a4538] uppercase tracking-wider block mt-2">428 Verified Visits</span>
              </div>
              <div className="space-y-4">
                {[
                  { author: 'Rahul Sharma', date: '15 Aug 2026', content: 'Interesting place with a strong cultural atmosphere. The terracotta details on the smaller temples are incredibly well preserved.' },
                  { author: 'Ananya Singh', date: '01 Aug 2026', content: 'Quiet rural setting. Hiring a local guide helped us spot minor panels depicting historic battle scenes that we would have missed otherwise!' }
                ].map((rev, idx) => (
                  <div key={idx} className="bg-white rounded-2xl p-5 border border-[#ebe4d6]">
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="font-bold text-[#1a3d2b]">{rev.author}</h4>
                      <span className="text-xs text-[#5a4538] font-bold">{rev.date}</span>
                    </div>
                    <p className="text-xs text-[#5a4538] font-medium leading-relaxed">{rev.content}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column (5/12) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* 14. Things to Experience */}
            <div className="bg-white rounded-[32px] p-6 shadow-sm border border-[#ebe4d6] space-y-4">
              <h3 className="text-xl font-bold text-[#1a3d2b]">Experience the Heritage</h3>
              <p className="text-xs text-[#5a4538] leading-relaxed font-semibold">Book experiences hosted by local village guides and artisans near Maluti.</p>
              
              <div className="space-y-4">
                {[
                  { title: 'Guided Heritage Walk', price: 500, category: 'Heritage', rating: 4.9 },
                  { title: 'Traditional Craft Workshop', price: 800, category: 'Craft', rating: 4.8 },
                  { title: 'Local Food Experience', price: 600, category: 'Food', rating: 4.9 }
                ].map((exp, idx) => (
                  <div key={idx} className="bg-[#faf8f4] rounded-2xl p-4 border border-[#245c3a]/5 flex justify-between items-center">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#c4a35a]">{exp.category}</span>
                      <h4 className="text-sm font-bold text-[#1a3d2b] mt-0.5">{exp.title}</h4>
                      <span className="text-xs text-[#5a4538] font-semibold">★ {exp.rating}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-extrabold text-[#245c3a] block">₹{exp.price} / person</span>
                      <button onClick={() => onNavigate('/local-experiences')} className="bg-[#1a3d2b] hover:bg-[#245c3a] text-white text-[10px] font-bold px-3 py-1.5 rounded-lg mt-1.5 shadow transition-colors">
                        Explore
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Related Crafts */}
            <div className="bg-white rounded-[32px] p-6 shadow-sm border border-[#ebe4d6] space-y-4">
              <h3 className="text-xl font-bold text-[#1a3d2b]">Discover the Craft</h3>
              <p className="text-xs text-[#5a4538] leading-relaxed font-semibold">Support local artisans by browsing genuine crafts connected to this region.</p>
              
              <div className="grid grid-cols-2 gap-3">
                {[
                  { title: 'Sohrai Clay Painting', price: 1200, category: '🎨 Art' },
                  { title: 'Terracotta Wall Panel', price: 1800, category: '🏺 Craft' }
                ].map((prod, idx) => (
                  <div key={idx} className="bg-[#faf8f4] rounded-2xl p-3 border border-[#245c3a]/5 flex flex-col justify-between">
                    <div>
                      <span className="text-[9px] font-bold uppercase tracking-wider text-[#5a4538]">{prod.category}</span>
                      <h4 className="text-xs font-bold text-[#1a3d2b] mt-1 line-clamp-1">{prod.title}</h4>
                    </div>
                    <div className="mt-4 flex justify-between items-center">
                      <span className="text-xs font-extrabold text-[#245c3a]">₹{prod.price}</span>
                      <button onClick={() => onNavigate('/marketplace')} className="bg-[#1a3d2b] text-white text-[9px] font-bold px-2 py-1 rounded transition-colors">
                        View
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Heritage Trail Builder */}
            <div className="bg-white rounded-[32px] p-6 shadow-sm border border-[#ebe4d6] space-y-4">
              <h3 className="text-xl font-bold text-[#1a3d2b]">Build a Heritage Trail</h3>
              <div className="text-xs text-[#5a4538] space-y-3 font-semibold">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#1a3d2b]/10 text-[#1a3d2b] flex items-center justify-center text-[10px]">1</span>
                  <span>Maluti Terracotta Temples</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#1a3d2b]/10 text-[#1a3d2b] flex items-center justify-center text-[10px]">2</span>
                  <span>Dumka Artisan Weaving Community</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#1a3d2b]/10 text-[#1a3d2b] flex items-center justify-center text-[10px]">3</span>
                  <span>Local Craft Workshop</span>
                </div>
              </div>
              <button onClick={() => onNavigate('/ai-planner')} className="w-full bg-[#c4a35a] hover:bg-[#b8923f] text-[#1a3d2b] text-xs font-bold py-3 rounded-xl transition-colors shadow">
                Plan Heritage Trip →
              </button>
            </div>

            {/* AI Assistant */}
            <div className="bg-gradient-to-br from-[#1a3d2b] to-[#245c3a] rounded-[32px] p-6 text-white shadow-lg space-y-4">
              <h3 className="text-lg font-bold flex items-center gap-2">🤖 Ask Cultural Guide</h3>
              <p className="text-xs text-white/80 leading-relaxed font-medium">
                Ask about the terracotta styles, dynasties, or travel advice.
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
                  placeholder="Ask about history, guides, location..." 
                  value={aiQuery}
                  onChange={(e) => setAiQuery(e.target.value)}
                  className="flex-1 bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-xs text-white placeholder-white/50 focus:outline-none focus:ring-1 focus:ring-white" 
                />
                <button type="submit" className="bg-[#c4a35a] hover:bg-[#b8923f] text-[#1a3d2b] px-4 rounded-xl text-xs font-bold transition-colors">
                  Ask
                </button>
              </form>
              <div className="text-[10px] text-white/60 italic leading-relaxed pt-1">
                ⚠️ AI-generated explanations may contain errors. Verify important historical details.
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 bg-[#0a1f14]/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full border border-[#245c3a]/10 text-center">
            <h3 className="text-lg font-bold text-[#1a3d2b] mb-4">Share Heritage</h3>
            <div className="space-y-3 font-bold text-xs uppercase tracking-wider">
              <button onClick={() => setShowShareModal(false)} className="w-full bg-[#1a3d2b] hover:bg-[#245c3a] text-white py-2.5 rounded-xl transition-colors">
                Copy Link
              </button>
              <button onClick={() => setShowShareModal(false)} className="w-full bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-xl transition-colors">
                Share on WhatsApp
              </button>
              <button onClick={() => setShowShareModal(false)} className="w-full bg-gray-100 hover:bg-gray-200 text-[#1a3d2b] py-2.5 rounded-xl transition-colors">
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Trip Modal */}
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
                  {['Jharkhand Culture Trail', 'Jharkhand Nature Escape'].map((tripName, idx) => (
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

      {/* Lightbox */}
      {showLightbox && (
        <div className="fixed inset-0 bg-black z-50 flex flex-col justify-between p-4 sm:p-8">
          <div className="flex justify-between items-center text-white">
            <span className="text-sm font-semibold">Photo {activePhoto + 1} of {photosList.length}</span>
            <button onClick={() => setShowLightbox(false)} className="text-white hover:text-gray-300 text-3xl font-light">&times;</button>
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
