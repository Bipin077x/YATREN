import { CinematicLayout } from '../layout/CinematicLayout'

export interface InteractiveMapPageProps {
  onNavigate: (href: string) => void;
}

export function InteractiveMapPage({ onNavigate }: InteractiveMapPageProps) {
  return (
    <CinematicLayout hideHeader={true} onNavigate={onNavigate}>
      <div className="min-h-screen bg-[#0a1f14] flex flex-col font-sans">
        <header className="bg-black/30 backdrop-blur-md border-b border-white/10 py-4 px-6 flex justify-between items-center sticky top-0 z-50">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('/home')}>
            <div className="w-8 h-8 rounded bg-[#c4a35a]/20 text-[#c4a35a] border border-[#c4a35a]/30 flex items-center justify-center font-bold text-xl font-serif">Y</div>
            <span className="font-serif font-bold text-xl text-white hidden sm:block tracking-widest">YATREN</span>
          </div>
          <button 
            onClick={() => onNavigate('/explore')}
            className="text-sm font-bold text-white hover:text-[#c4a35a] transition-colors bg-white/5 border border-white/10 px-4 py-2 rounded-lg"
          >
            Exit Map
          </button>
        </header>

        <main className="flex-1 relative flex items-center justify-center">
          {/* Placeholder for the actual GIS Map Integration */}
          <div className="absolute inset-0 bg-[#0a1f14] overflow-hidden">
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
          </div>
          
          <div className="relative z-10 text-center bg-black/40 backdrop-blur-xl border border-white/10 p-12 rounded-3xl max-w-lg shadow-2xl">
            <div className="text-6xl mb-6">🗺️</div>
            <h1 className="text-3xl font-serif font-bold text-white mb-4">Interactive GIS Map</h1>
            <p className="text-stone-300 mb-8 leading-relaxed">
              Explore Jharkhand geographically. Find eco-stays, waterfalls, heritage sites, and artisan clusters layered on our interactive spatial map.
            </p>
            <div className="inline-block px-6 py-2 bg-white/10 text-[#c4a35a] border border-[#c4a35a]/30 rounded-full text-sm font-semibold tracking-wider">
              COMING SOON
            </div>
          </div>
        </main>
      </div>
    </CinematicLayout>
  )
}
