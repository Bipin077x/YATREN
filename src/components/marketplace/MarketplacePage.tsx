import { useState, useEffect } from 'react';
import { api } from '../../lib/api';
import { Reveal } from '../ui/Reveal';

export interface MarketplacePageProps {
  onNavigate: (href: string) => void
}

export function MarketplacePage({ onNavigate }: MarketplacePageProps) {
  const [mapMode, setMapMode] = useState<'list' | 'map'>('list')
  const [searchLocation, setSearchLocation] = useState('')
  const [cartCount, setCartCount] = useState(0)
  
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)



  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await api.get('/products');
        setProducts(data);
      } catch (err) {
        console.error('Failed to load products:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);
  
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
          <button className="text-green-700 font-bold">Marketplace</button>
        </nav>
      </div>
      <div className="flex items-center gap-4 md:gap-6">
        <button className="hidden md:block text-stone-500 hover:text-stone-800 font-medium text-sm">My Trips</button>
        <button className="hidden md:block text-stone-500 hover:text-stone-800 font-medium text-sm">Saved</button>
        <button className="relative p-2 text-stone-600 hover:bg-stone-100 rounded-full flex items-center justify-center">
          🛒
          {cartCount > 0 && <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full">{cartCount}</span>}
        </button>
        <button className="relative p-2 text-stone-600 hover:bg-stone-100 rounded-full" onClick={() => onNavigate('/notifications')}>🔔</button>
        <div className="w-8 h-8 md:w-10 md:h-10 bg-green-700 text-white rounded-full flex items-center justify-center font-bold shadow-sm cursor-pointer" onClick={() => onNavigate('/profile')}>B</div>
      </div>
    </header>
  )

  const handleAddToCart = () => {
    setCartCount(prev => prev + 1)
  }

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-800 pb-24 md:pb-0 flex flex-col">
      <TopNav />

      {/* Hero Section */}
      <section className="relative bg-stone-900 overflow-hidden shrink-0">
        <img src="https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?q=80&w=2000&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60" alt="Local Artisan" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/60 to-transparent"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
          <h1 className="text-4xl md:text-6xl font-serif text-white mb-6">Take a Piece of Jharkhand Home</h1>
          <p className="text-lg md:text-xl text-stone-300 font-medium max-w-3xl mx-auto mb-10">Discover handcrafted products made by local artisans and communities across Jharkhand.</p>
          
          <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg max-w-3xl mx-auto bg-white rounded-2xl p-2 md:p-3 flex flex-col md:flex-row shadow-2xl items-center gap-2">
            <div className="flex-1 w-full flex items-center px-4 py-2">
              <span className="text-2xl mr-3">🔍</span>
              <input type="text" placeholder="Search products, crafts, artisans..." className="w-full bg-transparent focus:outline-none text-stone-900 font-medium placeholder-stone-400" />
            </div>
            <div className="hidden md:block w-px h-10 bg-stone-200"></div>
            <div className="flex-1 w-full flex items-center px-4 py-2 border-t md:border-t-0 border-stone-200">
              <span className="text-xl mr-3 text-stone-400">📍</span>
              <input type="text" placeholder="Shop by Region (e.g. Khunti)" className="w-full bg-transparent focus:outline-none text-stone-900 font-medium placeholder-stone-400" value={searchLocation} onChange={(e) => setSearchLocation(e.target.value)} />
              <button className="text-stone-400 hover:text-green-700" title="Use My Location">◎</button>
            </div>
            <button className="w-full md:w-auto bg-green-700 hover:bg-green-800 text-white font-bold py-3 md:py-4 px-8 rounded-xl transition-colors shrink-0">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Quick Categories */}
      <div className="bg-white border-b border-stone-200 overflow-x-auto hide-scrollbar sticky top-[72px] md:top-[73px] z-40 shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex gap-6 md:gap-10">
          {[
            { icon: '🎋', label: 'Bamboo Crafts' },
            { icon: '🔥', label: 'Dokra / Metal' },
            { icon: '🎨', label: 'Traditional Art' },
            { icon: '🧵', label: 'Textiles' },
            { icon: '🪵', label: 'Woodcraft' },
            { icon: '💍', label: 'Jewellery' },
            { icon: '🏺', label: 'Home Decor' },
            { icon: '🎁', label: 'Gifts' }
          ].map(c => (
            <button key={c.label} className="flex flex-col items-center gap-2 group shrink-0 min-w-[64px]">
              <div className="w-12 h-12 rounded-full bg-stone-50 flex items-center justify-center text-2xl group-hover:bg-green-100 group-hover:text-green-800 transition-colors border border-stone-200 group-hover:border-green-300 shadow-sm">
                {c.icon}
              </div>
              <span className="text-xs font-bold text-stone-600 group-hover:text-green-800 whitespace-nowrap">{c.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1 flex flex-col">
        
        {/* Results Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8 shrink-0">
          <div>
            <h2 className="text-3xl font-serif text-green-950">{products.length} Products</h2>
            <p className="text-stone-500 font-medium mt-1">From Verified Local Sellers</p>
          </div>
          
          <div className="flex items-center gap-3 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0 hide-scrollbar">
            {/* View Toggle */}
            <div className="bg-stone-200 p-1 rounded-lg flex shrink-0">
              <button onClick={() => setMapMode('list')} className={`px-4 py-1.5 rounded-md text-sm font-bold transition-colors ${mapMode === 'list' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600 hover:text-stone-900'}`}>Grid</button>
              <button onClick={() => setMapMode('map')} className={`px-4 py-1.5 rounded-md text-sm font-bold transition-colors flex items-center gap-1 ${mapMode === 'map' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600 hover:text-stone-900'}`}>Map 🗺️</button>
            </div>
            
            {/* Sort */}
            <select className="bg-white border border-stone-300 text-stone-700 text-sm font-bold rounded-lg px-4 py-2 focus:ring-green-500 focus:border-green-500 shrink-0">
              <option>Recommended</option>
              <option>Popular</option>
              <option>Newest</option>
              <option>Price: Low to High</option>
              <option>Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Main Content Layout */}
        <div className="flex flex-col lg:flex-row gap-8 flex-1">
          
          {/* Filters Sidebar */}
          <aside className="w-full lg:w-64 shrink-0 hidden lg:block">
            <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sticky top-[180px] space-y-8 bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-stone-900">Filters</h3>
                <button className="text-xs text-green-700 font-bold hover:underline">Clear all</button>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">✓ Authenticity</h4>
                <div className="space-y-2">
                  {['Verified Product', 'Verified Artisan', 'Community Verified'].map(l => (
                    <label key={l} className="flex items-center gap-3 text-sm text-stone-700 cursor-pointer group">
                      <input type="checkbox" className="rounded border-stone-300 text-green-600 focus:ring-green-500" />
                      <span className="group-hover:text-green-700 font-medium">{l}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-stone-100">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">Price</h4>
                <div className="space-y-2">
                  {['Under ₹500', '₹500–₹1,000', '₹1,000–₹2,500', '₹2,500+'].map(l => (
                    <label key={l} className="flex items-center gap-3 text-sm text-stone-700 cursor-pointer group">
                      <input type="checkbox" className="rounded border-stone-300 text-green-600 focus:ring-green-500" />
                      <span className="group-hover:text-green-700">{l}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-stone-100">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">🌿 Sustainability</h4>
                <div className="space-y-2">
                  {['Locally Made', 'Natural Materials', 'Recycled Materials', 'Community Produced'].map(l => (
                    <label key={l} className="flex items-center gap-3 text-sm text-stone-700 cursor-pointer group">
                      <input type="checkbox" className="rounded border-stone-300 text-green-600 focus:ring-green-500" />
                      <span className="group-hover:text-green-700">{l}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-stone-100">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">Availability</h4>
                <div className="space-y-2">
                  {['In Stock', 'Made to Order', 'Pre-Order'].map(l => (
                    <label key={l} className="flex items-center gap-3 text-sm text-stone-700 cursor-pointer group">
                      <input type="checkbox" className="rounded border-stone-300 text-green-600 focus:ring-green-500" />
                      <span className="group-hover:text-green-700">{l}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Results Area */}
          <div className="flex-1">
            
            {/* AI Recommendation Banner */}
            <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl mb-6 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between shadow-sm">
              <div className="flex gap-3 items-start">
                <span className="text-2xl mt-1 md:mt-0">🎁</span>
                <div>
                  <h3 className="font-bold text-blue-900 text-sm flex items-center gap-2">
                    AI Gift Ideas
                    <span className="bg-blue-200 text-blue-800 text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded font-bold">AI Recommended</span>
                  </h3>
                  <p className="text-sm text-blue-800 mt-1">Looking for a gift? Tell us who it's for and your budget, and we'll suggest authentic local crafts.</p>
                </div>
              </div>
              <button className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg text-sm font-bold text-blue-700 hover:text-blue-900 whitespace-nowrap bg-white px-4 py-2 rounded-lg border border-blue-200 shadow-sm shrink-0">Find Gifts</button>
            </div>

            {mapMode === 'list' ? (
              <>
                {/* Featured Product */}
                <div className="mb-8 bg-amber-50 rounded-2xl border border-amber-200 overflow-hidden shadow-sm flex flex-col md:flex-row group">
                  <div className="md:w-1/3 h-64 md:h-auto relative overflow-hidden shrink-0">
                    <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Artisan" />
                    <div className="absolute top-4 left-4 bg-amber-600 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded shadow-sm border border-amber-700/50">⭐ Featured Craft</div>
                  </div>
                  <div className="p-6 md:p-8 flex flex-col justify-between flex-1">
                    <div>
                      <div className="flex gap-2 mb-3 text-[10px] font-bold uppercase tracking-wider">
                        <span className="text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-1 rounded flex items-center gap-1">✓ Verified Artisan</span>
                        <span className="text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-1 rounded flex items-center gap-1">🌿 Natural Materials</span>
                      </div>
                      <h3 className="text-2xl font-serif text-amber-950 mb-2">Handcrafted Bamboo Basket</h3>
                      <p className="text-sm text-amber-900/80 mb-4 line-clamp-2">Woven using traditional techniques passed down through generations. Perfect for storage or home decor. Sourced directly from the artisan cooperative.</p>
                      
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-amber-900/60 mb-6">
                        <span className="flex items-center gap-1 font-bold text-amber-900">⭐ 4.9 (112)</span>
                        <span className="flex items-center gap-1">📍 Khunti</span>
                        <span className="flex items-center gap-1">🧑‍🎨 By Birsa Munda</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-amber-200/50">
                      <div>
                        <div className="text-2xl font-bold text-amber-950">₹650</div>
                        <div className="text-xs text-amber-800/80 font-medium flex items-center gap-1"><span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> In Stock</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <button className="w-10 h-10 rounded-full border border-amber-300 flex items-center justify-center text-amber-700 hover:bg-amber-200 transition-colors bg-white">♡</button>
                        <button onClick={handleAddToCart} className="bg-amber-700 text-white px-6 py-2.5 rounded-lg font-bold shadow-sm hover:bg-amber-800 transition-colors flex items-center gap-2 text-sm">
                          🛒 Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  
                  {loading ? (
                    <div className="col-span-full py-12 text-center text-stone-500">Loading products...</div>
                  ) : products.length === 0 ? (
                    <div className="col-span-full py-12 text-center text-stone-500">No products found.</div>
                  ) : (
                    products.map(product => (
                      <div key={product.id} className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-white rounded-xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow group flex flex-col">
                        <div className="h-56 relative overflow-hidden bg-stone-100">
                          {product.media && product.media.length > 0 ? (
                            <img src={product.media[0].url || product.media[0]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={product.name} />
                          ) : (
                            <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={product.name} />
                          )}
                          <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm text-stone-500 hover:text-red-500 flex items-center justify-center transition-colors shadow-sm">♡</button>
                        </div>
                        <div className="p-5 flex flex-col flex-1">
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-bold text-stone-900 group-hover:text-green-700 transition-colors line-clamp-1 cursor-pointer" onClick={() => onNavigate(`/marketplace/product/${product.slug || product.id}`)}>{product.name}</h3>
                          </div>
                          <p className="text-sm text-stone-500 mb-4 line-clamp-2">{product.description}</p>
                          <div className="mt-auto pt-4 border-t border-stone-100 flex items-center justify-between">
                            <div className="font-bold text-lg text-stone-900">₹{product.price || 1200}</div>
                            <button onClick={handleAddToCart} className="text-green-700 font-bold text-sm hover:bg-green-50 px-3 py-1.5 rounded-lg transition-colors border border-green-200 shadow-sm flex items-center gap-1">
                              <span>+</span> Cart
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Artisan Spotlight */}
                <div className="mt-16 mb-8">
                  <h2 className="text-3xl font-serif text-green-950 mb-6">🧑‍🎨 Meet the Makers</h2>
                  <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm flex flex-col md:flex-row">
                    <div className="md:w-1/3 h-64 md:h-auto bg-stone-200">
                      <img src="https://images.unsplash.com/photo-1542718610-a1d656d1884c?q=80&w=600&auto=format&fit=crop" className="w-full h-full object-cover" alt="Artisan Profile" />
                    </div>
                    <div className="p-8 md:w-2/3 flex flex-col justify-center">
                      <h3 className="text-2xl font-bold text-stone-900 mb-1">Rani Devi & The Bamboo Collective</h3>
                      <p className="text-stone-500 font-medium mb-4">Master Weavers • Khunti District</p>
                      <p className="text-stone-700 mb-6 leading-relaxed">Rani leads a cooperative of 15 women who harvest local bamboo and weave it into durable, beautiful homewares. By purchasing directly from them, you support traditional skills and local employment.</p>
                      <div className="flex items-center gap-4">
                        <button className="bg-stone-900 text-white px-6 py-2.5 rounded-lg font-bold shadow-sm hover:bg-green-700 transition-colors text-sm">View 12 Products</button>
                        <span className="text-xs font-bold text-stone-500 flex items-center gap-1">✓ Community Verified</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Pagination */}
                <div className="mt-12 flex justify-center gap-2">
                  <button className="w-10 h-10 rounded-lg border border-stone-300 flex items-center justify-center text-stone-400 cursor-not-allowed">←</button>
                  <button className="w-10 h-10 rounded-lg bg-green-700 text-white font-bold flex items-center justify-center">1</button>
                  <button className="w-10 h-10 rounded-lg border border-stone-300 hover:bg-stone-100 font-bold text-stone-700 flex items-center justify-center transition-colors">2</button>
                  <button className="w-10 h-10 rounded-lg border border-stone-300 hover:bg-stone-100 text-stone-700 flex items-center justify-center transition-colors">→</button>
                </div>
              </>
            ) : (
              <div className="h-[70vh] bg-stone-200 rounded-2xl relative overflow-hidden border border-stone-200 shadow-sm">
                <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2000&auto=format&fit=crop" className="w-full h-full object-cover opacity-80 mix-blend-multiply" alt="Map View" />
                <div className="absolute inset-0 bg-stone-900/5"></div>
                
                {/* Map Controls */}
                <div className="absolute top-4 right-4 flex flex-col gap-2 z-20">
                  <button className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg w-10 h-10 bg-white rounded-lg shadow-md border border-stone-200 flex items-center justify-center text-stone-700 hover:text-green-700 transition-colors font-bold text-lg">+</button>
                  <button className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg w-10 h-10 bg-white rounded-lg shadow-md border border-stone-200 flex items-center justify-center text-stone-700 hover:text-green-700 transition-colors font-bold text-lg">−</button>
                </div>

                {/* Map Filters Overlay */}
                <div className="absolute top-4 left-4 flex gap-2 overflow-x-auto hide-scrollbar">
                  {['🛍️ Shop/Market', '🏘️ Artisan Cluster'].map(f => (
                    <button key={f} className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-white/90 backdrop-blur px-4 py-2 rounded-full shadow-sm text-xs font-bold text-stone-700 whitespace-nowrap border border-stone-200 hover:bg-white">
                      {f}
                    </button>
                  ))}
                </div>

                {/* Map Markers */}
                <button className="absolute top-[40%] left-[45%] -translate-x-1/2 -translate-y-full group cursor-pointer z-10">
                  <div className="bg-amber-600 text-white px-2 py-1.5 rounded-lg shadow-lg font-bold text-xs whitespace-nowrap flex items-center gap-1 group-hover:scale-110 transition-transform origin-bottom border-2 border-white">
                    <span>🏘️</span> Khunti Craft Cluster
                  </div>
                  <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-amber-600 mx-auto relative -top-1"></div>
                  
                  {/* Hover Popup */}
                  <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-white rounded-xl shadow-xl border border-stone-200 overflow-hidden opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50">
                    <div className="p-3 text-left">
                      <div className="font-bold text-stone-900 text-sm mb-1 leading-tight">Khunti Artisan Cluster</div>
                      <div className="text-xs text-stone-500 mb-1">📍 Public Region</div>
                      <div className="text-xs text-stone-700 mt-2 font-medium">8 Artisans • 24 Products</div>
                    </div>
                  </div>
                </button>
                
                {/* Note Banner at bottom of map */}
                <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg absolute bottom-4 left-4 right-4 md:right-auto bg-white/90 backdrop-blur p-3 rounded-xl border border-stone-200 shadow-lg flex gap-3 items-start max-w-sm">
                  <span className="text-lg">🛡️</span>
                  <div className="text-xs text-stone-600">
                    <strong>Privacy Note:</strong> Map shows approximate public regions and artisan cooperatives. Private artisan residential addresses are never displayed.
                  </div>
                </div>
              </div>
            )}
            
          </div>
        </div>
      </div>
    </div>
  )
}
