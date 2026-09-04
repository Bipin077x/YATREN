import { useState } from 'react'
import { MapCanvas } from '../gis/MapCanvas'
import type { TourismCategory } from '../gis/gisConfig'

// ─── Data ─────────────────────────────────────────────────────────────────────

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'art', label: 'Art & Crafts', emoji: '🏺' },
  { id: 'festivals', label: 'Festivals', emoji: '🎭' },
  { id: 'music', label: 'Music & Dance', emoji: '🎵' },
  { id: 'heritage', label: 'Heritage Sites', emoji: '🏛️' },
  { id: 'food', label: 'Traditional Food', emoji: '🍛' },
  { id: 'village', label: 'Village Culture', emoji: '🏘️' },
  { id: 'stories', label: 'Stories & Traditions', emoji: '📖' },
]

const HERITAGE_SITES = [
  { id: 'jagannath', name: 'Jagannath Temple', location: 'Ranchi', type: 'Heritage', rating: 4.7, emoji: '🏛️' },
  { id: 'maluti', name: 'Maluti Temples', location: 'Dumka', type: 'Heritage', rating: 4.8, emoji: '🏛️' },
  { id: 'parasnath', name: 'Parasnath', location: 'Giridih', type: 'Spiritual Heritage', rating: 4.8, emoji: '🛕' },
  { id: 'tribal-research', name: 'Tribal Research & Cultural Centre', location: 'Ranchi', type: 'Culture', rating: 4.6, emoji: '🏺' },
]

const CRAFTS = [
  { id: 'paintings', name: 'Tribal Paintings', desc: 'Traditional visual art and contemporary interpretations.', emoji: '🎨' },
  { id: 'bamboo', name: 'Bamboo & Cane', desc: 'Handcrafted products made from natural materials.', emoji: '🧺' },
  { id: 'terracotta', name: 'Terracotta', desc: 'Traditional clay craftsmanship.', emoji: '🏺' },
  { id: 'textiles', name: 'Textiles', desc: 'Handwoven fabrics and regional textile traditions.', emoji: '🧵' },
  { id: 'jewellery', name: 'Jewellery', desc: 'Traditional and contemporary artisan jewellery.', emoji: '💍' },
]

const FESTIVALS = [
  { id: 'sarhul', name: 'Sarhul Festival', date: 'Spring', location: 'Across Jharkhand', type: 'Cultural Event', desc: 'Worship of the Sal tree, marking the beginning of the New Year.' },
  { id: 'karma', name: 'Karma Festival', date: 'Autumn', location: 'Across Jharkhand', type: 'Cultural Event', desc: 'A celebration of nature, youth, and the Karma tree.' },
  { id: 'chhau', name: 'Chhau Mahotsav', date: 'April', location: 'Seraikela', type: 'Dance Festival', desc: 'Annual festival celebrating the vibrant Chhau mask dance.' },
  { id: 'sohrai', name: 'Sohrai', date: 'Post-Diwali', location: 'Hazaribagh', type: 'Harvest Festival', desc: 'Celebration of cattle and harvest, featuring traditional wall paintings.' },
]

const ARTISANS = [
  { id: 'a1', name: 'Sita Devi', craft: 'Sohrai Painting', location: 'Hazaribagh', rating: 4.9 },
  { id: 'a2', name: 'Ramesh Lohar', craft: 'Dhokra Art', location: 'Khunti', rating: 4.8 },
  { id: 'a3', name: 'Parvati Tudu', craft: 'Handloom Textiles', location: 'Dumka', rating: 4.9 },
  { id: 'a4', name: 'Somnath Mahato', craft: 'Bamboo Crafts', location: 'Ranchi', rating: 4.7 },
]

// ─── Components ───────────────────────────────────────────────────────────────

export interface CultureHeritagePageProps {
  onNavigate?: (href: string) => void
}

