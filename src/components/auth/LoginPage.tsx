import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { supabase } from '../../lib/supabase'

export interface LoginPageProps {
  onNavigate: (href: string) => void
}

export function LoginPage({ onNavigate }: LoginPageProps) {
  const [isLogin, setIsLogin] = useState(true)
  
  // Form State
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState(false)

  // Motion Variants
  const cardVariants: any = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants: any = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" }
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!email || !password) {
      setError('Please fill in all required fields.')
      return
    }

    if (!isLogin && !fullName) {
      setError('Please enter your full name.')
      return
    }

    if (!isLogin && password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    setIsLoading(true)

    try {
      if (isLogin) {
        const { data, error: authError } = await supabase.auth.signInWithPassword({
          email,
          password
        })
        if (authError) throw authError

        const roles: string[] = data.user?.user_metadata?.roles || [];
        if (roles.includes('ADMIN')) {
          onNavigate('/admin')
        } else {
          onNavigate('/home')
        }
      } else {
        const { data, error: authError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
              roles: ['TRAVELER']
            }
          }
        })
        if (authError) throw authError
        
        if (data.session) {
          onNavigate('/home')
        } else {
          setError('Account created. Please check your email to confirm your account.')
          setIsLogin(true)
        }
      }
    } catch (err: any) {
      console.error('[AUTH] Request failed:', err)
      if (err.message === 'Failed to fetch') {
        setError('Unable to connect to YATREN authentication service. Please try again.')
      } else if (err.message?.includes('Invalid login credentials')) {
        setError('Email or password is incorrect.')
      } else if (err.message?.includes('User already registered')) {
        setError('This email is already registered. Try signing in instead.')
      } else {
        setError(err.message || 'Authentication failed. Please check your details.')
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleToggleMode = () => {
    setIsLogin(!isLogin)
    setError(null)
  }

  // Decorative floating particles
  const particles = Array.from({ length: 12 })

  return (
    <div className="min-h-screen w-full relative flex items-center justify-center lg:justify-between px-4 lg:px-24 font-sans overflow-hidden bg-stone-950">
      
      {/* 1. & 3. Animated Full-Screen Background */}
      <motion.div 
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <img 
          src="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=2560&auto=format&fit=crop" 
          alt="Cinematic Nature Landscape" 
          className="w-full h-full object-cover object-center opacity-80"
        />
      </motion.div>

      {/* 2. Background Image Treatment (Gradient & Overlay) */}
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-stone-950/90 via-stone-900/60 to-stone-900/30 mix-blend-multiply pointer-events-none" />
      <div className="absolute inset-0 z-0 bg-green-950/20 pointer-events-none mix-blend-overlay" />

      {/* 17. Decorative Travel Elements (Floating Particles) */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden hidden md:block">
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

      {/* 18. Desktop Hero Copy */}
      <div className="hidden lg:flex flex-col z-10 max-w-xl pr-8">
        <motion.div 
          initial={{ opacity: 0, x: -30 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <span className="text-4xl">🌿</span>
            <span className="text-4xl font-serif text-white font-bold tracking-tight">YATREN</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-serif text-white font-bold leading-tight mb-6 text-balance shadow-black/50 drop-shadow-lg">
            Discover places.<br/>Meet people.<br/>Experience the journey.
          </h1>
          <p className="text-xl text-stone-200/90 max-w-md leading-relaxed shadow-black/50 drop-shadow-md">
            Explore beyond the usual route and connect with the heart of Jharkhand's eco and cultural tourism.
          </p>
        </motion.div>
      </div>

      {/* 4. Authentication Card */}
      <motion.div 
        layout
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-md relative z-10"
      >
        <div className="bg-stone-950/40 backdrop-blur-2xl border border-white/10 rounded-[2rem] shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-8 sm:p-10 relative overflow-hidden">
          
          {/* Subtle Card Glow */}
          <div className="absolute top-[-20%] right-[-20%] w-[50%] h-[50%] bg-green-500/10 rounded-full blur-[80px] pointer-events-none" />
          
          {/* 9. Close Button */}
          <button 
            onClick={() => onNavigate('/home')}
            className="absolute top-6 right-6 text-white/50 hover:text-white transition-all p-2 rounded-full hover:bg-white/10 hover:scale-105 active:scale-95 z-20"
            aria-label="Close"
          >
            ✕
          </button>

          {/* 5. Branding for Mobile (Hidden on Desktop since hero has it) */}
          <div className="lg:hidden flex flex-col items-center mb-8 relative z-10">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-3xl">🌿</span>
              <span className="text-3xl font-serif text-white font-bold tracking-tight">YATREN</span>
            </div>
            <span className="text-[10px] text-white/60 tracking-widest uppercase font-bold">Travel. Experience. Connect.</span>
          </div>

          {/* 6. & 7. Headline */}
          <motion.div layout className="text-center lg:text-left mb-8 relative z-10">
            <AnimatePresence mode="wait">
              <motion.h2 
                key={isLogin ? 'login-title' : 'signup-title'}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="text-3xl font-serif text-white mb-2"
              >
                {isLogin ? 'Welcome Back' : 'Start Your Journey'}
              </motion.h2>
            </AnimatePresence>
            
            <AnimatePresence mode="wait">
              <motion.p 
                key={isLogin ? 'login-desc' : 'signup-desc'}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, delay: 0.05 }}
                className="text-stone-300 text-sm"
              >
                {isLogin 
                  ? 'Your next journey starts here.' 
                  : 'Create your YATREN account and discover more.'}
              </motion.p>
            </AnimatePresence>
          </motion.div>

          {/* 12. Error Message */}
          <AnimatePresence>
            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                animate={{ opacity: 1, height: 'auto', marginBottom: 24 }}
                exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                className="bg-red-950/50 border border-red-500/30 text-red-200 text-sm px-4 py-3 rounded-xl flex items-start gap-3 backdrop-blur-md relative z-10"
              >
                <span className="text-red-400 mt-0.5">⚠</span>
                <div>
                  <div className="font-bold mb-0.5 text-red-300">{isLogin ? 'Unable to sign in' : 'Registration failed'}</div>
                  <div>{error}</div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 8. Form with Transitions */}
          <motion.form layout onSubmit={handleSubmit} className="space-y-5 relative z-10">
            <AnimatePresence initial={false}>
              {!isLogin && (
                <motion.div
                  initial={{ opacity: 0, height: 0, overflow: 'hidden' }}
                  animate={{ opacity: 1, height: 'auto', overflow: 'visible' }}
                  exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <label className="block text-[10px] font-bold text-white/70 uppercase tracking-wider mb-1.5 ml-1">Full Name</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40">👤</span>
                    <input 
                      type="text" 
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="John Doe" 
                      className="w-full pl-11 pr-5 py-3.5 bg-black/20 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500/50 focus:bg-black/40 transition-all shadow-inner"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            
            <motion.div layout variants={itemVariants}>
              <label className="block text-[10px] font-bold text-white/70 uppercase tracking-wider mb-1.5 ml-1">Email Address</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40">✉</span>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com" 
                  className="w-full pl-11 pr-5 py-3.5 bg-black/20 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500/50 focus:bg-black/40 transition-all shadow-inner"
                />
              </div>
            </motion.div>

            <motion.div layout variants={itemVariants}>
              <div className="flex justify-between items-center mb-1.5 px-1">
                <label className="block text-[10px] font-bold text-white/70 uppercase tracking-wider">Password</label>
                {/* 15. Forgot Password */}
                {isLogin && (
                  <button type="button" className="text-[10px] text-white/50 hover:text-white transition-colors uppercase tracking-wider font-bold">
                    Forgot?
                  </button>
                )}
              </div>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40">🔒</span>
                <input 
                  type={showPassword ? "text" : "password"} 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  className="w-full pl-11 pr-12 py-3.5 bg-black/20 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500/50 focus:bg-black/40 transition-all shadow-inner"
                />
                {/* 11. Password Visibility Toggle */}
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "👁‍🗨" : "👁"}
                </button>
              </div>
            </motion.div>

            <motion.div layout variants={itemVariants} className="pt-2">
              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full bg-green-600 hover:bg-green-500 active:bg-green-700 text-white font-bold py-4 rounded-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed shadow-[0_4px_14px_rgba(22,163,74,0.3)] hover:shadow-[0_6px_20px_rgba(22,163,74,0.4)] flex justify-center items-center gap-2"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>{isLogin ? 'Signing In...' : 'Creating Account...'}</span>
                  </>
                ) : (
                  <span>{isLogin ? 'Sign In' : 'Create Account'}</span>
                )}
              </button>
            </motion.div>
          </motion.form>

          <motion.div layout variants={itemVariants} className="mt-8 pt-6 border-t border-white/10 text-center relative z-10">
            <span className="text-sm text-stone-400">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
            </span>
            <button 
              onClick={handleToggleMode}
              className="ml-2 text-sm text-white font-bold hover:text-green-400 transition-colors"
            >
              {isLogin ? "Sign up" : "Sign in"}
            </button>
          </motion.div>

        </div>
      </motion.div>
    </div>
  )
}
