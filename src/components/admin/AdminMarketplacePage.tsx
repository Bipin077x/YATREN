import { useState, useEffect } from 'react';
import { api } from '../../lib/api';

export interface AdminMarketplacePageProps {
  onNavigate: (href: string) => void
}

type TabId = 'overview' | 'products' | 'categories' | 'artisans' | 'orders' | 'inventory' | 'reviews' | 'promotions' | 'analytics'

export function AdminMarketplacePage({ onNavigate }: AdminMarketplacePageProps) {
  const [activeTab, setActiveTab] = useState<TabId>('products')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [showAddProduct, setShowAddProduct] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null)
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: 500,
    stock_quantity: 10,
    destination_id: ''
  })

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/products');
      setProducts(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleCreate = async () => {
    try {
      await api.post('/admin/products', formData);
      setShowAddProduct(false);
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  }

  const handlePublish = async (id: string) => {
    try {
      await api.post(`/admin/products/${id}/publish`);
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  const handleUnpublish = async (id: string) => {
    try {
      await api.post(`/admin/products/${id}/unpublish`);
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  const TABS = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊', route: '/admin' },
    { id: 'destinations', label: 'Destinations', icon: '🗺️', route: '/admin-destinations' },
    { id: 'eco', label: 'Eco Tourism', icon: '🌿', route: '/admin-eco' },
    { id: 'culture', label: 'Culture & Heritage', icon: '🏺', route: '/admin-culture' },
    { id: 'experiences', label: 'Experiences', icon: '🏘️', route: '/admin-experiences' },
    { id: 'marketplace', label: 'Marketplace', icon: '🛍️', route: '/admin-marketplace' },
    { id: 'stays', label: 'Eco Stays', icon: '🏡', route: '/admin-eco-stays' },
  ]

  const OP_TABS = [
    { id: 'bookings', label: 'Bookings', icon: '📅', route: '/admin-bookings' },
    { id: 'users', label: 'Users', icon: '👥', route: '/admin-users' },
    { id: 'notifications', label: 'Notifications', icon: '🔔', route: '/admin-notifications' },
    { id: 'sos', label: 'SOS / Emergency', icon: '🚨', route: '/admin-sos' },
    { id: 'reviews', label: 'Reviews & Moderation', icon: '⭐', route: '/admin-reviews' },
  ]

  const ANALYTICS_TABS = [
    { id: 'analytics', label: 'Analytics', icon: '📈', route: '/admin-analytics' },
    { id: 'ai', label: 'AI Intelligence', icon: '🤖', route: '/admin-ai' },
  ]
  
  const SYS_TABS = [
    { id: 'settings', label: 'Settings', icon: '⚙️', route: '/admin-settings' },
  ]

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col md:flex-row font-sans">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed md:sticky top-0 left-0 h-screen w-64 bg-green-950 text-stone-300 flex flex-col z-50 transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'} overflow-y-auto`}>
        <div className="p-6">
          <div className="flex items-center gap-2 text-white text-xl font-serif mb-8">
            <span className="text-2xl">🌿</span>
            <span>YATREN</span>
          </div>

          <div className="space-y-6">
            <div>
              <div className="text-xs font-bold text-green-700/50 uppercase tracking-wider mb-3 px-3">MAIN</div>
              <div className="space-y-1">
                {TABS.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      onNavigate(tab.route)
                      setSidebarOpen(false)
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                      tab.id === 'marketplace'
                        ? 'bg-green-900/50 text-white font-medium'
                        : 'hover:bg-green-900/30 hover:text-white'
                    }`}
                  >
                    <span className="text-lg">{tab.icon}</span>
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-bold text-green-700/50 uppercase tracking-wider mb-3 px-3">OPERATIONS</div>
              <div className="space-y-1">
                {OP_TABS.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      onNavigate(tab.route)
                      setSidebarOpen(false)
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors hover:bg-green-900/30 hover:text-white`}
                  >
                    <span className="text-lg">{tab.icon}</span>
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-bold text-green-700/50 uppercase tracking-wider mb-3 px-3">ANALYTICS</div>
              <div className="space-y-1">
                {ANALYTICS_TABS.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      onNavigate(tab.route)
                      setSidebarOpen(false)
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors hover:bg-green-900/30 hover:text-white`}
                  >
                    <span className="text-lg">{tab.icon}</span>
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <div className="text-xs font-bold text-green-700/50 uppercase tracking-wider mb-3 px-3">SYSTEM</div>
              <div className="space-y-1">
                {SYS_TABS.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      onNavigate(tab.route)
                      setSidebarOpen(false)
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors hover:bg-green-900/30 hover:text-white`}
                  >
                    <span className="text-lg">{tab.icon}</span>
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-stone-200 p-4 md:p-6 sticky top-0 z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <button 
                className="md:hidden p-2 -ml-2 text-stone-600 hover:bg-stone-100 rounded-lg"
                onClick={() => setSidebarOpen(true)}
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <div>
                <h1 className="text-2xl font-serif text-green-950">Marketplace Management</h1>
                <p className="text-stone-500 text-sm mt-1">Manage local products, artisans, inventory, orders, and marketplace operations.</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium rounded-lg text-sm transition-colors">
                Refresh
              </button>
              <button className="px-4 py-2 border border-stone-200 hover:bg-stone-50 text-stone-700 font-medium rounded-lg text-sm transition-colors">
                Export
              </button>
              <button 
                onClick={() => setShowAddProduct(true)}
                className="px-4 py-2 bg-green-700 hover:bg-green-800 text-white font-medium rounded-lg text-sm transition-colors shadow-sm flex items-center gap-2"
              >
                <span>+</span> Add Product
              </button>
            </div>
          </div>

          {/* Nav Tabs */}
          <div className="mt-6 -mb-6 overflow-x-auto hide-scrollbar">
            <div className="flex gap-6 border-b border-stone-200 min-w-max px-2">
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'products', label: 'Products' },
                { id: 'categories', label: 'Categories' },
                { id: 'artisans', label: 'Artisans' },
                { id: 'orders', label: 'Orders' },
                { id: 'inventory', label: 'Inventory' },
                { id: 'reviews', label: 'Reviews' },
                { id: 'promotions', label: 'Promotions' },
                { id: 'analytics', label: 'Analytics' },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as TabId)}
                  className={`pb-3 text-sm font-medium transition-colors relative whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'text-green-700'
                      : 'text-stone-500 hover:text-stone-800'
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-green-700 rounded-t-full"></span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            
            {/* KPIs */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
                <span className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">🛍️ Products</span>
                <span className="text-2xl font-serif text-green-950">2,842</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
                <span className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">🎨 Active Artisans</span>
                <span className="text-2xl font-serif text-green-950">384</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
                <span className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">📦 Orders Today</span>
                <span className="text-2xl font-serif text-green-950">184</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
                <span className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">💰 Sales Today</span>
                <span className="text-2xl font-serif text-green-950">₹2.4L</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-yellow-200 bg-yellow-50/50 shadow-sm flex flex-col justify-between">
                <span className="text-yellow-700 text-xs font-medium uppercase tracking-wider mb-1">🟡 Pending Orders</span>
                <span className="text-2xl font-serif text-yellow-900">42</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-red-200 bg-red-50/50 shadow-sm flex flex-col justify-between">
                <span className="text-red-700 text-xs font-medium uppercase tracking-wider mb-1">🔴 Low Stock</span>
                <span className="text-2xl font-serif text-red-900">28</span>
              </div>
            </div>

            {/* Main Tabs Content */}
            {activeTab === 'products' && (
              <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden flex flex-col">
                {/* Search & Filters */}
                <div className="p-4 border-b border-stone-200 flex flex-col md:flex-row gap-4 items-center bg-stone-50/50">
                  <div className="relative flex-1 w-full">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400">🔍</span>
                    <input 
                      type="text" 
                      placeholder="Search products, artisans, SKU, order ID..." 
                      className="w-full pl-10 pr-4 py-2 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-green-600/20 focus:border-green-600 text-sm"
                    />
                  </div>
                  <div className="flex gap-2 w-full md:w-auto overflow-x-auto hide-scrollbar pb-2 md:pb-0">
                    <select className="px-3 py-2 bg-white border border-stone-200 rounded-lg text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-green-600/20">
                      <option>Product Status</option>
                      <option>Active</option>
                      <option>Draft</option>
                      <option>Pending Review</option>
                      <option>Rejected</option>
                      <option>Out of Stock</option>
                      <option>Archived</option>
                    </select>
                    <select className="px-3 py-2 bg-white border border-stone-200 rounded-lg text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-green-600/20">
                      <option>Category</option>
                      <option>Tribal Art</option>
                      <option>Handicrafts</option>
                      <option>Textiles</option>
                      <option>Bamboo</option>
                      <option>Woodcraft</option>
                      <option>Jewelry</option>
                      <option>Food</option>
                    </select>
                    <select className="px-3 py-2 bg-white border border-stone-200 rounded-lg text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-green-600/20">
                      <option>Artisan</option>
                    </select>
                    <select className="px-3 py-2 bg-white border border-stone-200 rounded-lg text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-green-600/20">
                      <option>Region</option>
                    </select>
                    <button className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium rounded-lg text-sm transition-colors whitespace-nowrap">
                      Apply Filters
                    </button>
                  </div>
                </div>

                {/* Products Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-stone-100 text-stone-500 font-medium">
                      <tr>
                        <th className="px-4 py-3">Product</th>
                        <th className="px-4 py-3">Artisan</th>
                        <th className="px-4 py-3">Category</th>
                        <th className="px-4 py-3 text-right">Price</th>
                        <th className="px-4 py-3 text-right">Stock</th>
                        <th className="px-4 py-3 text-right">Rating</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200 text-stone-700">
                      {loading ? (
                        <tr><td colSpan={8} className="px-4 py-8 text-center text-stone-500">Loading...</td></tr>
                      ) : products.length === 0 ? (
                        <tr><td colSpan={8} className="px-4 py-8 text-center text-stone-500">No products found</td></tr>
                      ) : products.map((prod) => (
                        <tr key={prod.id} className="hover:bg-stone-50 transition-colors">
                          <td className="px-4 py-3 font-medium text-stone-900">{prod.name}</td>
                          <td className="px-4 py-3">Artisan</td>
                          <td className="px-4 py-3">Category</td>
                          <td className="px-4 py-3 text-right">₹{prod.price}</td>
                          <td className={`px-4 py-3 text-right ${prod.stock_quantity < 10 ? 'text-red-600 font-medium' : ''}`}>{prod.stock_quantity}</td>
                          <td className="px-4 py-3 text-right">—</td>
                          <td className="px-4 py-3">
                            <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium border ${prod.status === 'PUBLISHED' ? 'bg-green-50 text-green-700 border-green-200/50' : 'bg-yellow-50 text-yellow-700 border-yellow-200/50'}`}>
                              <span className={`w-1.5 h-1.5 rounded-full ${prod.status === 'PUBLISHED' ? 'bg-green-500' : 'bg-yellow-500'}`}></span> {prod.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <div className="flex justify-end gap-2">
                              {prod.status === 'DRAFT' && (
                                <button className="text-green-700 hover:text-green-800 font-medium text-xs px-2 py-1 bg-green-50 rounded" onClick={() => handlePublish(prod.id)}>Publish</button>
                              )}
                              {prod.status === 'PUBLISHED' && (
                                <button className="text-stone-500 hover:text-stone-700 font-medium text-xs px-2 py-1 bg-stone-100 rounded" onClick={() => handleUnpublish(prod.id)}>Unpublish</button>
                              )}
                              <button className="text-stone-500 hover:text-stone-700 font-medium text-xs px-2 py-1 bg-stone-100 rounded">⋯</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden flex flex-col">
                <div className="p-4 border-b border-stone-200 flex flex-col md:flex-row gap-4 items-center bg-stone-50/50">
                  <div className="flex gap-2 overflow-x-auto hide-scrollbar w-full">
                    {['All', 'Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled', 'Refunded'].map(s => (
                      <button key={s} className={`px-3 py-1.5 text-sm font-medium rounded-full ${s === 'All' ? 'bg-stone-800 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}`}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-stone-100 text-stone-500 font-medium">
                      <tr>
                        <th className="px-4 py-3">Order</th>
                        <th className="px-4 py-3">Customer</th>
                        <th className="px-4 py-3">Products</th>
                        <th className="px-4 py-3 text-right">Amount</th>
                        <th className="px-4 py-3">Payment</th>
                        <th className="px-4 py-3">Shipping</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200 text-stone-700">
                      <tr className="hover:bg-stone-50 transition-colors">
                        <td className="px-4 py-3 font-medium text-stone-900">#JHE-10284</td>
                        <td className="px-4 py-3">Bipin Nayak</td>
                        <td className="px-4 py-3 text-stone-500">2 Items</td>
                        <td className="px-4 py-3 text-right font-medium text-stone-900">₹1,850</td>
                        <td className="px-4 py-3"><span className="text-green-600">Paid</span></td>
                        <td className="px-4 py-3 text-stone-500">Shipped</td>
                        <td className="px-4 py-3">
                          <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-green-50 text-green-700 text-xs font-medium border border-green-200/50">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Shipped
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button 
                            onClick={() => setSelectedOrder('JHE-10284')}
                            className="text-green-700 hover:text-green-800 font-medium text-xs px-2 py-1 bg-green-50 rounded"
                          >
                            View
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'inventory' && (
              <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden p-8 text-center text-stone-500">
                <div className="text-4xl mb-3">📦</div>
                <h3 className="text-lg font-medium text-stone-800 mb-1">Inventory Management</h3>
                <p className="max-w-md mx-auto">Manage SKU stock levels, reserved stock, and set low stock thresholds.</p>
              </div>
            )}

            {activeTab === 'artisans' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white rounded-xl border border-stone-200 p-5 shadow-sm">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-serif text-lg text-stone-900 flex items-center gap-2">
                        Sunita Devi
                        <span title="Verified Artisan" className="text-green-600 bg-green-50 w-5 h-5 rounded-full flex items-center justify-center text-xs">✓</span>
                      </h3>
                      <p className="text-stone-500 text-sm">🎨 Traditional Artisan</p>
                      <p className="text-stone-500 text-sm mt-1">📍 Ranchi</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-4 text-sm text-stone-600">
                    <div className="bg-stone-50 p-2 rounded-lg text-center">
                      <div className="font-medium text-stone-900 text-base">24</div>
                      <div className="text-xs uppercase tracking-wider">Products</div>
                    </div>
                    <div className="bg-stone-50 p-2 rounded-lg text-center">
                      <div className="font-medium text-stone-900 text-base">184</div>
                      <div className="text-xs uppercase tracking-wider">Orders</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-2 pt-4 border-t border-stone-100">
                    <div className="text-sm font-medium text-stone-700">⭐ 4.9 Rating</div>
                    <button className="text-green-700 hover:text-green-800 font-medium text-sm">View Artisan</button>
                  </div>
                </div>
              </div>
            )}
            
            {['categories', 'reviews', 'promotions', 'analytics', 'overview'].includes(activeTab) && (
              <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden p-12 text-center text-stone-500">
                <div className="text-stone-400 mb-2">Detailed {activeTab} view requires additional components.</div>
                <button 
                  onClick={() => setActiveTab('products')}
                  className="px-4 py-2 mt-4 bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium rounded-lg text-sm transition-colors"
                >
                  Return to Products
                </button>
              </div>
            )}
            
          </div>
        </div>
      </main>

      {/* Add Product Drawer */}
      {showAddProduct && (
        <>
          <div className="fixed inset-0 bg-black/30 z-50 transition-opacity" onClick={() => setShowAddProduct(false)} />
          <div className="fixed inset-y-0 right-0 w-full md:w-[600px] bg-white z-50 shadow-2xl flex flex-col transform transition-transform duration-300">
            <div className="px-6 py-4 border-b border-stone-200 flex justify-between items-center bg-stone-50">
              <div>
                <h2 className="text-xl font-serif text-stone-800">Add New Product</h2>
                <p className="text-stone-500 text-sm">Enter authenticity, inventory, and cultural context.</p>
              </div>
              <button onClick={() => setShowAddProduct(false)} className="text-stone-400 hover:text-stone-600 text-2xl font-light">&times;</button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              <section className="space-y-4">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider border-b border-stone-200 pb-2">Basic Info</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Product Name</label>
                    <input 
                      type="text" 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600/20 text-sm" 
                      placeholder="e.g. Handwoven Tribal Textile" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Description</label>
                    <textarea 
                      rows={3} 
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600/20 text-sm"
                    ></textarea>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-1">Category</label>
                      <select className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600/20 text-sm bg-white">
                        <option>Tribal Art</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-1">Price (₹)</label>
                      <input 
                        type="number" 
                        value={formData.price}
                        onChange={(e) => setFormData({...formData, price: parseFloat(e.target.value)})}
                        className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600/20 text-sm" 
                        placeholder="1200" 
                      />
                    </div>
                  </div>
                </div>
              </section>

              <section className="space-y-4">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider border-b border-stone-200 pb-2">Inventory & Specs</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">SKU</label>
                    <input type="text" className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600/20 text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Stock Quantity</label>
                    <input 
                      type="number" 
                      value={formData.stock_quantity}
                      onChange={(e) => setFormData({...formData, stock_quantity: parseInt(e.target.value)})}
                      className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600/20 text-sm" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Weight (kg)</label>
                    <input type="text" className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600/20 text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Dimensions</label>
                    <input type="text" className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600/20 text-sm" placeholder="L x W x H" />
                  </div>
                </div>
              </section>

              <section className="space-y-4">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider border-b border-stone-200 pb-2">Authenticity & Cultural Context</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Artisan</label>
                    <select className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600/20 text-sm bg-white">
                      <option>Select Verified Artisan...</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Community/Region</label>
                    <input type="text" className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600/20 text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Materials & Technique</label>
                    <textarea rows={2} className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600/20 text-sm"></textarea>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Story Behind the Product</label>
                    <textarea rows={3} placeholder="Cultural significance, history, artisan story..." className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600/20 text-sm"></textarea>
                    <p className="text-xs text-stone-500 mt-1">Use only verified information. Avoid unsupported cultural claims.</p>
                  </div>
                </div>
              </section>

              <section className="space-y-4">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider border-b border-stone-200 pb-2">Product Gallery</h3>
                <div className="border-2 border-dashed border-stone-300 rounded-xl p-8 text-center bg-stone-50">
                  <div className="text-3xl mb-2">📸</div>
                  <p className="text-sm text-stone-600 font-medium mb-1">Upload Main Image, Process & Packaging</p>
                  <p className="text-xs text-stone-500 mb-4">Validate File Type, Resolution, and Size. No AI imagery allowed.</p>
                  <button className="px-4 py-2 bg-white border border-stone-300 text-stone-700 font-medium rounded-lg text-sm shadow-sm hover:bg-stone-50">
                    Select Files
                  </button>
                </div>
              </section>
            </div>
            
            <div className="p-4 border-t border-stone-200 bg-white flex justify-end gap-3">
              <button 
                onClick={() => setShowAddProduct(false)}
                className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium rounded-lg text-sm transition-colors"
              >
                Cancel
              </button>
              <button onClick={handleCreate} className="px-6 py-2 bg-green-700 hover:bg-green-800 text-white font-medium rounded-lg text-sm transition-colors shadow-sm">
                Save Product
              </button>
            </div>
          </div>
        </>
      )}

      {/* View Order Drawer */}
      {selectedOrder && (
        <>
          <div className="fixed inset-0 bg-black/30 z-50 transition-opacity" onClick={() => setSelectedOrder(null)} />
          <div className="fixed inset-y-0 right-0 w-full md:w-[500px] bg-white z-50 shadow-2xl flex flex-col transform transition-transform duration-300">
            <div className="px-6 py-4 border-b border-stone-200 flex justify-between items-center bg-stone-50">
              <div>
                <h2 className="text-xl font-serif text-stone-800">Order #{selectedOrder}</h2>
                <div className="flex items-center gap-2 mt-1">
                  <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-green-50 text-green-700 text-xs font-medium border border-green-200/50">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Shipped
                  </span>
                  <span className="text-sm text-stone-500">Oct 28, 10:42 AM</span>
                </div>
              </div>
              <button onClick={() => setSelectedOrder(null)} className="text-stone-400 hover:text-stone-600 text-2xl font-light">&times;</button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              <section className="space-y-4">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider border-b border-stone-200 pb-2">Customer & Shipping</h3>
                <div className="bg-stone-50 rounded-lg p-4 text-sm text-stone-700">
                  <p className="font-medium text-stone-900 mb-1">Bipin Nayak</p>
                  <p>123 Verified Address Line</p>
                  <p>Ranchi, Jharkhand 834001</p>
                  <p className="mt-2 text-stone-500 text-xs">(Address visible to authorized roles only)</p>
                </div>
              </section>

              <section className="space-y-4">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider border-b border-stone-200 pb-2">Order Timeline</h3>
                <div className="space-y-4 pl-2 relative before:absolute before:inset-y-0 before:left-3 before:w-px before:bg-stone-200">
                  <div className="relative pl-6">
                    <div className="absolute left-[-5px] top-1 w-3 h-3 rounded-full bg-green-500 border-2 border-white"></div>
                    <p className="text-sm font-medium text-stone-900">Order Placed</p>
                  </div>
                  <div className="relative pl-6">
                    <div className="absolute left-[-5px] top-1 w-3 h-3 rounded-full bg-green-500 border-2 border-white"></div>
                    <p className="text-sm font-medium text-stone-900">Payment Confirmed</p>
                  </div>
                  <div className="relative pl-6">
                    <div className="absolute left-[-5px] top-1 w-3 h-3 rounded-full bg-green-500 border-2 border-white"></div>
                    <p className="text-sm font-medium text-stone-900">Processing</p>
                  </div>
                  <div className="relative pl-6">
                    <div className="absolute left-[-5px] top-1 w-3 h-3 rounded-full bg-green-500 border-2 border-white ring-4 ring-green-100"></div>
                    <p className="text-sm font-medium text-stone-900">Shipped</p>
                    <p className="text-xs text-stone-500 mt-1">Courier: India Post | Track: IN849200384</p>
                  </div>
                  <div className="relative pl-6 opacity-50">
                    <div className="absolute left-[-5px] top-1 w-3 h-3 rounded-full bg-stone-300 border-2 border-white"></div>
                    <p className="text-sm font-medium text-stone-500">Out for Delivery</p>
                  </div>
                </div>
              </section>

              <section className="space-y-4">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider border-b border-stone-200 pb-2">Products</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-sm">
                    <div>
                      <p className="font-medium text-stone-900">Traditional Tribal Painting</p>
                      <p className="text-stone-500 text-xs">Qty: 1</p>
                    </div>
                    <p className="font-medium text-stone-900">₹1,200</p>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <div>
                      <p className="font-medium text-stone-900">Bamboo Basket</p>
                      <p className="text-stone-500 text-xs">Qty: 1</p>
                    </div>
                    <p className="font-medium text-stone-900">₹650</p>
                  </div>
                  <div className="border-t border-stone-200 pt-3 space-y-1">
                    <div className="flex justify-between text-sm text-stone-600">
                      <span>Subtotal</span>
                      <span>₹1,850</span>
                    </div>
                    <div className="flex justify-between text-sm text-stone-600">
                      <span>Shipping</span>
                      <span>₹0</span>
                    </div>
                    <div className="flex justify-between font-medium text-stone-900 pt-2 border-t border-stone-100">
                      <span>Total</span>
                      <span>₹1,850</span>
                    </div>
                  </div>
                </div>
              </section>

              <section className="space-y-4">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider border-b border-stone-200 pb-2">Payment Information</h3>
                <div className="bg-stone-50 rounded-lg p-4 text-sm text-stone-700 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-stone-500">Status</span>
                    <span className="text-green-600 font-medium">Paid</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">Method</span>
                    <span>UPI / Netbanking</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">Transaction ID</span>
                    <span className="font-mono text-xs">txn_89432890520</span>
                  </div>
                  <p className="mt-2 text-stone-400 text-xs text-center border-t border-stone-200 pt-2">(Card information is never stored or displayed)</p>
                </div>
              </section>
            </div>
            
            <div className="p-4 border-t border-stone-200 bg-white flex justify-end gap-3">
              <button className="px-4 py-2 border border-stone-200 hover:bg-stone-50 text-stone-700 font-medium rounded-lg text-sm transition-colors">
                Refund Request
              </button>
              <button className="px-4 py-2 bg-stone-800 hover:bg-stone-900 text-white font-medium rounded-lg text-sm transition-colors shadow-sm">
                Update Status
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
