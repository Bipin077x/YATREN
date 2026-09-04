import { useState, useEffect } from 'react'
import { api } from '../../lib/api'

export interface CheckoutPageProps {
  onNavigate: (href: string) => void
  id?: string
}

export function CheckoutPage({ onNavigate, id }: CheckoutPageProps) {
  // Checkout state machine: cart/booking -> delivery (if cart) -> review -> payment -> confirmation
  const [step, setStep] = useState<'cart' | 'delivery' | 'review' | 'payment' | 'confirmation'>('cart')
  
  // Cart state
  const [cartItems, setCartItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  // Booking state (if id is present)
  const [destination, setDestination] = useState<any>(null)
  const [bookingDate, setBookingDate] = useState('')
  const [guests, setGuests] = useState(1)
  const [confirmedBookingId, setConfirmedBookingId] = useState<string>('')

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        if (id) {
          // Fetch destination
          const { supabase } = await import('../../lib/supabase');
          const { data, error } = await supabase.from('Yatren').select('*').eq('id', id).single();
          if (data && !error) {
            setDestination(data);
            // Default booking date to tomorrow
            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            setBookingDate(tomorrow.toISOString().split('T')[0]);
          }
        } else {
          // Fetch real products from backend to populate the cart
          const products = await api.get<any[]>('/products');
          if (products && products.length > 0) {
            // Select up to 2 products to simulate a populated cart
            const itemsToCart = products.slice(0, 2).map(p => ({
              id: p.id,
              name: p.name,
              artisan: 'Verified Artisan', // In a full app, this comes from p.artisan.name
              region: p.district || 'Jharkhand',
              price: p.price || 650,
              qty: 1,
              inStock: p.inventory || 5,
              img: (p.media && p.media.length > 0) ? (p.media[0].url || p.media[0]) : 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop'
            }));
            setCartItems(itemsToCart);
          }
        }
      } catch (err) {
        console.error('Failed to load data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  // Form states
  const [deliveryMethod, setDeliveryMethod] = useState<'home' | 'pickup'>('home')
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card'>('upi')
  const [isProcessing, setIsProcessing] = useState(false)
  const [address, setAddress] = useState({
    name: 'Bipin Kumar',
    phone: '+91 98765 43210',
    street: '14, Circular Road, Lalpur',
    city: 'Ranchi',
    state: 'Jharkhand',
    pin: '834001'
  })

  // Calculations
  const subtotal = destination ? ((destination.entry_fee || 0) * guests) : cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0)
  const shipping = destination ? 0 : (deliveryMethod === 'home' ? 120 : 0)
  const total = subtotal + shipping

  const handleUpdateQty = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, Math.min(item.inStock, item.qty + delta))
        return { ...item, qty: newQty }
      }
      return item
    }))
  }

  const handleRemove = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id))
  }

  const handleProcessPayment = async () => {
    if (isProcessing) return
    setIsProcessing(true)
    
    try {
      const { supabase } = await import('../../lib/supabase');
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        throw new Error('You must be logged in to checkout.');
      }
      
      let insertResult;
      
      if (destination) {
        if (!bookingDate) throw new Error("Please select a booking date.");
        if (guests < 1) throw new Error("Number of guests must be at least 1.");
        
        insertResult = await supabase.from('Booking').insert({
          traveler_id: session.user.id,
          resource_type: 'DESTINATION',
          resource_id: destination.id,
          start_date: new Date(bookingDate).toISOString(),
          end_date: new Date(bookingDate).toISOString(),
          guests: guests,
          amount: total,
          status: 'CONFIRMED'
        }).select().single();
      } else {
        insertResult = await supabase.from('Booking').insert({
          traveler_id: session.user.id,
          resource_type: 'MARKETPLACE',
          resource_id: 'cart',
          start_date: new Date().toISOString(),
          end_date: new Date().toISOString(),
          guests: 1,
          amount: total,
          status: 'CONFIRMED'
        }).select().single();
      }

      if (insertResult.error) throw insertResult.error;

      if (insertResult.data) {
         setConfirmedBookingId(insertResult.data.id);
      }

      setIsProcessing(false);
      setStep('confirmation');
    } catch (error: any) {
      console.error(error);
      setIsProcessing(false);
      alert(error.message || 'Payment processing failed. Please try again.');
    }
  }

  // Checkout Steps Breadcrumb
  const CheckoutNav = () => (
    <div className="bg-white border-b border-stone-200 px-4 md:px-8 py-4 flex items-center justify-between shrink-0">
      <div className="flex gap-4 sm:gap-8 text-xs font-bold uppercase tracking-wider text-stone-400">
        <span className={step === 'cart' ? 'text-green-700' : 'text-stone-900 cursor-pointer'} onClick={() => step !== 'confirmation' && setStep('cart')}>
          {destination ? 'Booking Details' : 'Cart'}
        </span>
        <span className="hidden sm:inline">→</span>
        {!destination && (
          <>
            <span className={step === 'delivery' ? 'text-green-700' : (['review', 'payment', 'confirmation'].includes(step) ? 'text-stone-900 cursor-pointer' : '')} onClick={() => ['review', 'payment'].includes(step) && setStep('delivery')}>Delivery</span>
            <span className="hidden sm:inline">→</span>
          </>
        )}
        <span className={step === 'review' ? 'text-green-700' : (['payment', 'confirmation'].includes(step) ? 'text-stone-900 cursor-pointer' : '')} onClick={() => step === 'payment' && setStep('review')}>Review</span>
        <span className="hidden sm:inline">→</span>
        <span className={step === 'payment' ? 'text-green-700' : (step === 'confirmation' ? 'text-stone-900' : '')}>Payment</span>
      </div>
      <div className="flex items-center gap-2 text-stone-500 font-medium text-sm">
        <span className="text-xl">🔒</span>
        <span className="hidden sm:inline">Secure Checkout</span>
      </div>
    </div>
  )

  if (loading) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center">
        <div className="text-stone-500 font-bold">Loading your secure checkout...</div>
      </div>
    )
  }

  if (!destination && cartItems.length === 0 && step === 'cart') {
    return (
      <div className="min-h-screen bg-stone-50 font-sans text-stone-800 flex flex-col">
        <CheckoutNav />
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <div className="text-6xl mb-6">🛒</div>
          <h1 className="text-3xl font-serif text-stone-900 mb-2">Your Cart Is Empty</h1>
          <p className="text-stone-500 mb-8 max-w-md">Discover handcrafted products from Jharkhand artisans and communities.</p>
          <button onClick={() => onNavigate('/marketplace')} className="bg-amber-700 text-white px-8 py-3 rounded-xl font-bold hover:bg-amber-800 transition-colors">
            Explore Marketplace
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-800 pb-24 md:pb-0 flex flex-col">
      <CheckoutNav />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 w-full flex-1">
        
        {step === 'confirmation' ? (
          <div className="max-w-2xl mx-auto animate-in fade-in zoom-in-95 duration-500 pt-8">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-4xl mx-auto mb-6 shadow-sm border-4 border-white">
              🎉
            </div>
            <h1 className="text-4xl font-serif text-green-950 mb-2 text-center">Order Confirmed</h1>
            <p className="text-stone-600 font-medium mb-8 text-center text-lg">Thank you for supporting local artisans.</p>
            
            <div className="bg-white p-6 md:p-8 rounded-2xl border border-stone-200 shadow-sm mb-8 space-y-6">
              <div className="flex justify-between items-start border-b border-stone-100 pb-6">
                <div>
                  <div className="text-xs text-stone-500 font-bold uppercase tracking-wider mb-1">Booking ID</div>
                  <div className="font-mono font-bold text-stone-900 text-lg">{confirmedBookingId || 'JHK-ORD-4928B'}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-stone-500 font-bold uppercase tracking-wider mb-1">Booking Date</div>
                  <div className="font-bold text-stone-900">{new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
                </div>
              </div>

              {destination ? (
                <div>
                  <h3 className="font-bold text-stone-900 mb-3">Booking Information</h3>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    <strong>Destination:</strong> {destination.name}<br/>
                    <strong>Date:</strong> {new Date(bookingDate).toLocaleDateString()}<br/>
                    <strong>Guests:</strong> {guests} people
                  </p>
                  <div className="mt-3 text-sm font-bold text-green-700 bg-green-50 px-3 py-2 rounded-lg inline-block border border-green-200">
                    Booking Status: Confirmed
                  </div>
                </div>
              ) : (
                <div>
                  <h3 className="font-bold text-stone-900 mb-3">Delivery Information</h3>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    {address.name}<br/>
                    {address.street}<br/>
                    {address.city}, {address.state} {address.pin}<br/>
                    {address.phone}
                  </p>
                  <div className="mt-3 text-sm font-bold text-green-700 bg-green-50 px-3 py-2 rounded-lg inline-block border border-green-200">
                    Estimated Delivery: 2-4 September
                  </div>
                </div>
              )}

              <div className="border-t border-stone-100 pt-6 flex justify-between items-center">
                <span className="font-bold text-stone-900">Total Paid</span>
                <span className="font-bold text-xl text-stone-900">₹{total}</span>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl flex items-start gap-3 mb-8">
              <span className="text-xl">📧</span>
              <div>
                <div className="font-bold text-blue-900 text-sm">Confirmation Email Sent</div>
                <div className="text-xs text-blue-800 mt-1">We've sent a detailed receipt to your registered email address. You will receive tracking details once the artisans ship your items.</div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button onClick={() => onNavigate(destination ? '/profile?tab=bookings' : '/marketplace')} className="py-3 bg-amber-700 hover:bg-amber-800 text-white rounded-xl font-bold shadow-sm transition-colors text-center w-full">
                {destination ? 'View My Bookings' : 'Continue Shopping'}
              </button>
              <button onClick={() => onNavigate('/')} className="py-3 bg-white border border-stone-300 hover:bg-stone-50 text-stone-700 rounded-xl font-bold shadow-sm transition-colors text-center w-full">
                Back to Home
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            
            {/* Left Column (Main Flow) */}
            <div className="lg:w-2/3">
              
              {/* BOOKING/CART STEP */}
              {step === 'cart' && (
                <div className="animate-in fade-in duration-300">
                  
                  {destination ? (
                    <>
                      <div className="mb-6">
                        <h1 className="text-3xl font-serif text-green-950">Booking Details</h1>
                        <p className="text-stone-500 font-medium">Complete your booking for {destination.name}.</p>
                      </div>

                      <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-6">
                        <div className="flex gap-4 items-start border-b border-stone-100 pb-6">
                           <div className="w-24 h-24 bg-stone-100 rounded-xl overflow-hidden shrink-0">
                             <img src={destination.images?.[0] || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop'} className="w-full h-full object-cover" alt={destination.name} />
                           </div>
                           <div>
                             <h2 className="text-xl font-bold text-stone-900">{destination.name}</h2>
                             <p className="text-sm text-stone-500">{destination.district}</p>
                             <div className="mt-2 text-sm font-bold text-stone-900">
                               ₹{destination.entry_fee || 0} <span className="text-stone-500 font-normal">per person</span>
                             </div>
                           </div>
                        </div>

                        <div>
                          <label className="block text-sm font-bold text-stone-900 mb-2">Select Date</label>
                          <input 
                            type="date" 
                            value={bookingDate} 
                            onChange={(e) => setBookingDate(e.target.value)}
                            min={new Date().toISOString().split('T')[0]}
                            className="w-full border-2 border-stone-200 rounded-xl p-3 font-bold text-stone-700 focus:outline-none focus:border-green-600 focus:ring-4 focus:ring-green-600/10 transition-all"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-bold text-stone-900 mb-2">Number of Guests</label>
                          <div className="flex items-center gap-4">
                            <button onClick={() => setGuests(Math.max(1, guests - 1))} className="w-12 h-12 rounded-xl border-2 border-stone-200 flex items-center justify-center font-bold text-stone-500 hover:border-green-600 hover:text-green-700 transition-colors bg-stone-50 hover:bg-green-50">-</button>
                            <span className="text-xl font-bold text-stone-900 w-8 text-center">{guests}</span>
                            <button onClick={() => setGuests(guests + 1)} className="w-12 h-12 rounded-xl border-2 border-stone-200 flex items-center justify-center font-bold text-stone-500 hover:border-green-600 hover:text-green-700 transition-colors bg-stone-50 hover:bg-green-50">+</button>
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="mb-6">
                        <h1 className="text-3xl font-serif text-green-950">Your Cart</h1>
                        <p className="text-stone-500 font-medium">Review your selected local crafts.</p>
                      </div>

                      <div className="space-y-4">
                    {cartItems.map((item) => (
                      <div key={item.id} className="bg-white p-4 md:p-6 rounded-2xl border border-stone-200 shadow-sm flex flex-col sm:flex-row gap-4 sm:gap-6">
                        <div className="w-full sm:w-32 h-32 bg-stone-100 rounded-xl overflow-hidden shrink-0">
                          <img src={item.img} className="w-full h-full object-cover" alt={item.name} />
                        </div>
                        <div className="flex-1 flex flex-col">
                          <div className="flex justify-between items-start gap-4 mb-1">
                            <h3 className="font-bold text-stone-900 leading-tight">{item.name}</h3>
                            <div className="font-bold text-stone-900 whitespace-nowrap">₹{item.price}</div>
                          </div>
                          <div className="text-xs text-stone-500 mb-2">By {item.artisan} • {item.region}</div>
                          <div className="text-[10px] font-bold text-green-700 bg-green-50 px-2 py-1 rounded inline-flex self-start border border-green-200 mb-auto">
                            🟢 In Stock ({item.inStock} available)
                          </div>
                          
                          <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-4">
                            <div className="flex items-center gap-4">
                              <div className="flex items-center border border-stone-300 rounded-lg bg-stone-50">
                                <button onClick={() => handleUpdateQty(item.id, -1)} className="w-8 h-8 flex items-center justify-center text-stone-500 hover:text-stone-900 font-bold">−</button>
                                <span className="w-6 text-center font-bold text-stone-900 text-sm">{item.qty}</span>
                                <button onClick={() => handleUpdateQty(item.id, 1)} className="w-8 h-8 flex items-center justify-center text-stone-500 hover:text-stone-900 font-bold">+</button>
                              </div>
                              <button onClick={() => handleRemove(item.id)} className="text-xs font-bold text-stone-400 hover:text-red-500 underline decoration-transparent hover:decoration-red-500 transition-colors">Remove</button>
                            </div>
                            <button className="text-xs font-bold text-stone-500 hover:text-stone-900 flex items-center gap-1">♡ Save for Later</button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 bg-emerald-50 border border-emerald-100 p-4 rounded-xl flex items-start gap-3">
                    <span className="text-xl">🌿</span>
                    <div>
                      <div className="font-bold text-emerald-900 text-sm">Your Purchase Supports Local Craft</div>
                      <div className="text-xs text-emerald-800 mt-1">This purchase contributes directly to the artisan economies of Khunti and East Singhbhum.</div>
                    </div>
                  </div>
                  </>
                )}
              </div>
            )}

              {/* DELIVERY STEP */}
              {step === 'delivery' && (
                <div className="animate-in fade-in slide-in-from-right duration-300">
                  <div className="mb-6">
                    <h1 className="text-3xl font-serif text-green-950">Delivery Details</h1>
                    <p className="text-stone-500 font-medium">Where should we send your order?</p>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
                      <h3 className="font-bold text-stone-900 mb-4 text-lg">Delivery Method</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <label className={`border-2 rounded-xl p-4 cursor-pointer flex flex-col gap-1 transition-colors ${deliveryMethod === 'home' ? 'border-green-600 bg-green-50' : 'border-stone-200 hover:border-stone-300'}`}>
                          <div className="flex justify-between items-start">
                            <div className="flex items-center gap-2">
                              <input type="radio" name="delivery" checked={deliveryMethod === 'home'} onChange={() => setDeliveryMethod('home')} className="text-green-600" />
                              <span className="font-bold text-stone-900">🚚 Home Delivery</span>
                            </div>
                            <span className="font-bold text-stone-900">₹120</span>
                          </div>
                          <span className="text-xs text-stone-600 ml-6">Delivered in 4-6 days across India</span>
                        </label>
                        <label className={`border-2 rounded-xl p-4 cursor-pointer flex flex-col gap-1 transition-colors ${deliveryMethod === 'pickup' ? 'border-green-600 bg-green-50' : 'border-stone-200 hover:border-stone-300'}`}>
                          <div className="flex justify-between items-start">
                            <div className="flex items-center gap-2">
                              <input type="radio" name="delivery" checked={deliveryMethod === 'pickup'} onChange={() => setDeliveryMethod('pickup')} className="text-green-600" />
                              <span className="font-bold text-stone-900">📍 Local Pickup</span>
                            </div>
                            <span className="font-bold text-green-700">Free</span>
                          </div>
                          <span className="text-xs text-stone-600 ml-6">Pickup directly from Ranchi center</span>
                        </label>
                      </div>
                    </div>

                    {deliveryMethod === 'home' && (
                      <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm animate-in fade-in slide-in-from-top-2 duration-300">
                        <div className="flex justify-between items-center mb-4">
                          <h3 className="font-bold text-stone-900 text-lg">Shipping Address</h3>
                          <button className="text-xs font-bold text-green-700 border border-green-200 px-3 py-1.5 rounded-lg hover:bg-green-50">+ New</button>
                        </div>
                        
                        <div className="border-2 border-green-600 bg-green-50 rounded-xl p-4 relative">
                          <div className="absolute top-4 right-4 bg-white px-2 py-1 rounded text-[10px] font-bold text-stone-500 shadow-sm">Home</div>
                          <p className="text-sm font-medium text-stone-900 leading-relaxed">
                            <strong>{address.name}</strong> ({address.phone})<br/>
                            {address.street}<br/>
                            {address.city}, {address.state} {address.pin}
                          </p>
                          <div className="mt-3 pt-3 border-t border-green-200 flex items-center gap-4">
                            <button className="text-xs font-bold text-green-800 hover:underline">Edit</button>
                            <span className="text-xs text-stone-400">|</span>
                            <div className="text-xs font-bold text-green-700 flex items-center gap-1">✓ Delivery Available</div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* REVIEW STEP */}
              {step === 'review' && (
                <div className="animate-in fade-in slide-in-from-right duration-300">
                  <div className="mb-6 flex justify-between items-end">
                    <div>
                      <h1 className="text-3xl font-serif text-green-950">Review Your Order</h1>
                      <p className="text-stone-500 font-medium">Please confirm your details before payment.</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {/* Multi-seller grouping */}
                    <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
                      <div className="bg-stone-50 border-b border-stone-200 p-4">
                        <h3 className="font-bold text-stone-900 text-sm">Products from Khunti Artisans</h3>
                        <div className="text-xs text-stone-500">Estimated Delivery: 2-4 Days</div>
                      </div>
                      <div className="p-4 flex gap-4">
                        <img src={cartItems[0].img} className="w-16 h-16 rounded-lg object-cover bg-stone-100" alt="Basket" />
                        <div>
                          <div className="font-bold text-stone-900 text-sm">{cartItems[0].name}</div>
                          <div className="text-xs text-stone-500">Qty: {cartItems[0].qty} • ₹{cartItems[0].price} each</div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
                      <div className="bg-stone-50 border-b border-stone-200 p-4">
                        <h3 className="font-bold text-stone-900 text-sm">Products from Singhbhum Artisans</h3>
                        <div className="text-xs text-stone-500">Estimated Delivery: 4-6 Days</div>
                      </div>
                      <div className="p-4 flex gap-4">
                        <img src={cartItems[1].img} className="w-16 h-16 rounded-lg object-cover bg-stone-100" alt="Dokra" />
                        <div>
                          <div className="font-bold text-stone-900 text-sm">{cartItems[1].name}</div>
                          <div className="text-xs text-stone-500">Qty: {cartItems[1].qty} • ₹{cartItems[1].price} each</div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-stone-900 text-sm mb-2">Delivery Details</h3>
                        <p className="text-xs text-stone-600 leading-relaxed">
                          {deliveryMethod === 'home' ? (
                            <>{address.name}<br/>{address.street}, {address.city}</>
                          ) : (
                            <>Ranchi Central Pickup Point<br/>Hours: 10 AM - 6 PM</>
                          )}
                        </p>
                      </div>
                      <button onClick={() => setStep('delivery')} className="text-xs font-bold text-green-700 hover:underline">Edit</button>
                    </div>
                  </div>
                </div>
              )}

              {/* PAYMENT STEP */}
              {step === 'payment' && (
                <div className="animate-in fade-in slide-in-from-right duration-300">
                  <div className="mb-6">
                    <h1 className="text-3xl font-serif text-green-950">Payment Method</h1>
                    <p className="text-stone-500 font-medium">All transactions are secure and encrypted.</p>
                  </div>

                  <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm mb-6">
                    <div className="space-y-4">
                      <label className={`border rounded-xl p-4 cursor-pointer flex items-center justify-between transition-colors ${paymentMethod === 'upi' ? 'border-green-600 bg-green-50' : 'border-stone-200 hover:bg-stone-50'}`}>
                        <div className="flex items-center gap-3">
                          <input type="radio" checked={paymentMethod === 'upi'} onChange={() => setPaymentMethod('upi')} className="text-green-600" />
                          <span className="font-bold text-stone-900">UPI (GPay, PhonePe, Paytm)</span>
                        </div>
                        <span className="text-xl">📱</span>
                      </label>

                      {paymentMethod === 'upi' && (
                        <div className="pl-8 pr-4 py-2 animate-in fade-in slide-in-from-top-2">
                          <label className="block text-xs font-bold uppercase text-stone-500 mb-1">Enter UPI ID</label>
                          <input type="text" placeholder="username@upi" className="w-full border border-stone-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-green-500 font-bold" />
                        </div>
                      )}

                      <label className={`border rounded-xl p-4 cursor-pointer flex items-center justify-between transition-colors ${paymentMethod === 'card' ? 'border-green-600 bg-green-50' : 'border-stone-200 hover:bg-stone-50'}`}>
                        <div className="flex items-center gap-3">
                          <input type="radio" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} className="text-green-600" />
                          <span className="font-bold text-stone-900">Credit / Debit Card</span>
                        </div>
                        <span className="text-xl">💳</span>
                      </label>
                      
                      {paymentMethod === 'card' && (
                        <div className="pl-8 pr-4 py-2 space-y-4 animate-in fade-in slide-in-from-top-2">
                          <div>
                            <label className="block text-xs font-bold uppercase text-stone-500 mb-1">Card Number</label>
                            <input type="text" placeholder="XXXX XXXX XXXX XXXX" className="w-full border border-stone-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-green-500 font-mono" />
                          </div>
                          <div className="flex gap-4">
                            <div className="flex-1">
                              <label className="block text-xs font-bold uppercase text-stone-500 mb-1">Expiry</label>
                              <input type="text" placeholder="MM/YY" className="w-full border border-stone-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-green-500 font-mono" />
                            </div>
                            <div className="flex-1">
                              <label className="block text-xs font-bold uppercase text-stone-500 mb-1">CVV</label>
                              <input type="password" placeholder="•••" className="w-full border border-stone-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-green-500 font-mono" />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl flex items-start gap-3">
                    <span className="text-xl">🔒</span>
                    <div>
                      <div className="font-bold text-blue-900 text-sm">Secure Payment</div>
                      <div className="text-xs text-blue-800 mt-1">Your payment information is encrypted and processed securely by our certified payment partners. We do not store your raw card details.</div>
                    </div>
                  </div>

                </div>
              )}
            </div>

            {/* Right Column (Sticky Summary) */}
            <div className="lg:w-1/3">
              <div className="sticky top-[100px] bg-white rounded-2xl border border-stone-200 shadow-xl overflow-hidden">
                <div className="p-6 border-b border-stone-100">
                  <h2 className="text-xl font-serif text-stone-900">Order Summary</h2>
                </div>
                
                <div className="p-6 space-y-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-stone-600">
                      {destination ? `Guests (${guests})` : `Subtotal (${cartItems.reduce((acc, i) => acc + i.qty, 0)} items)`}
                    </span>
                    <span className="font-bold text-stone-900">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-stone-600">{destination ? 'Platform Fee' : 'Shipping'}</span>
                    <span className="font-bold text-stone-900">{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-stone-600">Taxes</span>
                    <span className="text-stone-400 text-xs">(Included in price)</span>
                  </div>
                  
                  {step === 'cart' && (
                    <div className="pt-2">
                      <div className="text-xs font-bold uppercase text-stone-500 mb-2">Have a Promo Code?</div>
                      <div className="flex gap-2">
                        <input type="text" placeholder="Enter code" className="flex-1 border border-stone-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-green-500 uppercase font-bold" />
                        <button className="bg-stone-100 border border-stone-300 text-stone-700 px-4 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-stone-200 transition-colors">Apply</button>
                      </div>
                    </div>
                  )}

                  <div className="border-t border-stone-200 pt-4 mt-2 flex justify-between items-end">
                    <span className="text-lg font-bold text-stone-900">Total</span>
                    <div className="text-right">
                      <span className="text-2xl font-bold text-stone-900">₹{total}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-stone-50 border-t border-stone-200 space-y-4">
                  {step === 'cart' && (
                    <button onClick={() => setStep(destination ? 'payment' : 'delivery')} className="w-full bg-amber-700 hover:bg-amber-800 text-white rounded-xl py-4 font-bold text-lg shadow-sm transition-colors">
                      {destination ? 'Continue to Payment' : 'Checkout'}
                    </button>
                  )}
                  {step === 'delivery' && (
                    <button onClick={() => setStep('review')} className="w-full bg-amber-700 hover:bg-amber-800 text-white rounded-xl py-4 font-bold text-lg shadow-sm transition-colors">
                      Continue to Review
                    </button>
                  )}
                  {step === 'review' && (
                    <button onClick={() => setStep('payment')} className="w-full bg-amber-700 hover:bg-amber-800 text-white rounded-xl py-4 font-bold text-lg shadow-sm transition-colors">
                      Continue to Payment
                    </button>
                  )}
                  {step === 'payment' && (
                    <>
                      <div className="flex items-start gap-2 mb-4">
                        <input type="checkbox" className="mt-0.5 border-stone-300 text-green-600 rounded" />
                        <label className="text-[10px] text-stone-500 leading-tight">
                          {destination ? 'I agree to the booking policies and cancellation terms.' : 'I agree to the marketplace terms, seller policies, and return policy.'}
                        </label>
                      </div>
                      <button 
                        onClick={handleProcessPayment} 
                        disabled={isProcessing}
                        className={`w-full rounded-xl py-4 font-bold text-lg shadow-sm transition-colors flex items-center justify-center gap-2 ${isProcessing ? 'bg-amber-800 text-white/80 cursor-wait' : 'bg-green-700 hover:bg-green-800 text-white'}`}
                      >
                        {isProcessing ? (
                          <><span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span> Processing...</>
                        ) : (
                          `Pay Securely ₹${total}`
                        )}
                      </button>
                    </>
                  )}

                  <div className="text-center text-xs text-stone-400 font-medium pt-2">
                    Returns accepted within 7 days.<br/>Policies apply.
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

      </main>

      {/* Mobile Sticky Action Bar */}
      {step !== 'confirmation' && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 p-4 pb-safe z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] flex items-center justify-between gap-4">
          <div>
            <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-0.5">Total</div>
            <div className="font-bold text-stone-900 text-lg">₹{total}</div>
          </div>
          {step === 'cart' && <button onClick={() => setStep('delivery')} className="bg-amber-700 text-white px-8 py-3 rounded-xl font-bold shadow-sm">Checkout</button>}
          {step === 'delivery' && <button onClick={() => setStep('review')} className="bg-amber-700 text-white px-8 py-3 rounded-xl font-bold shadow-sm">Review</button>}
          {step === 'review' && <button onClick={() => setStep('payment')} className="bg-amber-700 text-white px-8 py-3 rounded-xl font-bold shadow-sm">Payment</button>}
          {step === 'payment' && (
            <button onClick={handleProcessPayment} disabled={isProcessing} className="bg-green-700 text-white px-8 py-3 rounded-xl font-bold shadow-sm flex items-center gap-2">
              {isProcessing ? 'Processing...' : 'Pay securely'}
            </button>
          )}
        </div>
      )}
    </div>
  )
}