export function CultureHeritagePage({ onNavigate }: CultureHeritagePageProps) {
  const [activeCat, setActiveCat] = useState('all')
  const [festivalFilter, setFestivalFilter] = useState('All Events')

  return (
    <div className="min-h-screen bg-[#faf8f4] text-[#1a3d2b]">
      
      {/* ── 1. Hero Section ── */}
      <section className="relative h-[600px] flex items-center justify-center text-center px-4 overflow-hidden border-b-[8px] border-[#9c4c38]">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/culture-hero.jpg)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a3d2b]/70 via-[#1a3d2b]/50 to-[#0a1f14]/90" />
        
        <div className="relative z-10 max-w-4xl mx-auto">
          <p className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-[#e8c382] bg-[#9c4c38]/80 backdrop-blur-md px-4 py-1.5 rounded-full mb-6 border border-[#e8c382]/30">
            🏺 CULTURE • HERITAGE • TRADITION
          </p>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight mb-6 leading-tight drop-shadow-lg">
            Discover the Living Heritage of Jharkhand
          </h1>
          <p className="text-base sm:text-xl text-[#ebe4d6] mb-10 max-w-2xl mx-auto font-medium drop-shadow-md">
            Explore the traditions, people, art, stories, and places that have shaped Jharkhand's cultural identity.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto bg-[#9c4c38] hover:bg-[#853d2b] text-white font-bold px-8 py-4 rounded-full transition-colors shadow-lg border border-[#e8c382]/20">
              Explore Heritage →
            </button>
            <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white font-bold px-8 py-4 rounded-full transition-colors">
              Discover Local Experiences
            </button>
          </div>
        </div>
      </section>

      {/* ── 2. Cultural Search ── */}
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="bg-white rounded-[32px] p-4 sm:p-6 shadow-[0_20px_40px_rgba(156,76,56,0.15)] border border-[#ebe4d6] flex flex-col sm:flex-row gap-4 items-center">
          <div className="flex-1 w-full relative">
            <span className="absolute left-5 top-1/2 -translate-y-1/2 text-lg">🔍</span>
            <input 
              type="text"
              placeholder="Search festivals, crafts, heritage sites, traditions..."
              className="w-full bg-[#faf8f4] border border-[#ebe4d6] rounded-2xl py-3.5 pl-14 pr-4 text-sm text-[#1a3d2b] focus:outline-none focus:border-[#9c4c38] transition-colors"
            />
          </div>
          <button className="w-full sm:w-auto bg-[#faf8f4] border border-[#ebe4d6] text-[#5a4538] text-sm font-bold px-8 py-3.5 rounded-2xl hover:bg-[#ebe4d6] transition-colors">
            Filters
          </button>
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {['Tribal Art', 'Sarna traditions', 'Traditional Crafts', 'Heritage Sites', 'Folk Music', 'Festivals'].map(tag => (
            <span key={tag} className="text-xs font-semibold text-[#5a4538] bg-white/60 backdrop-blur-sm px-3 py-1.5 rounded-full border border-[#ebe4d6] hover:border-[#9c4c38] cursor-pointer transition-colors">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* ── 3. Cultural Categories ── */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mt-12 mb-16">
        <div className="flex overflow-x-auto hide-scrollbar gap-3 pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCat(cat.id)}
              className={`flex-shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 border ${
                activeCat === cat.id 
                ? 'bg-[#9c4c38] text-white border-[#9c4c38] shadow-md' 
                : 'bg-white text-[#5a4538] border-[#ebe4d6] hover:border-[#9c4c38]/30'
              }`}
            >
              {cat.emoji && <span>{cat.emoji}</span>}
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── 4. Featured Cultural Story ── */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="bg-white rounded-[40px] overflow-hidden border border-[#ebe4d6] shadow-xl flex flex-col lg:flex-row">
          <div className="lg:w-3/5 h-[300px] lg:h-[500px] bg-[#245c3a] relative">
            <div className="absolute inset-0 bg-cover bg-center opacity-80 mix-blend-overlay" style={{ backgroundImage: 'url(/culture-hero.jpg)' }} />
            <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase text-[#9c4c38]">
              FEATURED STORY
            </div>
          </div>
          <div className="lg:w-2/5 p-8 lg:p-12 flex flex-col justify-center bg-gradient-to-br from-white to-[#faf8f4]">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a3d2b] mb-4 leading-tight">
              Stories That Live Through Generations
            </h2>
            <p className="text-base text-[#5a4538] mb-8 leading-relaxed">
              Discover the people, traditions, craftsmanship, and stories behind Jharkhand's diverse cultural landscape.
            </p>
            <div className="flex items-center gap-4 text-xs font-bold text-[#9c4c38] mb-8">
              <span>⏱️ 8 min read</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#ebe4d6]" />
              <span>🏺 Cultural Heritage</span>
            </div>
            <button className="self-start bg-[#1a3d2b] hover:bg-[#245c3a] text-white font-bold px-8 py-4 rounded-full transition-colors shadow-md">
              Read Story →
            </button>
          </div>
        </div>
      </section>

      {/* ── 5. Heritage Destinations ── */}
      <section className="py-20 bg-white border-y border-[#ebe4d6]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center sm:text-left mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a3d2b] mb-4">Explore Cultural Places</h2>
            <p className="text-lg text-[#5a4538] max-w-2xl">
              Visit places where history, spirituality, architecture, and community traditions come together.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {HERITAGE_SITES.map(site => (
              <div key={site.id} className="bg-[#faf8f4] border border-[#ebe4d6] rounded-[32px] p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full group">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-sm group-hover:scale-110 transition-transform">
                  {site.emoji}
                </div>
                <h3 className="text-xl font-bold text-[#1a3d2b] mb-2">{site.name}</h3>
                <p className="text-sm text-[#5a4538] mb-4 flex-1">📍 {site.location}</p>
                <div className="flex justify-between items-center pt-4 border-t border-[#ebe4d6]/50">
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-bold text-[#9c4c38] uppercase tracking-wider">{site.type}</span>
                    <span className="text-xs font-bold text-[#c4a35a]">⭐ {site.rating}</span>
                  </div>
                  <button className="bg-white border border-[#ebe4d6] hover:border-[#1a3d2b] text-[#1a3d2b] text-xs font-bold px-4 py-2 rounded-xl transition-colors">
                    Explore →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. Traditional Arts & Crafts ── */}
      <section className="py-24 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a3d2b] mb-4">Made by Tradition</h2>
          <p className="text-lg text-[#5a4538] max-w-2xl mx-auto">
            Discover craftsmanship passed down through generations.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {CRAFTS.map(craft => (
            <div key={craft.id} className="bg-white border border-[#ebe4d6] rounded-[24px] p-5 hover:shadow-lg transition-all duration-300 group">
              <div className="h-40 bg-[#faf8f4] rounded-[16px] mb-5 flex items-center justify-center text-5xl group-hover:bg-[#f2ece1] transition-colors border border-[#ebe4d6]/50">
                {craft.emoji}
              </div>
              <h3 className="text-lg font-bold text-[#1a3d2b] mb-2">{craft.name}</h3>
              <p className="text-[13px] text-[#5a4538] mb-5 leading-relaxed min-h-[60px]">{craft.desc}</p>
              <button className="w-full text-center bg-[#faf8f4] hover:bg-[#9c4c38] hover:text-white text-[#1a3d2b] text-xs font-bold py-3 rounded-xl transition-colors border border-[#ebe4d6] group-hover:border-[#9c4c38]">
                View Craft
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ── 7. Festivals & Events ── */}
      <section className="py-24 bg-[#1a3d2b] text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 2px, transparent 2px, transparent 10px)' }} />
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#e8c382] mb-4">Celebrate Jharkhand</h2>
              <p className="text-lg text-[#ebe4d6]/80 max-w-xl">
                Experience the vibrant festivals that rhythmically map the changing seasons.
              </p>
            </div>
            <div className="flex bg-white/10 backdrop-blur-md rounded-xl p-1 border border-white/10">
              {['Upcoming', 'This Month', 'All Events'].map((f) => (
                <button
                  key={f}
                  onClick={() => setFestivalFilter(f)}
                  className={`text-xs font-bold px-4 py-2 rounded-lg transition-colors ${festivalFilter === f ? 'bg-[#9c4c38] text-white' : 'text-[#ebe4d6] hover:bg-white/5'}`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="flex overflow-x-auto hide-scrollbar gap-6 pb-8 -mx-4 px-4 sm:mx-0 sm:px-0 snap-x">
            {FESTIVALS.map(fest => (
              <div key={fest.id} className="flex-shrink-0 w-[300px] bg-[#0a1f14]/50 border border-white/10 rounded-[32px] p-6 snap-center hover:bg-[#0a1f14]/80 transition-colors">
                <div className="flex justify-between items-start mb-4">
                  <span className="bg-[#9c4c38] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
                    {fest.type}
                  </span>
                  <span className="text-2xl">🎭</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{fest.name}</h3>
                <div className="text-xs font-bold text-[#e8c382] mb-4 flex items-center gap-2">
                  <span>📅 {fest.date}</span>
                  <span className="w-1 h-1 rounded-full bg-white/30" />
                  <span>📍 {fest.location}</span>
                </div>
                <p className="text-sm text-[#ebe4d6]/70 mb-6 min-h-[60px]">{fest.desc}</p>
                <button className="w-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold py-3 rounded-xl transition-colors border border-white/20">
                  Explore Festival →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 8. Music & Dance ── */}
      <section className="py-24 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1a3d2b] mb-6 leading-tight">Hear the Stories.<br/>Feel the Rhythm.</h2>
            <p className="text-lg text-[#5a4538] mb-8 max-w-lg">
              Jharkhand's music and dance are expressions of nature, life cycles, and community joy. Discover the sounds of the Mandar, Nagara, and Dhol.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-[#9c4c38] hover:bg-[#853d2b] text-white font-bold px-8 py-4 rounded-full transition-colors flex items-center justify-center gap-3 shadow-lg">
                <span className="text-xl">▶</span> Watch Cultural Performance
              </button>
              <button className="bg-white border border-[#ebe4d6] hover:border-[#1a3d2b] text-[#1a3d2b] font-bold px-8 py-4 rounded-full transition-colors flex items-center justify-center gap-3">
                <span className="text-xl">🎵</span> Listen to Folk Music
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square sm:aspect-[4/3] rounded-[40px] bg-[#245c3a] overflow-hidden relative shadow-2xl">
              <div className="absolute inset-0 bg-[url(/culture-hero.jpg)] bg-cover bg-center mix-blend-overlay opacity-60" />
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="w-20 h-20 bg-white/20 backdrop-blur-md border border-white/40 rounded-full flex items-center justify-center text-white text-3xl hover:bg-white/30 hover:scale-110 transition-all shadow-[0_0_40px_rgba(0,0,0,0.3)] pl-1">
                  ▶
                </button>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-3xl shadow-xl border border-[#ebe4d6] flex items-center gap-4">
              <div className="w-12 h-12 bg-[#faf8f4] rounded-full flex items-center justify-center text-2xl border border-[#ebe4d6]">🥁</div>
              <div>
                <p className="text-xs font-bold text-[#5a4538] uppercase tracking-wider">Now Playing</p>
                <p className="text-sm font-extrabold text-[#1a3d2b]">Traditional Chhau Beats</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 9. Local Artisan Stories ── */}
      <section className="bg-[#faf8f4] py-24 border-t border-[#ebe4d6]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a3d2b] mb-4">Meet the Makers</h2>
              <p className="text-lg text-[#5a4538] max-w-2xl">
                The guardians of Jharkhand's living heritage.
              </p>
            </div>
            <button className="text-sm font-bold text-[#9c4c38] hover:text-[#1a3d2b] transition-colors whitespace-nowrap">
              Explore All Artisans →
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ARTISANS.map((artisan, idx) => (
              <div key={artisan.id} className="bg-white border border-[#ebe4d6] rounded-[32px] p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center group">
                <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-[#e8c382] to-[#9c4c38] p-1 mb-4">
                  <div className="w-full h-full bg-white rounded-full flex items-center justify-center text-3xl">
                    {['👩🏾', '👨🏾', '👩🏾', '👨🏾'][idx]}
                  </div>
                </div>
                <h3 className="text-lg font-bold text-[#1a3d2b] mb-1">{artisan.name}</h3>
                <p className="text-sm font-bold text-[#9c4c38] mb-2">{artisan.craft}</p>
                <p className="text-[13px] text-[#5a4538] mb-4">📍 {artisan.location}</p>
                <div className="flex justify-center items-center gap-1.5 mb-6 text-xs font-bold bg-[#faf8f4] py-1.5 px-3 rounded-full inline-flex mx-auto">
                  <span>⭐ {artisan.rating}</span>
                  <span className="text-[#5a4538]/60 font-medium">Community Verified</span>
                </div>
                <button className="w-full bg-[#faf8f4] border border-[#ebe4d6] text-[#1a3d2b] text-xs font-bold py-3 rounded-xl hover:bg-[#9c4c38] hover:text-white group-hover:border-[#9c4c38] transition-colors">
                  View Story →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 10. GIS Cultural Map ── */}
      <section className="py-24 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-[#ebe4d6] rounded-[40px] p-4 sm:p-8 shadow-xl">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-6 px-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1a3d2b] mb-2">Explore Culture on the Map</h2>
              <p className="text-sm text-[#5a4538]">Find heritage sites, artisan communities, and cultural centers.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="bg-[#faf8f4] text-[#1a3d2b] text-xs font-bold px-3 py-1.5 rounded-full border border-[#ebe4d6]">🏛️ Heritage</span>
              <span className="bg-[#faf8f4] text-[#1a3d2b] text-xs font-bold px-3 py-1.5 rounded-full border border-[#ebe4d6]">🏺 Crafts</span>
              <span className="bg-[#faf8f4] text-[#1a3d2b] text-xs font-bold px-3 py-1.5 rounded-full border border-[#ebe4d6]">🎭 Festivals</span>
            </div>
          </div>
          
          <div className="h-[400px] rounded-[32px] overflow-hidden border border-[#ebe4d6] relative">
            <MapCanvas
              activeCategories={['temple', 'museum', 'experience'] as TourismCategory[]}
              layer="standard"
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
              Open Cultural Map →
            </button>
          </div>
        </div>
      </section>

      {/* ── 11. AI Cultural Discovery ── */}
      <section className="py-12 max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#fffcf7] border border-[#e8c382] rounded-[32px] p-8 sm:p-10 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#e8c382]/20 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
          <h3 className="text-xl sm:text-2xl font-extrabold text-[#1a3d2b] mb-6 flex items-center gap-3">
            <span className="text-3xl">🤖</span> Ask About Jharkhand Culture
          </h3>
          <div className="bg-white border border-[#ebe4d6] rounded-2xl p-4 mb-4 shadow-sm flex items-start gap-4">
            <div className="w-8 h-8 rounded-full bg-[#faf8f4] flex items-center justify-center flex-shrink-0 mt-1">👤</div>
            <p className="text-sm text-[#1a3d2b] font-medium pt-1">
              "What cultural experiences can I explore near Ranchi?"
            </p>
          </div>
          <div className="bg-gradient-to-br from-[#1a3d2b] to-[#245c3a] rounded-2xl p-5 mb-6 shadow-md flex items-start gap-4 text-white">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1 text-sm">🤖</div>
            <div>
              <p className="text-sm font-medium leading-relaxed">
                "You could explore nearby heritage sites, artisan experiences, local food, and cultural activities. The Jagannath Temple and Tribal Research Centre are great places to start..."
              </p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row justify-end gap-3">
            <button className="bg-white border border-[#ebe4d6] hover:border-[#1a3d2b] text-[#1a3d2b] text-xs font-bold px-5 py-3 rounded-xl transition-colors">
              Explore on Map
            </button>
            <button className="bg-[#9c4c38] hover:bg-[#853d2b] text-white text-xs font-bold px-5 py-3 rounded-xl transition-colors shadow-md">
              Add to My Trip
            </button>
          </div>
        </div>
      </section>

      {/* ── 12. Cultural Respect Notice ── */}
      <section className="py-12 max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="bg-[#faf8f4] rounded-3xl p-6 sm:p-8 border border-[#ebe4d6]/50 text-center">
          <h3 className="text-sm font-bold text-[#5a4538] uppercase tracking-widest mb-4 flex items-center justify-center gap-2">
            <span>🙏</span> Travel With Respect
          </h3>
          <p className="text-sm text-[#5a4538] leading-relaxed max-w-2xl mx-auto">
            When exploring Jharkhand's rich heritage, please respect local customs, ask before photographing people or ceremonies, follow community guidelines, avoid disturbing sacred places, and support local artisans.
          </p>
        </div>
      </section>

    </div>
  )
}
