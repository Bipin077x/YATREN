import { motion } from 'framer-motion';

export interface CinematicLayoutProps {
  children: React.ReactNode;
  onNavigate: (href: string) => void;
  title?: string;
  subtitle?: string;
  hideHeader?: boolean;
}

export function CinematicLayout({ children, onNavigate, title, subtitle, hideHeader }: CinematicLayoutProps) {
  // Decorative floating particles
  const particles = Array.from({ length: 15 });

  return (
    <div className="min-h-screen w-full relative font-sans overflow-hidden bg-stone-950 flex flex-col">
      {/* Animated Full-Screen Background */}
      <motion.div 
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 z-0 pointer-events-none fixed"
      >
        <img 
          src="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=2560&auto=format&fit=crop" 
          alt="Cinematic Nature Landscape" 
          className="w-full h-full object-cover object-center opacity-70"
        />
      </motion.div>

      {/* Background Image Treatment (Gradient & Overlay) */}
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-stone-950/95 via-stone-900/80 to-stone-900/50 mix-blend-multiply pointer-events-none fixed" />
      <div className="absolute inset-0 z-0 bg-green-950/20 pointer-events-none mix-blend-overlay fixed" />

      {/* Decorative Travel Elements (Floating Particles) */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden hidden md:block fixed">
        {particles.map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 bg-green-200/30 rounded-full blur-[1px]"
            initial={{ 
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1200), 
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800) 
            }}
            animate={{ 
              y: [null, Math.random() * -200 - 100],
              x: [null, (Math.random() - 0.5) * 100]
            }}
            transition={{
              duration: Math.random() * 15 + 20,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>

      {/* Header */}
      {!hideHeader && (
        <header className="relative z-20 w-full p-4 lg:px-8 border-b border-white/10 bg-stone-950/30 backdrop-blur-md flex justify-between items-center shrink-0">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('/home')}>
            <span className="text-2xl">🌿</span>
            <span className="text-2xl font-serif text-white font-bold tracking-tight">YATREN</span>
          </div>
          <button 
            onClick={() => onNavigate('/home')}
            className="text-sm font-bold text-white/70 hover:text-white transition-colors"
          >
            Exit
          </button>
        </header>
      )}

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto p-4 lg:p-8 flex flex-col items-center">
        {(title || subtitle) && (
          <div className="text-center mb-8 mt-4">
            {title && <h1 className="text-3xl lg:text-5xl font-serif text-white mb-3 shadow-black/50 drop-shadow-md">{title}</h1>}
            {subtitle && <p className="text-stone-300 font-medium">{subtitle}</p>}
          </div>
        )}
        
        {children}
      </main>
    </div>
  );
}
