import { CinematicLayout } from '../layout/CinematicLayout'

export interface ComingSoonPageProps {
  title: string;
  subtitle: string;
  onNavigate: (href: string) => void;
}

export function ComingSoonPage({ title, subtitle, onNavigate }: ComingSoonPageProps) {
  return (
    <CinematicLayout onNavigate={onNavigate}>
      <main className="min-h-screen bg-[#0a1f14] text-white pt-32 pb-24 px-6 md:px-12 flex items-center justify-center relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a3d2b]/40 to-transparent"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#c4a35a]/20 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-2xl mx-auto text-center relative z-10">
          <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center text-4xl mx-auto mb-8 border border-white/20 shadow-[0_0_30px_rgba(196,163,90,0.15)]">
            ⏳
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-extrabold text-white mb-6 tracking-tight">
            {title}
          </h1>
          <p className="text-xl md:text-2xl text-white/70 mb-10 leading-relaxed font-light">
            {subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('/explore')}
              className="px-8 py-4 bg-[#c4a35a] hover:bg-[#b8923f] text-[#0a1f14] font-bold rounded-2xl transition-all shadow-[0_4px_14px_rgba(196,163,90,0.3)] hover:shadow-[0_6px_20px_rgba(196,163,90,0.4)] hover:-translate-y-0.5"
            >
              Explore Destinations
            </button>
            <button
              onClick={() => onNavigate('/home')}
              className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold rounded-2xl transition-all backdrop-blur-md hover:-translate-y-0.5"
            >
              Return Home
            </button>
          </div>
        </div>
      </main>
    </CinematicLayout>
  )
}
