import { useState, useEffect } from 'react';
import { api } from '../../lib/api';

export interface ProductDetailsPageProps {
  onNavigate: (href: string) => void
  id?: string
}

export function ProductDetailsPage({ onNavigate }: ProductDetailsPageProps) {
  const [isSaved, setIsSaved] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const [pinCode, setPinCode] = useState('')
  const [deliveryEstimate, setDeliveryEstimate] = useState<string | null>(null)
  const [cartOpen, setCartOpen] = useState(false)
  
  const [product, setProduct] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCartOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await api.get('/products');
        if (res.data && res.data.items && res.data.items.length > 0) {
          setProduct(res.data.items[0]);
        }
      } catch (err) {
        console.error('Failed to load product:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, []);
  
  // Simulated Cart State
  const [cartItems, setCartItems] = useState<{name: string, price: number, qty: number, img: string}[]>([])

  const handleAddToCart = () => {
    setCartItems(prev => [...prev, {
      name: 'Handcrafted Bamboo Storage Basket',
      price: 650,
      qty: quantity,
      img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop'
    }])
    setCartOpen(true)
  }

  const checkDelivery = () => {
    if (pinCode.length === 6) {
      setDeliveryEstimate('Estimated Delivery: 4-6 Days • ₹80 Shipping')
    } else {
      setDeliveryEstimate('Please enter a valid 6-digit PIN')
    }
  }

  const cartTotal = cartItems.reduce((sum, item) => sum + (item.price * item.qty), 0)

  // Top Nav
  const TopNav = () => (
    <header className="bg-white border-b border-stone-200 sticky top-0 z-50 px-4 md:px-8 py-4 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-4 md:gap-8">
        <div className="flex items-center gap-2 text-green-950 text-lg md:text-xl font-serif cursor-pointer" onClick={() => onNavigate('/home')}>
          <span className="text-xl md:text-2xl">🌿</span>
          <span className="hidden md:inline">YATREN</span>
        </div>
        <nav className="hidden lg:flex gap-6 text-sm font-medium text-stone-600">
          <button onClick={() => onNavigate('/home')} className="hover:text-green-700">Home</button>
          <button onClick={() => onNavigate('/explore')} className="hover:text-green-700">Explore</button>
          <button onClick={() => onNavigate('/ai-planner')} className="hover:text-green-700">Plan Trip</button>
          <button onClick={() => onNavigate('/local-experiences')} className="hover:text-green-700">Experiences</button>
          <button onClick={() => onNavigate('/eco-stays')} className="hover:text-green-700">Eco Stays</button>
          <button onClick={() => onNavigate('/marketplace')} className="text-green-700 font-bold">Marketplace</button>
        </nav>
      </div>
      <div className="flex items-center gap-4 md:gap-6">
        <button className="hidden md:block text-stone-500 hover:text-stone-800 font-medium text-sm">My Trips</button>
        <button className="hidden md:block text-stone-500 hover:text-stone-800 font-medium text-sm">Saved</button>
        <button className="relative p-2 text-stone-600 hover:bg-stone-100 rounded-full flex items-center justify-center" onClick={() => setCartOpen(true)}>
          🛒
          {cartItems.length > 0 && <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full">{cartItems.length}</span>}
        </button>
        <button className="relative p-2 text-stone-600 hover:bg-stone-100 rounded-full" onClick={() => onNavigate('/notifications')}>🔔</button>
        <div className="w-8 h-8 md:w-10 md:h-10 bg-green-700 text-white rounded-full flex items-center justify-center font-bold shadow-sm cursor-pointer" onClick={() => onNavigate('/profile')}>B</div>
      </div>
    </header>
  )

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-800 pb-24 md:pb-0 flex flex-col">
      <TopNav />

      {/* Breadcrumb */}
      <div className="bg-white border-b border-stone-200 py-3 px-4 sm:px-6 lg:px-8 text-xs text-stone-500 font-medium overflow-x-auto whitespace-nowrap hide-scrollbar shrink-0">
        <div className="max-w-7xl mx-auto flex items-center gap-2">
          <button onClick={() => onNavigate('/marketplace')} className="hover:text-stone-900 transition-colors">Marketplace</button>
          <span>→</span>
          <button className="hover:text-stone-900 transition-colors">Products</button>
          <span>→</span>
          <span className="text-stone-900 font-bold">{product?.name || 'Loading...'}</span>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 w-full flex-1">
        
        {/* Product Hero Layout */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          
          {/* Left Column (Gallery) */}
          <div className="lg:w-3/5 space-y-4">
            <div className="aspect-square sm:aspect-[4/3] bg-stone-200 rounded-2xl overflow-hidden relative shadow-sm border border-stone-200 group">
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1200&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Bamboo Basket Main" />
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="bg-emerald-100/90 backdrop-blur text-emerald-800 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded shadow-sm border border-emerald-200/50">✓ Verified Product</span>
              </div>
            </div>
            
            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-4">
              <button className="aspect-square bg-stone-200 rounded-xl overflow-hidden border-2 border-green-600 shadow-sm">
                <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300&auto=format&fit=crop" className="w-full h-full object-cover" alt="Thumb 1" />
              </button>
              <button className="aspect-square bg-stone-200 rounded-xl overflow-hidden border border-stone-200 hover:border-green-400 transition-colors opacity-70 hover:opacity-100">
                <img src="https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?q=80&w=300&auto=format&fit=crop" className="w-full h-full object-cover" alt="Thumb 2" />
              </button>
              <button className="aspect-square bg-stone-200 rounded-xl overflow-hidden border border-stone-200 hover:border-green-400 transition-colors opacity-70 hover:opacity-100">
                <img src="https://images.unsplash.com/photo-1606491956689-2ea866880c84?q=80&w=300&auto=format&fit=crop" className="w-full h-full object-cover" alt="Thumb 3" />
              </button>
              <button className="aspect-square bg-stone-200 rounded-xl overflow-hidden border border-stone-200 hover:border-green-400 transition-colors flex items-center justify-center bg-stone-100 text-stone-600 font-bold text-sm">
                +3 Photos
              </button>
            </div>
          </div>

          {/* Right Column (Info & Purchase) */}
          <div className="lg:w-2/5">
            <div className="sticky top-[100px] space-y-8">
              
              {/* Product Header */}
              <div>
                <h1 className="text-3xl md:text-4xl font-serif text-amber-950 mb-2 leading-tight">{product ? product.name : 'Handcrafted Bamboo Storage Basket'}</h1>
                <p className="text-stone-500 font-medium mb-4">{product ? product.description : 'Handmade bamboo craft from Jharkhand'}</p>
                <div className="flex items-center gap-4 text-sm text-stone-700">
                  <span className="flex items-center gap-1 font-bold text-stone-900">⭐ 4.8</span>
                  <span className="underline decoration-stone-300">96 reviews</span>
                  <span className="flex items-center gap-1 font-bold text-green-700 bg-green-50 px-2 py-0.5 rounded text-xs"><span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> {product?.stock_quantity > 0 ? 'In Stock' : 'Out of Stock'}</span>
                </div>
              </div>

              {/* Price */}
              <div className="border-t border-b border-stone-200 py-6">
                <div className="flex items-end gap-3 mb-1">
                  <span className="text-4xl font-bold text-stone-900">₹{product ? product.price : 650}</span>
                  <span className="text-xl text-stone-400 line-through mb-1">₹{product ? product.compare_at_price : 800}</span>
                  {product?.compare_at_price > product?.price && (
                    <span className="text-sm font-bold text-red-600 mb-1.5">
                      {Math.round(((product.compare_at_price - product.price) / product.compare_at_price) * 100)}% OFF
                    </span>
                  )}
                </div>
                <div className="text-xs text-stone-500">Includes all taxes. Shipping calculated at checkout.</div>
              </div>

              {/* Buy Actions */}
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-1/3 flex items-center justify-between border border-stone-300 rounded-xl px-2 py-3 bg-white">
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-8 h-8 rounded text-stone-500 hover:bg-stone-100 font-bold">−</button>
                    <span className="font-bold text-stone-900">{quantity}</span>
                    <button onClick={() => setQuantity(Math.min(10, quantity + 1))} className="w-8 h-8 rounded text-stone-500 hover:bg-stone-100 font-bold">+</button>
                  </div>
                  <button onClick={handleAddToCart} className="flex-1 bg-amber-700 hover:bg-amber-800 text-white rounded-xl font-bold text-lg shadow-sm transition-colors flex items-center justify-center gap-2">
                    Add to Cart
                  </button>
                  <button onClick={() => setIsSaved(!isSaved)} className={`w-14 rounded-xl border flex items-center justify-center transition-colors text-2xl shadow-sm ${isSaved ? 'bg-white text-red-500 border-red-200' : 'bg-white text-stone-400 border-stone-300 hover:bg-stone-50'}`}>
                    {isSaved ? '♥' : '♡'}
                  </button>
                </div>
                <button className="w-full bg-green-950 hover:bg-green-900 text-white rounded-xl py-4 font-bold text-lg shadow-sm transition-colors">
                  Buy Now
                </button>
              </div>

              {/* Delivery Check */}
              <div className="bg-stone-50 rounded-xl p-5 border border-stone-200">
                <h3 className="font-bold text-stone-900 mb-3 flex items-center gap-2"><span>🚚</span> Delivery Options</h3>
                <div className="flex gap-2 mb-2">
                  <input 
                    type="text" 
                    placeholder="Enter PIN Code" 
                    className="flex-1 border border-stone-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-green-500 font-medium"
                    value={pinCode}
                    onChange={(e) => setPinCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  />
                  <button onClick={checkDelivery} className="bg-white border border-stone-300 text-stone-700 px-4 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-stone-50">Check</button>
                </div>
                {deliveryEstimate && (
                  <div className={`text-xs font-bold mt-2 ${deliveryEstimate.includes('Estimated') ? 'text-green-700' : 'text-red-500'}`}>
                    {deliveryEstimate}
                  </div>
                )}
                <div className="mt-4 space-y-2 text-xs text-stone-600">
                  <div className="flex justify-between">
                    <span>Cash on Delivery</span>
                    <span className="font-bold text-stone-900">Available</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Local Pickup (Ranchi)</span>
                    <span className="font-bold text-green-700">Free</span>
                  </div>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 gap-4 text-xs font-bold text-stone-700">
                <div className="flex flex-col items-center gap-1 text-center bg-white p-3 rounded-xl border border-stone-200 shadow-sm">
                  <span className="text-xl mb-1 text-amber-700">🏺</span>
                  Verified Authenticity
                </div>
                <div className="flex flex-col items-center gap-1 text-center bg-white p-3 rounded-xl border border-stone-200 shadow-sm">
                  <span className="text-xl mb-1 text-green-700">🛡️</span>
                  Secure Checkout
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Sections Layout */}
        <div className="flex flex-col lg:flex-row gap-12 mt-16 pt-16 border-t border-stone-200">
          
          {/* Main Content Details */}
          <div className="lg:w-2/3 space-y-16">
            
            {/* Story & Artisan */}
            <section>
              <h2 className="text-2xl font-serif text-green-950 mb-6">🧑‍🎨 Meet the Artisan</h2>
              <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm">
                <div className="p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start">
                  <img src="https://images.unsplash.com/photo-1542718610-a1d656d1884c?q=80&w=200&auto=format&fit=crop" className="w-24 h-24 rounded-full object-cover border-4 border-stone-100 shadow-sm shrink-0" alt="Artisan" />
                  <div>
                    <h3 className="font-bold text-xl text-stone-900 mb-1">Rani Devi & The Bamboo Collective</h3>
                    <p className="text-sm text-stone-500 font-medium mb-3">Khunti District • Speaks Hindi, Sadri</p>
                    <div className="flex gap-2 text-[10px] font-bold text-emerald-800 uppercase tracking-wider mb-4">
                      <span className="bg-emerald-50 px-2 py-1 rounded border border-emerald-200 flex items-center gap-1">✓ Identity Verified</span>
                      <span className="bg-emerald-50 px-2 py-1 rounded border border-emerald-200 flex items-center gap-1">✓ Seller Verified</span>
                    </div>
                    <p className="text-sm text-stone-700 leading-relaxed mb-4">
                      Rani leads a cooperative of 15 women who harvest local bamboo and weave it into durable, beautiful homewares. By purchasing directly from them, you support traditional skills and local employment.
                    </p>
                    <button className="text-sm font-bold text-green-700 hover:underline">View Artisan Store (12 Products)</button>
                  </div>
                </div>
                <div className="bg-emerald-50 p-4 border-t border-emerald-100 flex items-start gap-3">
                  <span className="text-xl">🌿</span>
                  <div>
                    <div className="font-bold text-emerald-900 text-sm">Support Local Makers</div>
                    <div className="text-xs text-emerald-800 mt-1">This purchase directly supports local artisan commerce in the Khunti region. Seller receives 95% of the product price.</div>
                  </div>
                </div>
              </div>
            </section>

            {/* Product Summary & Specs */}
            <section>
              <h2 className="text-2xl font-serif text-green-950 mb-6">About This Product</h2>
              <p className="text-stone-700 leading-relaxed mb-8">
                Woven using traditional techniques passed down through generations in the Chotanagpur plateau. The natural bamboo is harvested sustainably, treated without chemicals, and tightly woven to create a sturdy basket perfect for storing blankets, toys, or as a decorative planter.
              </p>
              
              <div className="bg-white rounded-xl border border-stone-200 overflow-hidden shadow-sm">
                <table className="w-full text-sm text-left">
                  <tbody className="divide-y divide-stone-200">
                    <tr className="hover:bg-stone-50 transition-colors">
                      <th className="py-3 px-4 font-bold text-stone-900 w-1/3 bg-stone-50">Material</th>
                      <td className="py-3 px-4 text-stone-700">100% Local Bamboo</td>
                    </tr>
                    <tr className="hover:bg-stone-50 transition-colors">
                      <th className="py-3 px-4 font-bold text-stone-900 w-1/3 bg-stone-50">Craft</th>
                      <td className="py-3 px-4 text-stone-700">Hand-woven Cane & Bamboo</td>
                    </tr>
                    <tr className="hover:bg-stone-50 transition-colors">
                      <th className="py-3 px-4 font-bold text-stone-900 w-1/3 bg-stone-50">Dimensions</th>
                      <td className="py-3 px-4 text-stone-700">14" Diameter x 12" Height</td>
                    </tr>
                    <tr className="hover:bg-stone-50 transition-colors">
                      <th className="py-3 px-4 font-bold text-stone-900 w-1/3 bg-stone-50">Origin</th>
                      <td className="py-3 px-4 text-stone-700">Khunti, Jharkhand</td>
                    </tr>
                    <tr className="hover:bg-stone-50 transition-colors">
                      <th className="py-3 px-4 font-bold text-stone-900 w-1/3 bg-stone-50">Product Care</th>
                      <td className="py-3 px-4 text-stone-700">Keep dry. Wipe with soft cloth. Avoid prolonged moisture.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Craft Process */}
            <section>
              <h2 className="text-2xl font-serif text-green-950 mb-6">The Crafting Process</h2>
              <div className="relative border-l-2 border-amber-200 ml-3 space-y-8 pb-4">
                <div className="relative pl-8">
                  <div className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-white border-4 border-amber-500 shadow-sm"></div>
                  <h4 className="font-bold text-stone-900 mb-1">1. Material Sourcing</h4>
                  <p className="text-sm text-stone-600">Local bamboo is sustainably harvested from community forests.</p>
                </div>
                <div className="relative pl-8">
                  <div className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-white border-4 border-amber-500 shadow-sm"></div>
                  <h4 className="font-bold text-stone-900 mb-1">2. Splitting & Treatment</h4>
                  <p className="text-sm text-stone-600">Bamboo is split by hand and sun-dried for durability without chemical treatments.</p>
                </div>
                <div className="relative pl-8">
                  <div className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-white border-4 border-amber-500 shadow-sm"></div>
                  <h4 className="font-bold text-stone-900 mb-1">3. Hand Weaving</h4>
                  <p className="text-sm text-stone-600">Takes approximately 1-2 days to weave a single basket tightly.</p>
                </div>
              </div>
            </section>

            {/* Reviews */}
            <section>
              <div className="flex justify-between items-end mb-6">
                <div>
                  <h2 className="text-2xl font-serif text-green-950 mb-1">⭐ Customer Reviews</h2>
                  <div className="flex items-center gap-2">
                    <span className="text-3xl font-bold text-stone-900">4.8</span>
                    <div className="text-sm text-stone-500">based on 96 verified purchases</div>
                  </div>
                </div>
              </div>
              
              {/* AI Summary */}
              <div className="bg-blue-50 border border-blue-200 p-5 rounded-xl mb-8 flex gap-4 items-start shadow-sm">
                <span className="text-2xl">🤖</span>
                <div>
                  <h4 className="font-bold text-blue-900 text-sm flex items-center gap-2 mb-2">
                    What Buyers Say
                    <span className="bg-white/50 text-blue-800 text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded font-bold border border-blue-200">AI Summary</span>
                  </h4>
                  <div className="text-sm text-blue-900 space-y-1.5">
                    <p>✓ Buyers highly praise the <strong>craft quality</strong> and <strong>handmade finish</strong>.</p>
                    <p>✓ Frequently mentioned as a perfect sustainable gift.</p>
                    <p>⚠️ A few users noted color varies slightly from photos due to natural material.</p>
                  </div>
                </div>
              </div>

              {/* Review List */}
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-stone-200 rounded-full flex items-center justify-center font-bold text-stone-500">S</div>
                      <div>
                        <div className="font-bold text-stone-900 text-sm">Sneha P.</div>
                        <div className="text-xs text-stone-500">August 2026 • ✓ Verified Purchase</div>
                      </div>
                    </div>
                    <div className="text-sm font-bold text-amber-500">★★★★★</div>
                  </div>
                  <p className="text-sm text-stone-700 leading-relaxed mb-4">Beautiful craftsmanship. You can really tell it's handmade and sturdy. I'm using it to store blankets in my living room and it looks very elegant. Packaging was completely plastic-free too!</p>
                  <button className="text-xs font-bold text-stone-400 hover:text-stone-700 transition-colors">Report</button>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column Policies & AI */}
          <div className="lg:w-1/3 space-y-6">
            
            {/* AI Gift Recommendation */}
            <div className="bg-gradient-to-br from-indigo-50 to-blue-50 p-5 rounded-2xl border border-indigo-100 shadow-sm">
              <h3 className="font-bold text-indigo-900 text-sm flex items-center gap-2 mb-3">
                <span>🤖</span> Is This a Good Gift?
                <span className="bg-white/50 text-indigo-800 text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded font-bold border border-indigo-200">AI Assistant</span>
              </h3>
              <p className="text-sm text-indigo-800 mb-4 leading-relaxed">
                Yes! Based on your interest in <strong>Home Decor under ₹1,000</strong>, this is an excellent choice for a housewarming gift. It’s authentic, sustainably made, and visually striking.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-white px-2 py-1 rounded text-xs font-bold text-indigo-700 border border-indigo-100 shadow-sm">🎁 Housewarming</span>
                <span className="bg-white px-2 py-1 rounded text-xs font-bold text-indigo-700 border border-indigo-100 shadow-sm">🎁 Eco-Conscious</span>
              </div>
            </div>

            {/* Policies */}
            <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm space-y-5">
              <div>
                <h4 className="font-bold text-stone-900 text-sm mb-1">Returns & Refunds</h4>
                <p className="text-xs text-stone-600">7-day return window for damaged items. Must be unused with original tags.</p>
              </div>
              <div className="border-t border-stone-100 pt-5">
                <h4 className="font-bold text-stone-900 text-sm mb-1">Order Cancellation</h4>
                <p className="text-xs text-stone-600">Cancellation allowed within 24 hours of placing the order.</p>
              </div>
              <div className="border-t border-stone-100 pt-5">
                <h4 className="font-bold text-stone-900 text-sm mb-1">Packaging</h4>
                <p className="text-xs text-stone-600">Zero plastic use. Shipped in recycled cardboard and paper filling.</p>
              </div>
            </div>

            {/* Verification Metadata */}
            <div className="bg-stone-100 p-4 rounded-xl text-xs text-stone-500 border border-stone-200">
              <h4 className="font-bold text-stone-700 mb-2 uppercase tracking-wider">✓ Authenticity Info</h4>
              <div className="space-y-1 font-medium">
                <p>Seller: Platform Verified</p>
                <p>Product Origin: Platform Verified</p>
                <p>Last Updated: Aug 24, 2026</p>
              </div>
              <button className="mt-3 text-stone-500 hover:text-stone-800 font-bold hover:underline transition-colors">Report Product</button>
            </div>
          </div>
        </div>

        {/* Explore Region */}
        <section className="mt-16 pt-16 border-t border-stone-200 pb-8">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between bg-stone-900 text-white p-8 rounded-2xl relative overflow-hidden shadow-xl">
            <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay" alt="Map" />
            <div className="relative z-10 md:w-2/3">
              <h2 className="text-2xl md:text-3xl font-serif mb-2">Planning a Trip?</h2>
              <p className="text-stone-300">Explore destinations, eco stays, and experiences near Khunti.</p>
            </div>
            <div className="relative z-10 md:w-1/3 flex flex-col sm:flex-row gap-3 w-full justify-end">
              <button className="bg-white text-stone-900 px-6 py-3 rounded-xl font-bold hover:bg-stone-100 transition-colors shadow-sm">Explore Region</button>
              <button className="bg-stone-800 border border-stone-700 px-6 py-3 rounded-xl font-bold hover:bg-stone-700 transition-colors">+ Add to Trip</button>
            </div>
          </div>
        </section>

      </main>

      {/* Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-[100] flex animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-stone-900/40 backdrop-blur-sm" onClick={() => setCartOpen(false)}></div>
          <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-300 border-l border-stone-200">
            <div className="p-4 border-b border-stone-200 flex justify-between items-center bg-stone-50">
              <h2 className="text-lg font-bold text-stone-900 flex items-center gap-2"><span>🛒</span> Your Cart ({cartItems.length})</h2>
              <button onClick={() => setCartOpen(false)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-stone-200 font-bold text-stone-500">✕</button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4">
              {cartItems.length === 0 ? (
                <div className="text-center text-stone-500 mt-10 font-medium">Your cart is empty</div>
              ) : (
                <div className="space-y-4">
                  {cartItems.map((item, idx) => (
                    <div key={idx} className="flex gap-4 p-3 bg-white border border-stone-200 rounded-xl shadow-sm">
                      <img src={item.img} className="w-20 h-20 object-cover rounded-lg bg-stone-100" alt={item.name} />
                      <div className="flex-1">
                        <h4 className="font-bold text-sm text-stone-900 leading-tight mb-1">{item.name}</h4>
                        <div className="text-xs text-stone-500 mb-2">Qty: {item.qty}</div>
                        <div className="font-bold text-stone-900">₹{item.price * item.qty}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="p-6 border-t border-stone-200 bg-stone-50">
                <div className="flex justify-between items-center font-bold text-lg text-stone-900 mb-4">
                  <span>Subtotal</span>
                  <span>₹{cartTotal}</span>
                </div>
                <button onClick={() => { setCartOpen(false); onNavigate('/checkout'); }} className="w-full bg-amber-700 hover:bg-amber-800 text-white rounded-xl py-4 font-bold text-lg shadow-sm transition-colors">
                  View Cart & Checkout
                </button>
                <button onClick={() => setCartOpen(false)} className="w-full py-3 mt-2 text-stone-500 font-bold hover:text-stone-800 text-sm transition-colors">
                  Continue Shopping
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Sticky Buy Button */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 p-4 pb-safe z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] flex gap-4">
        <button onClick={() => setIsSaved(!isSaved)} className={`w-12 h-12 shrink-0 rounded-xl border flex items-center justify-center transition-colors text-2xl shadow-sm ${isSaved ? 'bg-white text-red-500 border-red-200' : 'bg-white text-stone-400 border-stone-300'}`}>
          {isSaved ? '♥' : '♡'}
        </button>
        <button onClick={handleAddToCart} className="flex-1 bg-amber-700 text-white font-bold rounded-xl shadow-sm text-lg">
          Add to Cart
        </button>
      </div>
    </div>
  )
}
