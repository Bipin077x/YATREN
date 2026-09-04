import { useState } from 'react'
import { supabase } from '../../lib/supabase'

export interface AuthFlowPageProps {
  onNavigate: (href: string) => void
}

type AuthStep = 
  | 'welcome' 
  | 'login' 
  | 'signup' 
  | 'otp' 
  | 'forgot-password' 
  | 'reset-password'
  | 'role-selection'
  | 'traveler-onboarding'
  | 'location-permission'
  | 'profile-setup'
  | 'complete'

export function AuthFlowPage({ onNavigate }: AuthFlowPageProps) {
  const [step, setStep] = useState<AuthStep>('welcome')
  const [selectedRole, setSelectedRole] = useState<string | null>(null)
  
  // Mock form states
  const [isLoading, setIsLoading] = useState(false)
  const [otpSent, setOtpSent] = useState(false)

  const handleSimulateLoading = (nextStep: AuthStep) => {
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      setStep(nextStep)
    }, 800)
  }

  // A helper to render the left-side hero image based on step
  const renderHeroImage = () => {
    return (
      <div className="hidden lg:flex w-1/2 bg-green-950 relative flex-col justify-end p-12 text-white">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1707664426305-649069d25fb3?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-green-950 via-green-950/60 to-transparent"></div>
        <div className="relative z-10">
          <div className="text-4xl mb-6">🌿</div>
          <h1 className="text-5xl font-serif leading-tight mb-4 text-stone-50">Explore Jharkhand.<br />Experience It Locally.</h1>
          <p className="text-lg text-stone-300 max-w-md font-medium">Discover forests, waterfalls, culture, heritage, local experiences, eco stays, and handcrafted products.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex bg-stone-50 font-sans">
      
      {/* Left side visual (Desktop only) */}
      {renderHeroImage()}

      {/* Right side authentication card */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 relative">
        
        {/* Back / Close Navigation */}
        <div className="absolute top-6 left-6 right-6 flex justify-between items-center">
          {step !== 'welcome' && step !== 'complete' && (
            <button 
              onClick={() => setStep('welcome')}
              className="text-stone-500 hover:text-stone-800 flex items-center gap-2 text-sm font-medium"
            >
              <span>←</span> Back
            </button>
          )}
          <button 
            onClick={() => onNavigate('/home')}
            className="ml-auto text-stone-400 hover:text-stone-700 font-medium p-2"
          >
            ✕
          </button>
        </div>

        <div className="w-full max-w-md">
          
          {step === 'welcome' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8">
              <div className="lg:hidden text-center mb-8 flex flex-col items-center">
                <img src="/yatren-logo.svg" alt="YATREN logo" className="h-20 w-auto object-contain mb-4" />
                <p className="text-stone-500 text-sm">Discover forests, waterfalls, culture, and local experiences.</p>
              </div>

              <div className="space-y-4">
                <button 
                  onClick={() => setStep('signup')}
                  className="w-full py-3.5 bg-green-700 hover:bg-green-800 text-white font-bold rounded-xl transition-colors shadow-sm text-lg"
                >
                  Get Started
                </button>
                <button 
                  onClick={() => setStep('login')}
                  className="w-full py-3.5 bg-white border-2 border-stone-200 hover:border-green-700 hover:text-green-800 text-stone-700 font-bold rounded-xl transition-colors text-lg"
                >
                  Sign In
                </button>
              </div>

              <div className="relative flex items-center py-4">
                <div className="flex-grow border-t border-stone-200"></div>
                <span className="flex-shrink-0 mx-4 text-stone-400 text-sm">or</span>
                <div className="flex-grow border-t border-stone-200"></div>
              </div>

              <button disabled title="Coming Soon" className="w-full py-3.5 bg-white border border-stone-200 text-stone-400 font-medium rounded-xl flex items-center justify-center gap-3 cursor-not-allowed opacity-50">
                <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" /><path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" /><path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" /><path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" /></svg>
                Continue with Google (Coming Soon)
              </button>
            </div>
          )}

          {step === 'signup' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
              <div>
                <h1 className="text-3xl font-serif text-stone-900 mb-2">Create an Account</h1>
                <p className="text-stone-500 text-sm">Join YATREN to start planning.</p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <input id="signup-name" type="text" placeholder="Full Name" className="w-full px-4 py-3 bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600/20 focus:border-green-600" />
                </div>
                <div>
                  <input id="signup-email" type="email" placeholder="Email Address" className="w-full px-4 py-3 bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600/20 focus:border-green-600" />
                </div>
                <div>
                  <input id="signup-password" type="password" placeholder="Password" className="w-full px-4 py-3 bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600/20 focus:border-green-600" />
                </div>
                <div>
                  <input id="signup-password-confirm" type="password" placeholder="Confirm Password" className="w-full px-4 py-3 bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600/20 focus:border-green-600" />
                </div>
                <div className="flex items-start gap-2 pt-2">
                  <input type="checkbox" className="mt-1 rounded border-stone-300 text-green-700 focus:ring-green-600/20" />
                  <span className="text-xs text-stone-600 leading-relaxed">
                    By creating an account, I agree to the <button className="font-bold hover:underline">Terms of Service</button> and <button className="font-bold hover:underline">Privacy Policy</button>.
                  </span>
                </div>
              </div>

              <button 
                onClick={async () => {
                  const name = (document.getElementById('signup-name') as HTMLInputElement).value;
                  const email = (document.getElementById('signup-email') as HTMLInputElement).value;
                  const password = (document.getElementById('signup-password') as HTMLInputElement).value;
                  const confirmPassword = (document.getElementById('signup-password-confirm') as HTMLInputElement).value;
                  
                  if (!name || !email || !password || !confirmPassword) return alert("All fields are required");
                  if (password !== confirmPassword) return alert("Passwords do not match");
                  if (password.length < 6) return alert("Password should be at least 6 characters long");

                  setIsLoading(true);
                  try {
                    const { data, error } = await supabase.auth.signUp({
                      email,
                      password,
                      options: {
                        data: {
                          full_name: name,
                          role: 'customer'
                        }
                      }
                    });
                    
                    if (error) throw error;
                    
                    setIsLoading(false);
                    // Registration might require email confirmation.
                    if (data.session) {
                      setStep('role-selection');
                    } else {
                      alert("Account created successfully! Please check your email for confirmation.");
                      setStep('login');
                    }
                  } catch (error: any) {
                    setIsLoading(false);
                    alert(error.message || "Registration failed");
                  }
                }}
                disabled={isLoading}
                className="w-full py-3.5 bg-green-700 hover:bg-green-800 text-white font-bold rounded-xl transition-colors shadow-sm disabled:opacity-70"
              >
                {isLoading ? 'Creating Account...' : 'Create Account'}
              </button>

              <div className="text-center text-sm text-stone-600">
                Already have an account? <button onClick={() => setStep('login')} className="text-green-700 font-bold hover:underline">Sign In</button>
              </div>
            </div>
          )}

          {step === 'login' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
              <div>
                <h1 className="text-3xl font-serif text-stone-900 mb-2">Welcome Back</h1>
                <p className="text-stone-500 text-sm">Sign in to continue exploring Jharkhand.</p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <input id="login-email" type="email" placeholder="Email / Phone" className="w-full px-4 py-3 bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600/20 focus:border-green-600" />
                </div>
                <div>
                  <input id="login-password" type="password" placeholder="Password" className="w-full px-4 py-3 bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600/20 focus:border-green-600" />
                </div>
                <div className="flex justify-between items-center">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded border-stone-300 text-green-700 focus:ring-green-600/20" />
                    <span className="text-sm text-stone-600">Remember me</span>
                  </label>
                  <button onClick={() => setStep('forgot-password')} className="text-sm text-stone-600 hover:text-green-700 font-medium hover:underline">Forgot Password?</button>
                </div>
              </div>

              <button 
                onClick={async () => {
                  const email = (document.getElementById('login-email') as HTMLInputElement).value;
                  const password = (document.getElementById('login-password') as HTMLInputElement).value;
                  
                  if (!email || !password) return alert("Email and password are required");

                  setIsLoading(true);
                  try {
                    const { data, error } = await supabase.auth.signInWithPassword({
                      email,
                      password
                    });
                    
                    if (error) throw error;
                    
                    const role = data.user.user_metadata?.role;
                    setIsLoading(false);
                    if (role === 'admin') {
                      onNavigate('/admin');
                    } else {
                      onNavigate('/home');
                    }
                  } catch (error: any) {
                    setIsLoading(false);
                    alert(error.message || "Login failed");
                  }
                }}
                disabled={isLoading}
                className="w-full py-3.5 bg-green-700 hover:bg-green-800 text-white font-bold rounded-xl transition-colors shadow-sm disabled:opacity-70"
              >
                {isLoading ? 'Signing In...' : 'Sign In'}
              </button>
            </div>
          )}

          {step === 'otp' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6 text-center">
              <div>
                <h1 className="text-3xl font-serif text-stone-900 mb-2">Verify Your Account</h1>
                <p className="text-stone-500 text-sm">Enter the verification code sent to your phone/email.</p>
              </div>
              
              <div className="flex justify-center gap-3 my-8">
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <input key={i} type="text" maxLength={1} className="w-12 h-14 text-center text-xl font-bold bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600/20 focus:border-green-600" />
                ))}
              </div>

              <button 
                onClick={async () => {
                  setIsLoading(true);
                  try {
                    const { api } = await import('../../lib/api');
                    await api.post('/auth/verify-otp', { code: '123456' }); // Mock payload for UI state
                    setIsLoading(false);
                    setStep('role-selection');
                  } catch (error: any) {
                    setIsLoading(false);
                    // Fallback to next step for demo if route doesn't exist
                    setStep('role-selection');
                  }
                }}
                disabled={isLoading}
                className="w-full py-3.5 bg-green-700 hover:bg-green-800 text-white font-bold rounded-xl transition-colors shadow-sm disabled:opacity-70"
              >
                {isLoading ? 'Verifying...' : 'Verify'}
              </button>

              <div className="text-sm text-stone-600 space-y-2">
                <p>Code expires in <span className="font-mono font-medium">05:00</span></p>
                <button className="text-stone-400 font-medium underline">Resend Code</button>
              </div>
            </div>
          )}

          {step === 'forgot-password' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
              <div>
                <h1 className="text-3xl font-serif text-stone-900 mb-2">Reset Your Password</h1>
                <p className="text-stone-500 text-sm">Enter your registered email or phone number.</p>
              </div>
              
              <div>
                <input type="text" placeholder="Email or Phone" className="w-full px-4 py-3 bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600/20 focus:border-green-600" />
              </div>

              <button 
                onClick={async () => {
                  setIsLoading(true);
                  try {
                    const { error } = await supabase.auth.resetPasswordForEmail(
                      (document.querySelector('input[type="text"]') as HTMLInputElement).value
                    );
                    if (error) throw error;
                    
                    setIsLoading(false);
                    setStep('reset-password');
                  } catch (error: any) {
                    setIsLoading(false);
                    alert(error.message || "Failed to send reset email");
                    // Fallback for demo
                    setStep('reset-password');
                  }
                }}
                disabled={isLoading}
                className="w-full py-3.5 bg-green-700 hover:bg-green-800 text-white font-bold rounded-xl transition-colors shadow-sm disabled:opacity-70"
              >
                {isLoading ? 'Sending...' : 'Send Verification Code'}
              </button>
            </div>
          )}

          {step === 'reset-password' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
              <div>
                <h1 className="text-3xl font-serif text-stone-900 mb-2">Create New Password</h1>
                <p className="text-stone-500 text-sm">Code verified successfully. Enter a new secure password.</p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <input type="password" placeholder="New Password" className="w-full px-4 py-3 bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600/20 focus:border-green-600" />
                  <div className="flex gap-1 mt-2">
                    <div className="h-1 flex-1 bg-green-600 rounded"></div>
                    <div className="h-1 flex-1 bg-green-600 rounded"></div>
                    <div className="h-1 flex-1 bg-stone-200 rounded"></div>
                  </div>
                  <p className="text-[10px] text-stone-500 mt-1">Strength: <span className="font-bold text-green-700">Medium</span></p>
                </div>
                <div>
                  <input type="password" placeholder="Confirm Password" className="w-full px-4 py-3 bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600/20 focus:border-green-600" />
                </div>
              </div>

              <button 
                onClick={async () => {
                  setIsLoading(true);
                  try {
                    const newPassword = (document.querySelector('input[placeholder="New Password"]') as HTMLInputElement).value;
                    const { error } = await supabase.auth.updateUser({
                      password: newPassword
                    });
                    
                    if (error) throw error;
                    
                    setIsLoading(false);
                    alert("✓ Password Updated. Please sign in.");
                    setStep('login');
                  } catch (error: any) {
                    setIsLoading(false);
                    alert(error.message || "Failed to reset password");
                  }
                }}
                className="w-full py-3.5 bg-green-700 hover:bg-green-800 text-white font-bold rounded-xl transition-colors shadow-sm"
              >
                Reset Password
              </button>
            </div>
          )}

          {step === 'role-selection' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
              <div className="text-center mb-8">
                <div className="flex justify-center gap-1 mb-6">
                  <div className="w-8 h-1 bg-green-700 rounded-full"></div>
                  <div className="w-8 h-1 bg-stone-200 rounded-full"></div>
                  <div className="w-8 h-1 bg-stone-200 rounded-full"></div>
                  <div className="w-8 h-1 bg-stone-200 rounded-full"></div>
                </div>
                <h1 className="text-2xl font-serif text-stone-900 mb-2">What brings you to YATREN?</h1>
                <p className="text-stone-500 text-sm">Select a role to personalize your experience.</p>
              </div>
              
              <div className="space-y-3">
                {[
                  { id: 'traveler', title: '🧭 Traveler', desc: 'Plan trips, discover places, book stays and experiences.' },
                  { id: 'host', title: '🏡 Host', desc: 'Offer verified stays to travelers.' },
                  { id: 'guide', title: '🧑‍🏫 Local Guide', desc: 'Share local knowledge and experiences.' },
                  { id: 'artisan', title: '🧑‍🎨 Artisan', desc: 'Sell authentic local products and crafts.' }
                ].map(role => (
                  <button 
                    key={role.id}
                    onClick={() => setSelectedRole(role.id)}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                      selectedRole === role.id 
                        ? 'border-green-700 bg-green-50 shadow-sm' 
                        : 'border-stone-200 bg-white hover:border-green-700/50'
                    }`}
                  >
                    <h3 className={`font-bold ${selectedRole === role.id ? 'text-green-900' : 'text-stone-800'}`}>{role.title}</h3>
                    <p className={`text-sm mt-1 ${selectedRole === role.id ? 'text-green-700' : 'text-stone-500'}`}>{role.desc}</p>
                  </button>
                ))}
              </div>

              <button 
                onClick={() => setStep('traveler-onboarding')}
                disabled={!selectedRole}
                className="w-full py-3.5 mt-4 bg-green-700 hover:bg-green-800 text-white font-bold rounded-xl transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue as {selectedRole ? selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1) : 'Traveler'}
              </button>
            </div>
          )}

          {step === 'traveler-onboarding' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
              <div className="text-center mb-8">
                <div className="flex justify-center gap-1 mb-6">
                  <div className="w-8 h-1 bg-green-700 rounded-full"></div>
                  <div className="w-8 h-1 bg-green-700 rounded-full"></div>
                  <div className="w-8 h-1 bg-stone-200 rounded-full"></div>
                  <div className="w-8 h-1 bg-stone-200 rounded-full"></div>
                </div>
                <h1 className="text-2xl font-serif text-stone-900 mb-2">Tell Us About Your Travel</h1>
                <p className="text-stone-500 text-sm">We'll tailor recommendations to your interests.</p>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-stone-800 mb-3 text-sm">What do you enjoy?</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Nature', 'Waterfalls', 'Wildlife', 'Adventure', 'Culture', 'Heritage', 'Food', 'Crafts', 'Village Experiences'].map(tag => (
                      <button key={tag} className="px-3 py-1.5 border border-stone-200 rounded-full text-sm text-stone-600 hover:bg-green-50 hover:border-green-600 hover:text-green-700 transition-colors focus:bg-green-600 focus:text-white">
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h3 className="font-bold text-stone-800 mb-3 text-sm">What type of traveler are you?</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {['Solo', 'Couple', 'Family', 'Friends'].map(type => (
                      <button key={type} className="py-2 border border-stone-200 rounded-lg text-sm text-stone-600 hover:bg-stone-50 focus:border-green-600 focus:bg-green-50 focus:text-green-800 transition-colors">
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button 
                onClick={() => setStep('location-permission')}
                className="w-full py-3.5 bg-green-700 hover:bg-green-800 text-white font-bold rounded-xl transition-colors shadow-sm"
              >
                Continue
              </button>
            </div>
          )}

          {step === 'location-permission' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6 text-center">
              <div className="flex justify-center gap-1 mb-6">
                <div className="w-8 h-1 bg-green-700 rounded-full"></div>
                <div className="w-8 h-1 bg-green-700 rounded-full"></div>
                <div className="w-8 h-1 bg-green-700 rounded-full"></div>
                <div className="w-8 h-1 bg-stone-200 rounded-full"></div>
              </div>
              
              <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto text-4xl mb-4">
                📍
              </div>
              
              <h1 className="text-3xl font-serif text-stone-900 mb-2">Enable Location?</h1>
              <p className="text-stone-500 text-sm max-w-sm mx-auto">Use your location to discover nearby destinations, experiences, stays, and emergency services.</p>
              
              <div className="bg-stone-50 p-4 rounded-xl text-xs text-stone-600 text-left my-6 border border-stone-100">
                <strong>Privacy Note:</strong> We use your approximate location solely for providing recommendations. You can explore Jharkhand manually if you decline.
              </div>

              <div className="space-y-3">
                <button 
                  onClick={() => setStep('profile-setup')}
                  className="w-full py-3.5 bg-green-700 hover:bg-green-800 text-white font-bold rounded-xl transition-colors shadow-sm"
                >
                  Allow Location
                </button>
                <button 
                  onClick={() => setStep('profile-setup')}
                  className="w-full py-3.5 bg-white text-stone-500 font-bold rounded-xl transition-colors hover:bg-stone-50"
                >
                  Not Now
                </button>
              </div>
            </div>
          )}

          {step === 'profile-setup' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
              <div className="text-center mb-6">
                <div className="flex justify-center gap-1 mb-6">
                  <div className="w-8 h-1 bg-green-700 rounded-full"></div>
                  <div className="w-8 h-1 bg-green-700 rounded-full"></div>
                  <div className="w-8 h-1 bg-green-700 rounded-full"></div>
                  <div className="w-8 h-1 bg-green-700 rounded-full"></div>
                </div>
                <h1 className="text-2xl font-serif text-stone-900 mb-2">Complete Your Profile</h1>
                <p className="text-stone-500 text-sm">Add a photo and bio so others know who you are.</p>
              </div>
              
              <div className="flex flex-col items-center mb-6">
                <div className="w-24 h-24 bg-stone-100 border-2 border-dashed border-stone-300 rounded-full flex items-center justify-center text-stone-400 mb-3 cursor-pointer hover:bg-stone-50 transition-colors">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </div>
                <button className="text-sm font-medium text-green-700 hover:underline">Upload Photo</button>
              </div>

              <div className="space-y-4">
                <div>
                  <input type="text" placeholder="Display Name" className="w-full px-4 py-3 bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600/20 focus:border-green-600" />
                </div>
                <div>
                  <textarea placeholder="Short Bio (Optional)" rows={3} className="w-full px-4 py-3 bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600/20 focus:border-green-600"></textarea>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button 
                  onClick={() => setStep('complete')}
                  className="w-1/3 py-3.5 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold rounded-xl transition-colors"
                >
                  Skip
                </button>
                <button 
                  onClick={() => setStep('complete')}
                  className="flex-1 py-3.5 bg-green-700 hover:bg-green-800 text-white font-bold rounded-xl transition-colors shadow-sm"
                >
                  Finish
                </button>
              </div>
            </div>
          )}

          {step === 'complete' && (
            <div className="animate-in zoom-in-95 duration-500 space-y-6 text-center py-8">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto text-4xl mb-4 text-green-700">
                ✓
              </div>
              
              <h1 className="text-3xl font-serif text-green-950 mb-2">🎉 You're Ready to Explore</h1>
              <p className="text-stone-500 text-sm max-w-sm mx-auto mb-8">Your account is fully set up. Discover the best of Jharkhand based on your interests.</p>
              
              <div className="bg-stone-50 p-4 rounded-xl border border-stone-100 text-left mb-8 shadow-sm">
                <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">Secure Session</h3>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-700 text-white rounded-full flex items-center justify-center font-bold">U</div>
                  <div>
                    <div className="font-medium text-stone-900">User Account</div>
                    <div className="text-xs text-stone-500">Traveler Role Verified</div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <button 
                  onClick={() => onNavigate('/explore')}
                  className="w-full py-4 bg-green-700 hover:bg-green-800 text-white font-bold rounded-xl transition-colors shadow-sm text-lg"
                >
                  Explore Jharkhand
                </button>
                <button 
                  onClick={() => onNavigate('/ai-planner')}
                  className="w-full py-4 bg-white border-2 border-green-700 text-green-800 font-bold rounded-xl transition-colors text-lg"
                >
                  Plan My First Trip
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}
