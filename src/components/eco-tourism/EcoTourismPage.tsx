import { useState } from 'react'
import { MapCanvas } from '../gis/MapCanvas'
import type { TourismCategory } from '../gis/gisConfig'

// ─── Data ─────────────────────────────────────────────────────────────────────

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'forest', label: 'Forests', emoji: '🌳' },
  { id: 'waterfall', label: 'Waterfalls', emoji: '🌊' },
  { id: 'wildlife', label: 'Wildlife', emoji: '🐘' },
  { id: 'stay', label: 'Eco Stays', emoji: '🏕️' },
  { id: 'trail', label: 'Nature Trails', emoji: '🥾' },
  { id: 'community', label: 'Community Tourism', emoji: '🏘️' },
  { id: 'sustainable', label: 'Sustainable Experiences', emoji: '♻️' },
]

const DESTINATIONS = [
  { id: 'betla', name: 'Betla National Park', location: 'Latehar', ecoScore: 94, rating: 4.8, tags: ['Wildlife', 'Forest', 'Nature'], emoji: '🐘' },
  { id: 'netarhat', name: 'Netarhat', location: 'Latehar', ecoScore: 91, rating: 4.7, tags: ['Forest', 'Hills', 'Sunset'], emoji: '🌄' },
  { id: 'hundru', name: 'Hundru Falls', location: 'Ranchi', ecoScore: 92, rating: 4.8, tags: ['Waterfall', 'Nature', 'Adventure'], emoji: '🌊' },
  { id: 'dassam', name: 'Dassam Falls', location: 'Ranchi', ecoScore: 89, rating: 4.7, tags: ['Waterfall', 'Nature'], emoji: '🌊' },
]

const EXPERIENCES = [
  { id: 'walk', title: 'Guided Forest Walk', desc: 'Local guide-led nature experience', price: 700, rating: 4.9, emoji: '🌳' },
  { id: 'craft', title: 'Artisan Workshop', desc: 'Learn traditional local crafts', price: 800, rating: 4.9, emoji: '🏺' },
  { id: 'village', title: 'Community Village Experience', desc: 'Meet local hosts and discover village life', price: 600, rating: 4.8, emoji: '🏘️' },
  { id: 'trail', title: 'Nature Trail', desc: 'Explore scenic landscapes with a local guide', price: 500, rating: 4.7, emoji: '🥾' },
]

// ─── Components ───────────────────────────────────────────────────────────────

export interface EcoTourismPageProps {
  onNavigate?: (href: string) => void
}

