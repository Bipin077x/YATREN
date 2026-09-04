import { useState } from 'react'

export interface ArtisanDashboardPageProps {
  onNavigate: (href: string) => void
}

type TabType = 'overview' | 'products' | 'inventory' | 'orders' | 'earnings' | 'craft-story' | 'authenticity' | 'analytics'

export function ArtisanDashboardPage({ onNavigate }: ArtisanDashboardPageProps) {
  const [activeTab, setActiveTab] = useState<TabType>('overview')
  const [aiSuggesting, setAiSuggesting] = useState(false)

  const tabs: { id: TabType; label: string; icon: string }[] = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'products', label: 'Products', icon: '🛍️' },
    { id: 'inventory', label: 'Inventory', icon: '📦' },
    { id: 'orders', label: 'Orders', icon: '🛒' },
    { id: 'earnings', label: 'Earnings', icon: '₹' },
    { id: 'craft-story', label: 'Craft Story', icon: '📖' },
    { id: 'authenticity', label: 'Authenticity', icon: '🏺' },
    { id: 'analytics', label: 'Analytics', icon: '📈' }
  ]

  // Top Nav (Artisan Mode)
  const TopNav = () => (
    <header className="bg-stone-900 text-white sticky top-0 z-50 px-4 md:px-8 py-4 flex items-center justify-between shrink-0 border-b border-stone-800">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-lg md:text-xl font-serif cursor-pointer" onClick={() => onNavigate('/home')}>
          <span className="text-xl md:text-2xl text-amber-500">🌿</span>
          <span className="hidden md:inline">YATREN <span className="text-amber-400 text-xs font-sans tracking-widest uppercase ml-2">Artisan Hub</span></span>
        </div>
      </div>
      <div className="flex items-center gap-4 md:gap-6">
        <button className="text-stone-300 hover:text-white font-medium text-sm transition-colors" onClick={() => onNavigate('/home')}>Switch to Traveler</button>
        <button className="relative p-2 text-stone-300 hover:bg-stone-800 rounded-full flex items-center justify-center transition-colors">
          🔔
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <div className="w-8 h-8 md:w-10 md:h-10 bg-amber-700 text-white rounded-full flex items-center justify-center font-bold shadow-sm ring-2 ring-stone-800 cursor-pointer">B</div>
      </div>
    </header>
  )

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900 pb-24 lg:pb-0 flex flex-col">
      <TopNav />

      {/* Seller Profile Header */}
      <div className="bg-white border-b border-stone-200 shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center md:items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-amber-100 rounded-xl flex items-center justify-center text-2xl border border-amber-200 shrink-0">
              🏺
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-stone-900">Bipin Nayak</h1>
              <div className="flex flex-wrap items-center gap-2 mt-1">
                <span className="text-sm font-medium text-stone-600">Khunti Artisan Cooperative</span>
                <span className="text-stone-300">•</span>
                <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span> Verified Seller
                </span>
              </div>
            </div>
          </div>
          <button className="text-xs font-bold text-stone-600 bg-stone-100 px-4 py-2 rounded-lg hover:bg-stone-200 transition-colors border border-stone-200 shadow-sm">
            View Public Shop
          </button>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1 flex flex-col md:flex-row gap-8">
        
        {/* Desktop Sidebar */}
        <aside className="w-full md:w-56 lg:w-64 shrink-0 hidden md:block">
          <nav className="space-y-1 sticky top-[100px]">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm font-bold rounded-xl transition-colors ${activeTab === tab.id ? 'bg-amber-100 text-amber-900 border border-amber-200 shadow-sm' : 'text-stone-600 hover:bg-stone-200 hover:text-stone-900'}`}
              >
                <span className="text-lg w-6 text-center">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Mobile Horizontal Tabs */}
        <div className="md:hidden overflow-x-auto hide-scrollbar flex gap-2 pb-2 shrink-0 border-b border-stone-200 -mx-4 px-4">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-full transition-colors whitespace-nowrap border ${activeTab === tab.id ? 'bg-amber-100 text-amber-900 border-amber-300' : 'bg-white text-stone-600 border-stone-200 shadow-sm'}`}
            >
              <span>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 animate-in fade-in duration-300 min-h-[500px]">
          
          {/* ================= OVERVIEW ================= */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-serif text-stone-900 mb-1">Seller Overview</h2>
                <p className="text-sm text-stone-500">Manage your crafts, orders, inventory, and marketplace sales.</p>
              </div>

              {/* Action Required: Inventory Alert */}
              <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-start gap-3 shadow-sm">
                <span className="text-red-600 text-xl shrink-0">⚠️</span>
                <div className="flex-1">
                  <h4 className="font-bold text-red-900 text-sm">Low Stock Alert</h4>
                  <p className="text-xs text-red-800 mb-2">You have 2 products with less than 3 units remaining in stock.</p>
                  <button onClick={() => setActiveTab('inventory')} className="text-xs font-bold text-red-900 bg-red-100 px-3 py-1.5 rounded hover:bg-red-200 transition-colors border border-red-200">Update Inventory</button>
                </div>
              </div>

              {/* KPIs */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm">
                  <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">Active Products</div>
                  <div className="text-3xl font-bold text-stone-900">24</div>
                </div>
                <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm">
                  <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">New Orders</div>
                  <div className="text-3xl font-bold text-amber-700">12</div>
                </div>
                <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm">
                  <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">This Month Sales</div>
                  <div className="text-3xl font-bold text-stone-900 font-mono">₹64.8k</div>
                </div>
                <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
                  <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">Avg Rating</div>
                  <div className="text-3xl font-bold text-stone-900 flex items-center gap-1">4.7 <span className="text-lg text-amber-500">⭐</span></div>
                </div>
              </div>

              {/* Recent Orders Overview */}
              <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm">
                <div className="p-5 border-b border-stone-100 flex justify-between items-center">
                  <h3 className="font-bold text-stone-900">Recent Orders</h3>
                  <button onClick={() => setActiveTab('orders')} className="text-xs font-bold text-stone-500 hover:text-stone-900">View All</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-stone-50 border-b border-stone-200">
                      <tr>
                        <th className="px-6 py-4 font-bold text-stone-500 uppercase tracking-wider text-xs">Order ID</th>
                        <th className="px-6 py-4 font-bold text-stone-500 uppercase tracking-wider text-xs">Product</th>
                        <th className="px-6 py-4 font-bold text-stone-500 uppercase tracking-wider text-xs">Status</th>
                        <th className="px-6 py-4 font-bold text-stone-500 uppercase tracking-wider text-xs text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      <tr className="hover:bg-stone-50 transition-colors">
                        <td className="px-6 py-4 font-mono text-stone-600 font-medium">#ORD-8832</td>
                        <td className="px-6 py-4 font-bold text-stone-900">Handwoven Bamboo Basket (2)</td>
                        <td className="px-6 py-4">
                          <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-1 rounded border border-amber-200 uppercase tracking-wider">Processing</span>
                        </td>
                        <td className="px-6 py-4 text-right font-mono font-bold text-stone-900">₹2,400</td>
                      </tr>
                      <tr className="hover:bg-stone-50 transition-colors">
                        <td className="px-6 py-4 font-mono text-stone-600 font-medium">#ORD-8831</td>
                        <td className="px-6 py-4 font-bold text-stone-900">Santhal Handpainted Dupatta</td>
                        <td className="px-6 py-4">
                          <span className="text-[10px] font-bold text-blue-800 bg-blue-100 px-2 py-1 rounded border border-blue-200 uppercase tracking-wider">Ready to Ship</span>
                        </td>
                        <td className="px-6 py-4 text-right font-mono font-bold text-stone-900">₹1,850</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              
              {/* AI Insights */}
              <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 shadow-sm">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-bold text-blue-900 flex items-center gap-2"><span>🤖</span> Marketplace Insights</h4>
                </div>
                <p className="text-sm text-blue-800 mb-3">Your Dokra figurines have received 40% more views this week. Customers frequently praise your careful packaging in the reviews.</p>
              </div>
            </div>
          )}

          {/* ================= PRODUCTS ================= */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-serif text-stone-900 mb-1">My Products</h2>
                  <p className="text-sm text-stone-500">Manage your marketplace craft listings.</p>
                </div>
                <button className="bg-stone-900 text-white font-bold px-4 py-2 rounded-lg text-sm hover:bg-stone-800 shadow-sm transition-colors">+ Add Product</button>
              </div>

              <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-stone-50 border-b border-stone-200">
                      <tr>
                        <th className="px-6 py-4 font-bold text-stone-500 uppercase tracking-wider text-xs">Product</th>
                        <th className="px-6 py-4 font-bold text-stone-500 uppercase tracking-wider text-xs">Category</th>
                        <th className="px-6 py-4 font-bold text-stone-500 uppercase tracking-wider text-xs">Price</th>
                        <th className="px-6 py-4 font-bold text-stone-500 uppercase tracking-wider text-xs">Status</th>
                        <th className="px-6 py-4 font-bold text-stone-500 uppercase tracking-wider text-xs text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      <tr className="hover:bg-stone-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-stone-200 rounded overflow-hidden flex items-center justify-center shrink-0">
                              <img src="https://images.unsplash.com/photo-1610484826967-09c5720778c7?q=80&w=200&auto=format&fit=crop" className="w-full h-full object-cover mix-blend-multiply opacity-80" alt="Basket" />
                            </div>
                            <div className="font-bold text-stone-900">Handwoven Bamboo Storage Basket</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-stone-600 font-medium">Bamboo Craft</td>
                        <td className="px-6 py-4 font-mono font-bold text-stone-900">₹1,200</td>
                        <td className="px-6 py-4">
                          <span className="text-[10px] font-bold text-green-700 bg-green-50 px-2 py-1 rounded border border-green-200 uppercase tracking-wider">Published</span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="text-stone-500 hover:text-stone-900 font-bold px-2">Edit</button>
                        </td>
                      </tr>
                      <tr className="hover:bg-stone-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-stone-200 rounded flex items-center justify-center text-xl shrink-0">🏺</div>
                            <div className="font-bold text-stone-900">Dokra Tribal Elephant Figurine</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-stone-600 font-medium">Dokra (Metal)</td>
                        <td className="px-6 py-4 font-mono font-bold text-stone-900">₹2,500</td>
                        <td className="px-6 py-4">
                          <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-1 rounded border border-amber-200 uppercase tracking-wider">Under Review</span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="text-stone-500 hover:text-stone-900 font-bold px-2">Edit</button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ================= INVENTORY ================= */}
          {activeTab === 'inventory' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-serif text-stone-900 mb-1">Inventory Management</h2>
                  <p className="text-sm text-stone-500">Track and update stock levels to prevent overselling.</p>
                </div>
                <button className="bg-white border border-stone-200 text-stone-600 font-bold px-4 py-2 rounded-lg text-sm hover:bg-stone-50 shadow-sm transition-colors">Bulk Update</button>
              </div>

              <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-stone-50 border-b border-stone-200">
                      <tr>
                        <th className="px-6 py-4 font-bold text-stone-500 uppercase tracking-wider text-xs">Product</th>
                        <th className="px-6 py-4 font-bold text-stone-500 uppercase tracking-wider text-xs">SKU</th>
                        <th className="px-6 py-4 font-bold text-stone-500 uppercase tracking-wider text-xs text-right">Stock</th>
                        <th className="px-6 py-4 font-bold text-stone-500 uppercase tracking-wider text-xs">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      <tr className="hover:bg-stone-50 transition-colors">
                        <td className="px-6 py-4 font-bold text-stone-900">Handwoven Bamboo Storage Basket</td>
                        <td className="px-6 py-4 font-mono text-stone-500 text-xs">BMB-BSK-01</td>
                        <td className="px-6 py-4 text-right">
                          <input type="number" defaultValue={2} className="w-16 bg-white border border-stone-300 rounded p-1 text-center font-bold text-stone-900" />
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-[10px] font-bold text-red-700 bg-red-50 px-2 py-1 rounded border border-red-200 uppercase tracking-wider">Low Stock</span>
                        </td>
                      </tr>
                      <tr className="hover:bg-stone-50 transition-colors">
                        <td className="px-6 py-4 font-bold text-stone-900">Dokra Tribal Elephant Figurine</td>
                        <td className="px-6 py-4 font-mono text-stone-500 text-xs">DKR-ELE-02</td>
                        <td className="px-6 py-4 text-right">
                          <input type="number" defaultValue={14} className="w-16 bg-white border border-stone-200 rounded p-1 text-center font-bold text-stone-900" />
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-[10px] font-bold text-green-700 bg-green-50 px-2 py-1 rounded border border-green-200 uppercase tracking-wider">In Stock</span>
                        </td>
                      </tr>
                      <tr className="hover:bg-stone-50 transition-colors">
                        <td className="px-6 py-4 font-bold text-stone-900 flex items-center gap-2">Santhal Handpainted Dupatta</td>
                        <td className="px-6 py-4 font-mono text-stone-500 text-xs">SNT-DUP-01</td>
                        <td className="px-6 py-4 text-right font-medium text-stone-400">
                          N/A
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-1 rounded border border-blue-200 uppercase tracking-wider">Made to Order</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ================= ORDERS ================= */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-serif text-stone-900 mb-1">Orders & Fulfillment</h2>
                <p className="text-sm text-stone-500">Process orders and manage shipping logistics.</p>
              </div>

              <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
                <button className="bg-stone-900 text-white font-bold px-4 py-2 rounded-lg text-sm whitespace-nowrap">Processing (2)</button>
                <button className="bg-white border border-stone-200 text-stone-600 hover:bg-stone-50 font-bold px-4 py-2 rounded-lg text-sm whitespace-nowrap border-b-2 border-b-amber-500">Ready to Ship (1)</button>
                <button className="bg-white border border-stone-200 text-stone-600 hover:bg-stone-50 font-bold px-4 py-2 rounded-lg text-sm whitespace-nowrap">Shipped</button>
                <button className="bg-white border border-stone-200 text-stone-600 hover:bg-stone-50 font-bold px-4 py-2 rounded-lg text-sm whitespace-nowrap">Delivered</button>
              </div>

              <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm">
                <div className="p-6 border-b border-stone-100 flex flex-col md:flex-row justify-between gap-4 md:items-center bg-blue-50/50">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white rounded-lg border border-stone-200 flex items-center justify-center text-xl shrink-0">📦</div>
                    <div>
                      <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-1 font-mono">#ORD-8831</div>
                      <h4 className="font-bold text-stone-900 mb-1">Santhal Handpainted Dupatta (1)</h4>
                      <p className="text-sm text-stone-600 font-medium">Customer: Anjali D. • Address visible for shipping</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-start md:items-end gap-2 shrink-0">
                    <span className="text-[10px] font-bold text-blue-800 bg-blue-100 px-2 py-1 rounded border border-blue-200 uppercase tracking-wider">Ready to Ship</span>
                    <button className="bg-stone-900 text-white font-bold px-4 py-2 rounded-lg text-sm shadow-sm hover:bg-stone-800 transition-colors">Add Tracking & Confirm Shipment</button>
                  </div>
                </div>
                
                <div className="p-6 flex flex-col md:flex-row justify-between gap-4 md:items-center">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-stone-100 rounded-lg border border-stone-200 flex items-center justify-center text-xl shrink-0 opacity-50">🛒</div>
                    <div>
                      <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-1 font-mono">#ORD-8832</div>
                      <h4 className="font-bold text-stone-900 mb-1">Handwoven Bamboo Basket (2)</h4>
                      <p className="text-sm text-stone-600 font-medium">Customer: Rahul K. • Awaiting packaging</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-start md:items-end gap-2 shrink-0">
                    <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-1 rounded border border-amber-200 uppercase tracking-wider">Processing</span>
                    <button className="bg-white border border-stone-200 text-stone-700 font-bold px-4 py-2 rounded-lg text-sm shadow-sm hover:bg-stone-50 transition-colors">Mark Ready to Ship</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================= EARNINGS ================= */}
          {activeTab === 'earnings' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-serif text-stone-900 mb-1">Earnings & Payouts</h2>
                  <p className="text-sm text-stone-500">Financial transparency on all marketplace sales.</p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm">
                  <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">Gross Sales</div>
                  <div className="text-2xl font-bold text-stone-900 font-mono">₹72,000</div>
                </div>
                <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm">
                  <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">Platform Fees</div>
                  <div className="text-2xl font-bold text-red-600 font-mono">-₹7,200</div>
                </div>
                <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm">
                  <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">Net Sales</div>
                  <div className="text-2xl font-bold text-green-700 font-mono">₹64,800</div>
                </div>
                <div className="bg-amber-100 rounded-2xl p-5 shadow-sm border border-amber-200">
                  <div className="text-xs font-bold text-amber-800 uppercase tracking-wider mb-1">Next Payout</div>
                  <div className="text-2xl font-bold font-mono text-amber-900">₹14,200</div>
                  <div className="text-[10px] text-amber-700 mt-1">Processing to *4421</div>
                </div>
              </div>
            </div>
          )}

          {/* ================= AUTHENTICITY & CRAFT STORY ================= */}
          {activeTab === 'authenticity' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div>
                <h2 className="text-2xl font-serif text-stone-900 mb-1">Authenticity & Certifications</h2>
                <p className="text-sm text-stone-500">Provide evidence to verify the origins of your crafts.</p>
              </div>

              <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm">
                <h3 className="font-bold text-stone-900 mb-4 border-b border-stone-100 pb-2">Craft Verification</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-bold text-stone-900 text-sm">Tribal Cooperative Membership</div>
                      <div className="text-xs text-stone-500 max-w-xs">Verifies authentic community production.</div>
                    </div>
                    <span className="text-[10px] font-bold text-green-700 bg-green-50 px-2 py-1 rounded border border-green-200 uppercase tracking-wider shrink-0">Verified</span>
                  </div>
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-bold text-stone-900 text-sm">Handloom Mark Certification</div>
                      <div className="text-xs text-stone-500">Govt. issued certification for handwoven textiles.</div>
                    </div>
                    <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-1 rounded border border-amber-200 uppercase tracking-wider shrink-0">Under Review</span>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 'craft-story' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-serif text-stone-900 mb-1">My Craft Story</h2>
                  <p className="text-sm text-stone-500">This story appears on your public artisan profile and helps buyers connect with your heritage.</p>
                </div>
                <button 
                  onClick={() => setAiSuggesting(true)}
                  className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-100 transition-colors border border-blue-200"
                >
                  <span>🤖</span> AI Writing Assistant
                </button>
              </div>

              <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm">
                
                {aiSuggesting ? (
                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 mb-4 shadow-sm">
                    <div className="text-[10px] font-bold text-blue-800 uppercase tracking-wider mb-2">AI Suggested Draft • Needs Your Review</div>
                    <p className="text-sm text-stone-800 font-medium mb-4 leading-relaxed">"Operating from the heart of Khunti, our cooperative represents over 40 families dedicated to preserving the ancient Dokra metal-casting tradition. Using the lost-wax technique passed down for generations, we create sustainable, handcrafted art using locally sourced beeswax, natural resin, and recycled bell metal. Every purchase directly supports our village economy and helps keep this 4,000-year-old art form alive."</p>
                    <div className="flex gap-2">
                      <button onClick={() => setAiSuggesting(false)} className="text-sm font-bold bg-blue-600 text-white px-4 py-2 rounded-lg shadow-sm hover:bg-blue-700 transition-colors">Use Draft & Edit</button>
                      <button onClick={() => setAiSuggesting(false)} className="text-sm font-bold text-blue-800 bg-blue-100 px-4 py-2 rounded-lg hover:bg-blue-200 transition-colors">Discard</button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">Artisan & Community Story</label>
                      <textarea 
                        rows={6} 
                        className="w-full bg-stone-50 border border-stone-200 rounded-lg p-4 text-sm font-medium focus:outline-none focus:border-amber-500 focus:bg-white" 
                        placeholder="Share the tradition behind your craft, your community, and the process you use..."
                      ></textarea>
                    </div>
                    <button className="bg-stone-900 text-white font-bold px-6 py-2.5 rounded-lg text-sm shadow-sm hover:bg-stone-800 transition-colors">Save Story</button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Fallbacks */}
          {['analytics'].includes(activeTab) && (
            <div className="py-20 flex flex-col items-center justify-center text-center bg-white border border-stone-200 rounded-2xl shadow-sm">
              <span className="text-5xl mb-4 text-stone-300">📈</span>
              <h3 className="text-xl font-bold text-stone-900 capitalize mb-2">{activeTab} Module</h3>
              <p className="text-sm text-stone-500 max-w-sm">This module architecture is established and ready for real data integration.</p>
            </div>
          )}

        </div>
      </main>
      
      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 p-3 pb-safe z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] flex items-center justify-between gap-3">
        {tabs.slice(0, 5).map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex flex-col items-center gap-1 w-16 ${activeTab === tab.id ? 'text-amber-700' : 'text-stone-400'}`}>
            <span className="text-xl">{tab.icon}</span>
            <span className="text-[10px] font-bold truncate w-full text-center">{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