export function EcoTourismPage({ onNavigate }: EcoTourismPageProps) {
  const [activeCat, setActiveCat] = useState('all')

  return (
    <div className="min-h-screen bg-[#faf8f4]">
      
      {/* ── 1. Page Hero ── */}
      <section className="relative h-[600px] flex items-center justify-center text-center px-4 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/eco-hero.jpg)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1f14]/60 via-[#0a1f14]/40 to-[#1a3d2b]/80" />
        
        <div className="relative z-10 max-w-3xl mx-auto">
          <p className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-[#c4a35a] bg-[#1a3d2b]/60 backdrop-blur-md px-3 py-1.5 rounded-full mb-6">
            🌿 ECO TOURISM
          </p>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight mb-6 leading-tight">
            Explore Responsibly. Experience Deeply.
          </h1>
          <p className="text-base sm:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-medium">
            Discover nature-rich destinations while supporting conservation, local communities, and responsible tourism.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto bg-[#c4a35a] hover:bg-[#b8923f] text-[#1a3d2b] font-bold px-8 py-4 rounded-full transition-colors shadow-lg">
              Explore Eco Destinations →
            </button>
            <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white font-bold px-8 py-4 rounded-full transition-colors">
              Learn About Eco Scores
            </button>
          </div>
        </div>
      </section>

      {/* ── 2. Search & Filters ── */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="bg-white rounded-[32px] p-4 sm:p-6 shadow-[0_20px_40px_rgba(26,61,43,0.12)] border border-[#ebe4d6] flex flex-col lg:flex-row gap-4 items-center">
          <div className="flex-1 w-full relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg">🔍</span>
            <input 
              type="text"
              placeholder="Search eco destinations, forests, waterfalls..."
              className="w-full bg-[#faf8f4] border border-[#ebe4d6] rounded-2xl py-3 pl-12 pr-4 text-sm text-[#1a3d2b] focus:outline-none focus:border-[#245c3a]"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
            <button className="bg-[#faf8f4] border border-[#ebe4d6] text-[#5a4538] text-xs font-semibold px-4 py-3 rounded-xl flex items-center gap-2 hover:bg-[#ebe4d6] transition-colors">
              <span>📍</span> Location
            </button>
            <button className="bg-[#faf8f4] border border-[#ebe4d6] text-[#5a4538] text-xs font-semibold px-4 py-3 rounded-xl flex items-center gap-2 hover:bg-[#ebe4d6] transition-colors">
              <span>🌿</span> Eco Score
            </button>
            <button className="hidden sm:flex bg-[#faf8f4] border border-[#ebe4d6] text-[#5a4538] text-xs font-semibold px-4 py-3 rounded-xl items-center gap-2 hover:bg-[#ebe4d6] transition-colors">
              <span>🏕️</span> Eco Stay
            </button>
            <button className="bg-[#1a3d2b] text-white text-xs font-bold px-6 py-3 rounded-xl ml-auto lg:ml-2 hover:bg-[#245c3a] transition-colors">
              Apply Filters
            </button>
          </div>
        </div>
      </div>

      {/* ── 3. Category Navigation ── */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mt-12 mb-10">
        <div className="flex overflow-x-auto hide-scrollbar gap-3 pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCat(cat.id)}
              className={`flex-shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 border ${
                activeCat === cat.id 
                ? 'bg-[#1a3d2b] text-white border-[#1a3d2b] shadow-md' 
                : 'bg-white text-[#5a4538] border-[#ebe4d6] hover:border-[#245c3a]/30'
              }`}
            >
              {cat.emoji && <span>{cat.emoji}</span>}
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── 4. Featured Destinations ── */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {DESTINATIONS.map(dest => (
            <div key={dest.id} className="bg-white border border-[#ebe4d6] rounded-[24px] overflow-hidden group hover:shadow-[0_20px_40px_rgba(26,61,43,0.08)] hover:-translate-y-1 transition-all duration-300">
              <div className="h-48 bg-gradient-to-br from-[#245c3a] to-[#3d7a55] relative flex items-center justify-center text-5xl">
                {dest.emoji}
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm">
                  <span className="text-[#245c3a]">🌿</span>
                  <span className="text-xs font-extrabold text-[#1a3d2b]">{dest.ecoScore}</span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-[#1a3d2b] mb-1">{dest.name}</h3>
                <div className="flex justify-between items-center mb-4">
                  <p className="text-sm text-[#5a4538]/80">📍 {dest.location}</p>
                  <p className="text-sm font-bold text-[#c4a35a]">⭐ {dest.rating}</p>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {dest.tags.map(tag => (
                    <span key={tag} className="text-[11px] font-medium bg-[#faf8f4] text-[#5a4538] px-2.5 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
                <button className="w-full bg-[#faf8f4] hover:bg-[#1a3d2b] hover:text-white text-[#1a3d2b] text-xs font-bold py-3 rounded-xl transition-colors border border-[#ebe4d6] group-hover:border-[#1a3d2b]">
                  Explore Destination →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 5. Eco Score System ── */}
      <section className="bg-[#1a3d2b] py-24 text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-5xl font-extrabold mb-6 leading-tight">What Does the Eco Score Mean?</h2>
              <p className="text-lg text-white/80 mb-8 max-w-xl">
                A simple way to understand the sustainability profile of a destination, ensuring your visit supports the environment and local communities.
              </p>
              
              <div className="space-y-6">
                {[
                  { label: 'Environmental Practices', score: 92, emoji: '🌱' },
                  { label: 'Waste Management', score: 86, emoji: '♻️' },
                  { label: 'Community Participation', score: 95, emoji: '🏘️' },
                  { label: 'Conservation', score: 94, emoji: '🌳' },
                  { label: 'Sustainable Infrastructure', score: 88, emoji: '🏗️' }
                ].map(factor => (
                  <div key={factor.label}>
                    <div className="flex justify-between text-sm font-bold mb-2">
                      <span className="flex items-center gap-2"><span>{factor.emoji}</span> {factor.label}</span>
                      <span className="text-[#c4a35a]">{factor.score}</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-[#245c3a] to-[#c4a35a] rounded-full" style={{ width: `${factor.score}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-8 text-xs text-white/50 flex items-start gap-2">
                <span className="text-lg">ℹ️</span> Scores are based on platform-defined criteria and should not be presented as official government certifications unless verified.
              </p>
            </div>
            
            <div className="flex justify-center">
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full border-[16px] border-[#245c3a] flex flex-col items-center justify-center bg-white/5 backdrop-blur-xl shadow-[0_0_80px_rgba(36,92,58,0.4)]">
                <div className="absolute inset-[-16px] rounded-full border-[16px] border-[#c4a35a]" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%, 0 0)' /* Mocking a radial progress visually */ }} />
                <span className="text-6xl sm:text-8xl font-extrabold text-white">92</span>
                <span className="text-lg sm:text-xl font-bold tracking-widest text-[#c4a35a] uppercase mt-2">Excellent</span>
                <span className="absolute -top-6 -right-6 text-6xl">🌿</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. Sustainable Experiences ── */}
      <section className="py-24 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center sm:text-left mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a3d2b] mb-4">Go Beyond Sightseeing</h2>
          <p className="text-lg text-[#5a4538]/80 max-w-2xl">
            Choose experiences that connect you with nature and local communities.
          </p>
        </div>

        <div className="flex overflow-x-auto hide-scrollbar gap-6 pb-8 -mx-4 px-4 sm:mx-0 sm:px-0 snap-x">
          {EXPERIENCES.map(exp => (
            <div key={exp.id} className="flex-shrink-0 w-[280px] sm:w-[320px] bg-white border border-[#ebe4d6] rounded-3xl p-6 snap-center shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <span className="text-5xl mb-4 block">{exp.emoji}</span>
              <h3 className="text-lg font-bold text-[#1a3d2b] mb-2 leading-tight">{exp.title}</h3>
              <p className="text-sm text-[#5a4538]/80 mb-6 min-h-[40px]">{exp.desc}</p>
              <div className="flex justify-between items-end border-t border-[#ebe4d6] pt-4">
                <div>
                  <p className="text-[11px] font-bold text-[#5a4538]/60 uppercase mb-1">From</p>
                  <p className="text-lg font-extrabold text-[#1a3d2b]">₹{exp.price} <span className="text-xs text-[#5a4538]/60 font-medium">/ person</span></p>
                </div>
                <p className="text-sm font-bold text-[#c4a35a]">⭐ {exp.rating}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 7. Eco Stays ── */}
      <section className="bg-white py-24 border-y border-[#ebe4d6]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a3d2b] mb-4">Stay Close to Nature</h2>
              <p className="text-lg text-[#5a4538]/80 max-w-2xl">
                Discover accommodations designed in harmony with their environment.
              </p>
            </div>
            <button className="text-sm font-bold text-[#245c3a] hover:text-[#1a3d2b] transition-colors whitespace-nowrap">
              Explore All Eco Stays →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2].map((i) => (
              <div key={i} className="group rounded-[32px] overflow-hidden border border-[#ebe4d6] shadow-sm hover:shadow-2xl transition-all duration-500 bg-[#faf8f4]">
                <div 
                  className="h-64 sm:h-80 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: 'url(/eco-stay.jpg)' }}
                >
                  <div className="w-full h-full bg-gradient-to-t from-black/60 to-transparent p-6 flex flex-col justify-between">
                    <div className="flex gap-2 self-start">
                      <span className="bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full text-[11px] font-bold text-[#1a3d2b] flex items-center gap-1.5"><span className="text-[#245c3a]">♻️</span> Sustainable</span>
                      <span className="bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full text-[11px] font-bold text-[#1a3d2b] flex items-center gap-1.5"><span>🏘️</span> Local Host</span>
                    </div>
                  </div>
                </div>
                <div className="p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                  <div>
                    <h3 className="text-2xl font-bold text-[#1a3d2b] mb-2">Eco Homestay</h3>
                    <div className="flex items-center gap-4 text-sm text-[#5a4538]">
                      <span>📍 Netarhat</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#c4a35a]" />
                      <span className="font-bold text-[#245c3a]">🌿 Eco Score 90</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#c4a35a]" />
                      <span className="font-bold text-[#c4a35a]">⭐ 4.8</span>
                    </div>
                  </div>
                  <div className="flex flex-col sm:items-end gap-3 w-full sm:w-auto">
                    <p className="text-xl font-extrabold text-[#1a3d2b]">₹1,800 <span className="text-xs text-[#5a4538]/60 font-medium">/ night</span></p>
                    <button className="w-full sm:w-auto bg-[#1a3d2b] text-white text-xs font-bold px-6 py-3 rounded-xl hover:bg-[#245c3a] transition-colors">
                      View Stay →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 8. Travel Responsibly ── */}
      <section className="py-24 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a3d2b] mb-4">Travel Responsibly</h2>
          <p className="text-lg text-[#5a4538]/80 max-w-2xl mx-auto">
            Our guiding principles for preserving Jharkhand's natural and cultural beauty.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: 'Respect Nature', desc: 'Stay on marked paths and avoid damaging natural habitats.', emoji: '🌿' },
            { title: 'Respect Culture', desc: 'Learn local customs and ask before photographing people or ceremonies.', emoji: '🏺' },
            { title: 'Support Local', desc: 'Choose local guides, hosts, artisans, and community businesses.', emoji: '🛍️' },
            { title: 'Reduce Waste', desc: 'Carry reusable essentials and minimize single-use materials.', emoji: '♻️' }
          ].map(principle => (
            <div key={principle.title} className="text-center px-4">
              <div className="w-24 h-24 mx-auto bg-[#faf8f4] border border-[#ebe4d6] rounded-full flex items-center justify-center text-4xl mb-6 shadow-sm">
                {principle.emoji}
              </div>
              <h3 className="text-lg font-bold text-[#1a3d2b] mb-3">{principle.title}</h3>
              <p className="text-sm text-[#5a4538]/80 leading-relaxed">{principle.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── 9. Impact Stats ── */}
      <section className="bg-[#f4f7f5] py-20 border-y border-[#ebe4d6]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-x divide-[#ebe4d6]/50">
            <div>
              <p className="text-4xl sm:text-5xl font-extrabold text-[#245c3a] mb-2">120+</p>
              <p className="text-sm font-bold text-[#1a3d2b] uppercase tracking-wide">Eco Destinations</p>
            </div>
            <div>
              <p className="text-4xl sm:text-5xl font-extrabold text-[#c4a35a] mb-2">85+</p>
              <p className="text-sm font-bold text-[#1a3d2b] uppercase tracking-wide">Local Communities</p>
            </div>
            <div>
              <p className="text-4xl sm:text-5xl font-extrabold text-[#1a3d2b] mb-2">200+</p>
              <p className="text-sm font-bold text-[#1a3d2b] uppercase tracking-wide">Sustainable Experiences</p>
            </div>
            <div>
              <p className="text-4xl sm:text-5xl font-extrabold text-[#3d7a55] mb-2">50+</p>
              <p className="text-sm font-bold text-[#1a3d2b] uppercase tracking-wide">Eco Stays</p>
            </div>
          </div>
          <p className="text-center text-[10px] text-[#5a4538]/50 mt-12 uppercase tracking-wider font-semibold">
            Platform statistics are illustrative until connected to verified platform data.
          </p>
        </div>
      </section>

      {/* ── 10. GIS Integration ── */}
      <section className="py-24 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-[#ebe4d6] rounded-[40px] p-4 sm:p-8 shadow-xl">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-6 px-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1a3d2b] mb-2">Find Eco Destinations Near You</h2>
              <p className="text-sm text-[#5a4538]">Discover forests, waterfalls, eco stays, and trails on the interactive map.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="bg-[#faf8f4] text-[#1a3d2b] text-xs font-bold px-3 py-1.5 rounded-full border border-[#ebe4d6]">🌳 Forest</span>
              <span className="bg-[#faf8f4] text-[#1a3d2b] text-xs font-bold px-3 py-1.5 rounded-full border border-[#ebe4d6]">🌊 Waterfall</span>
              <span className="bg-[#faf8f4] text-[#1a3d2b] text-xs font-bold px-3 py-1.5 rounded-full border border-[#ebe4d6]">🏕️ Eco Stay</span>
              <span className="bg-[#faf8f4] text-[#1a3d2b] text-xs font-bold px-3 py-1.5 rounded-full border border-[#ebe4d6]">🥾 Trail</span>
            </div>
          </div>
          
          <div className="h-[400px] rounded-[32px] overflow-hidden border border-[#ebe4d6] relative">
            <MapCanvas
              activeCategories={['waterfall', 'wildlife', 'homestay', 'experience'] as TourismCategory[]}
              layer="eco-zones"
              selectMode={false}
              selectedLocation={null}
              flyTo={null}
              zoomCommand={null}
              onMapClick={() => {}}
              onPlaceSelect={() => {}}
            />
            <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_40px_rgba(0,0,0,0.1)] z-[400]" />
          </div>
          
          <div className="mt-8 flex justify-center">
            <button 
              onClick={() => onNavigate?.('/explore')}
              className="bg-[#1a3d2b] hover:bg-[#245c3a] text-white text-sm font-bold px-8 py-4 rounded-full transition-colors shadow-lg"
            >
              Open Eco Tourism Map →
            </button>
          </div>
        </div>
      </section>

      {/* ── 11. AI Eco Trip Planning ── */}
      <section className="pb-24 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#1a3d2b] to-[#245c3a] rounded-[40px] p-10 sm:p-16 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#c4a35a] opacity-20 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="text-5xl block mb-6">🤖</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-6">Make My Trip More Sustainable</h2>
            <p className="text-lg text-white/90 mb-10">
              Let AI adjust your itinerary to reduce unnecessary travel, prioritize eco-friendly stays, and include community-based experiences.
            </p>
            <button 
              onClick={() => onNavigate?.('/ai-planner')}
              className="bg-[#c4a35a] hover:bg-[#b8923f] text-[#1a3d2b] text-base font-extrabold px-10 py-4 rounded-full transition-colors shadow-lg"
            >
              Optimize My Trip →
            </button>
          </div>
        </div>
      </section>

    </div>
  )
}
