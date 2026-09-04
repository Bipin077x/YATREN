import { useState } from 'react'

export interface AdminNotificationsWorkspaceProps {
  onNavigate: (href: string) => void
}

type NotificationTab = 'activity' | 'composer' | 'templates' | 'campaigns' | 'analytics'

export function AdminNotificationsWorkspace({ onNavigate }: AdminNotificationsWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<NotificationTab>('activity')
  const [showComposer, setShowComposer] = useState(false)

  // Top Nav matching Admin Dashboard
  const TopNav = () => (
    <header className="admin-button bg-[#1a1c1e] text-white sticky top-0 z-50 px-4 md:px-8 py-3 flex items-center justify-between shrink-0 border-b border-[#2d3135]">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-lg md:text-xl font-serif cursor-pointer" onClick={() => onNavigate('/admin')}>
          <span className="text-xl md:text-2xl text-emerald-500">🌿</span>
          <span className="hidden md:inline font-bold tracking-tight">YATREN <span className="text-emerald-400 text-[10px] font-sans font-bold tracking-widest uppercase ml-2 px-1.5 py-0.5 rounded border border-emerald-500/30 bg-emerald-500/10">Admin</span></span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="text-stone-400 hover:text-white font-bold text-xs bg-[#2d3135] px-3 py-1.5 rounded-lg transition-colors" onClick={() => onNavigate('/admin')}>
          ← Back to Command Center
        </button>
        <div className="w-8 h-8 bg-emerald-700 text-white rounded-full flex items-center justify-center font-bold text-xs">MA</div>
      </div>
    </header>
  )

  return (
    <div className="min-h-screen bg-stone-100 font-sans text-stone-900 pb-24 lg:pb-0 flex flex-col overflow-hidden">
      <TopNav />

      {/* Sub Header for Notifications Workspace */}
      <div className="bg-white border-b border-stone-200 shrink-0 shadow-sm z-40">
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-serif text-stone-900 mb-0.5 flex items-center gap-2">Notifications & Communications</h1>
            <p className="text-xs text-stone-500 font-medium">Create, manage, monitor, and audit platform communications.</p>
          </div>
          
          <div className="flex flex-col items-end gap-2">
            <div className="flex gap-4 text-xs font-bold overflow-x-auto hide-scrollbar w-full lg:w-auto">
              <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
                <span className="text-stone-400 uppercase tracking-wider text-[10px]">Sent Today</span>
                <span className="text-stone-900 text-lg font-mono">14.2k</span>
              </div>
              <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
                <span className="text-stone-400 uppercase tracking-wider text-[10px]">Delivery Rate</span>
                <span className="text-emerald-600 text-lg font-mono">99.8%</span>
              </div>
              <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
                <span className="text-red-500 uppercase tracking-wider text-[10px]">Failed</span>
                <span className="text-red-600 text-lg font-mono">28</span>
              </div>
              <div className="flex flex-col items-center px-4 shrink-0">
                <span className="text-amber-500 uppercase tracking-wider text-[10px]">Active Alerts</span>
                <span className="text-amber-600 text-lg font-mono">0</span>
              </div>
            </div>
          </div>
        </div>

        {/* View Toggle / Tabs */}
        {!showComposer && (
          <div className="px-4 sm:px-6 lg:px-8 flex justify-between border-t border-stone-100 overflow-x-auto hide-scrollbar">
            <div className="flex gap-4">
              {[
                { id: 'activity', label: 'Communication Activity' },
                { id: 'templates', label: 'Templates' },
                { id: 'campaigns', label: 'Campaigns' },
                { id: 'analytics', label: 'Delivery Analytics' }
              ].map(tab => (
                <button 
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as NotificationTab)} 
                  className={`py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${activeTab === tab.id ? 'border-[#1a1c1e] text-stone-900' : 'border-transparent text-stone-500 hover:text-stone-700'}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 py-2">
              <button onClick={() => setShowComposer(true)} className="admin-button bg-[#1a1c1e] text-white px-4 py-1.5 rounded text-xs font-bold shadow-sm hover:bg-stone-800 transition-colors">
                + Create Notification
              </button>
            </div>
          </div>
        )}
      </div>

      <main className="flex-1 overflow-hidden flex flex-col relative">

        {/* Floating AI Assistant Callout */}
        <div className="absolute bottom-6 right-6 z-50 max-w-sm hidden md:block">
          <div className="bg-white border border-stone-200 shadow-xl rounded-2xl p-4">
            <h3 className="font-bold text-stone-900 flex items-center gap-2 mb-2"><span className="text-xl">🤖</span> Communication Assistant</h3>
            <p className="text-xs text-stone-600 mb-3">Ask for help drafting messages or generating translations.</p>
            <div className="space-y-2">
              <button className="text-[10px] text-left font-bold text-stone-700 bg-stone-50 border border-stone-200 p-2 rounded-lg hover:bg-stone-100 w-full transition-colors">"Draft a seasonal tourism push notification for Hazaribagh."</button>
            </div>
          </div>
        </div>

        {/* ================= VIEW: ACTIVITY ================= */}
        {activeTab === 'activity' && !showComposer && (
          <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 max-w-[1800px] mx-auto w-full custom-scrollbar space-y-6">
            
            <div className="flex justify-between items-center bg-white p-3 rounded-xl border border-stone-200 shadow-sm flex-col lg:flex-row gap-4">
              <div className="relative w-full lg:w-96">
                <span className="absolute left-3 top-2 text-stone-400 text-sm">🔍</span>
                <input type="text" placeholder="Search notification ID, user, message..." className="w-full pl-9 pr-4 py-2 text-sm border border-stone-300 rounded-lg focus:outline-none focus:border-[#1a1c1e] bg-white" />
              </div>
              <div className="flex gap-2 w-full lg:w-auto overflow-x-auto hide-scrollbar">
                <select className="bg-white border border-stone-300 rounded-lg text-xs font-bold py-2 px-3 outline-none shrink-0">
                  <option>All Channels</option>
                  <option>Push</option>
                  <option>Email</option>
                  <option>SMS</option>
                  <option>In-App</option>
                </select>
                <select className="bg-white border border-stone-300 rounded-lg text-xs font-bold py-2 px-3 outline-none shrink-0">
                  <option>All Statuses</option>
                  <option>Delivered</option>
                  <option>Failed</option>
                  <option>Queued</option>
                </select>
                <select className="bg-white border border-stone-300 rounded-lg text-xs font-bold py-2 px-3 outline-none shrink-0">
                  <option>All Types</option>
                  <option>Transactional</option>
                  <option>Marketing</option>
                  <option>Safety</option>
                </select>
              </div>
            </div>

            <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-stone-50 border-b border-stone-200">
                    <tr>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Time</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Message</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Channel</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Audience</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Status</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Sender</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {/* Failed SMS */}
                    <tr className="hover:bg-red-50/30 transition-colors cursor-pointer bg-red-50/10 border-l-2 border-l-red-500">
                      <td className="px-5 py-4 text-xs font-mono text-stone-500">10:14 AM</td>
                      <td className="px-5 py-4">
                        <div className="font-bold text-stone-900 truncate w-64">Your booking at Netarhat requires...</div>
                        <div className="text-[10px] text-stone-500 font-mono">ID: MSG-9921</div>
                      </td>
                      <td className="px-5 py-4 font-bold text-stone-700 text-xs">📱 SMS</td>
                      <td className="px-5 py-4 text-stone-600 text-xs">1 User (Host)</td>
                      <td className="px-5 py-4"><span className="bg-red-100 text-red-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-red-200">Failed (Invalid Number)</span></td>
                      <td className="px-5 py-4 text-stone-600 text-xs">System (Bookings)</td>
                    </tr>

                    {/* Standard Email */}
                    <tr className="admin-row transition-colors cursor-pointer border-l-2 border-l-transparent">
                      <td className="px-5 py-4 text-xs font-mono text-stone-500">10:12 AM</td>
                      <td className="px-5 py-4">
                        <div className="font-bold text-stone-900 truncate w-64">Payment Receipt: Order ORD-992</div>
                        <div className="text-[10px] text-stone-500 font-mono">ID: MSG-9920</div>
                      </td>
                      <td className="px-5 py-4 font-bold text-stone-700 text-xs">✉️ Email</td>
                      <td className="px-5 py-4 text-stone-600 text-xs">1 User (Buyer)</td>
                      <td className="px-5 py-4"><span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase">Delivered</span></td>
                      <td className="px-5 py-4 text-stone-600 text-xs">System (Payments)</td>
                    </tr>
                    
                    {/* Campaign Push */}
                    <tr className="admin-row transition-colors cursor-pointer border-l-2 border-l-transparent">
                      <td className="px-5 py-4 text-xs font-mono text-stone-500">09:00 AM</td>
                      <td className="px-5 py-4">
                        <div className="font-bold text-stone-900 truncate w-64">Discover Betla National Park this...</div>
                        <div className="text-[10px] text-stone-500 font-mono">ID: CMP-442-A</div>
                      </td>
                      <td className="px-5 py-4 font-bold text-stone-700 text-xs">🔔 Push</td>
                      <td className="px-5 py-4 text-stone-600 text-xs">24,500 Users (Segment)</td>
                      <td className="px-5 py-4"><span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase">Delivered</span></td>
                      <td className="px-5 py-4 text-stone-600 text-xs">Marketing Admin</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* ================= VIEW: COMPOSER ================= */}
        {showComposer && (
          <div className="flex-1 flex flex-col overflow-hidden max-w-[1200px] mx-auto w-full p-4 md:p-8">
            
            <div className="flex items-center justify-between mb-6">
              <div>
                <button onClick={() => setShowComposer(false)} className="text-stone-500 hover:text-stone-900 font-bold text-xs mb-2">← Back to Communications</button>
                <h2 className="text-2xl font-serif text-stone-900">Create Notification</h2>
              </div>
              <div className="flex gap-2">
                <button className="text-stone-600 bg-white border border-stone-300 font-bold px-4 py-2 rounded-lg text-sm shadow-sm hover:bg-stone-50 transition-colors">Save Draft</button>
                <button className="admin-button bg-[#1a1c1e] text-white px-6 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-stone-800 transition-colors">Continue to Preview</button>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-6 overflow-hidden min-h-0">
              
              {/* Left: Configuration Form */}
              <div className="admin-card animate-admin-fade-in flex-1 bg-white border border-stone-200 rounded-xl shadow-sm overflow-y-auto custom-scrollbar">
                
                {/* 1. Audience & Channel */}
                <div className="p-6 border-b border-stone-200">
                  <h3 className="font-bold text-stone-900 text-sm mb-4">1. Targeting</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-bold text-stone-500 mb-1 uppercase tracking-wider">Channel</label>
                      <div className="flex gap-2">
                        <button className="flex-1 bg-stone-100 border-2 border-[#1a1c1e] text-[#1a1c1e] font-bold py-2 rounded text-sm transition-colors">Push</button>
                        <button className="flex-1 bg-white border border-stone-300 text-stone-600 hover:bg-stone-50 font-bold py-2 rounded text-sm transition-colors">Email</button>
                        <button className="flex-1 bg-white border border-stone-300 text-stone-600 hover:bg-stone-50 font-bold py-2 rounded text-sm transition-colors">In-App</button>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-[10px] font-bold text-stone-500 mb-1 uppercase tracking-wider">Audience Segment</label>
                      <select className="w-full border border-stone-300 rounded p-2 text-sm bg-white font-bold text-stone-700 outline-none focus:border-[#1a1c1e]">
                        <option>All Travelers (Opt-in only)</option>
                        <option>All Hosts</option>
                        <option>Users in Ranchi</option>
                        <option>Custom Segment...</option>
                      </select>
                    </div>

                    <div className="bg-stone-50 p-3 rounded border border-stone-200 flex justify-between items-center">
                      <span className="text-xs font-bold text-stone-600">Estimated Reach</span>
                      <span className="text-sm font-mono font-bold text-stone-900">~14,200 Devices</span>
                    </div>
                  </div>
                </div>

                {/* 2. Message Content */}
                <div className="p-6 border-b border-stone-200">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-stone-900 text-sm">2. Content</h3>
                    <button className="text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200 px-2 py-1 rounded hover:bg-blue-100 transition-colors flex items-center gap-1">
                      <span>🤖</span> Generate with AI
                    </button>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-bold text-stone-500 mb-1 uppercase tracking-wider">Priority / Type</label>
                      <select className="w-full border border-stone-300 rounded p-2 text-sm bg-white font-bold text-stone-700 outline-none focus:border-[#1a1c1e]">
                        <option>Normal (Marketing/Engagement)</option>
                        <option>High (Operational)</option>
                        <option className="text-red-600 font-bold">Critical (Safety Alert 🚨)</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-[10px] font-bold text-stone-500 mb-1 uppercase tracking-wider">Notification Title</label>
                      <input type="text" placeholder="e.g., Weekend Getaway in Netarhat" className="w-full border border-stone-300 rounded p-2 text-sm bg-white outline-none focus:border-[#1a1c1e]" />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-stone-500 mb-1 uppercase tracking-wider">Message Body</label>
                      <textarea 
                        className="w-full border border-stone-300 rounded p-2 text-sm bg-white outline-none focus:border-[#1a1c1e] min-h-[100px] resize-none"
                        placeholder="Keep it concise. Supported variables: {{user_name}}"
                      ></textarea>
                    </div>
                    
                    <div>
                      <label className="block text-[10px] font-bold text-stone-500 mb-1 uppercase tracking-wider">Deep Link (Optional)</label>
                      <input type="text" placeholder="e.g., /destinations/netarhat" className="w-full border border-stone-300 rounded p-2 text-sm bg-white outline-none focus:border-[#1a1c1e] font-mono text-xs" />
                    </div>
                  </div>
                </div>

                {/* 3. Scheduling */}
                <div className="p-6">
                  <h3 className="font-bold text-stone-900 text-sm mb-4">3. Delivery Schedule</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <label className="flex items-center gap-2 text-sm font-bold text-stone-700 cursor-pointer">
                        <input type="radio" name="schedule" defaultChecked className="accent-[#1a1c1e]" />
                        Send Immediately
                      </label>
                      <label className="flex items-center gap-2 text-sm font-bold text-stone-500 cursor-pointer">
                        <input type="radio" name="schedule" className="accent-[#1a1c1e]" />
                        Schedule for Later
                      </label>
                    </div>
                  </div>
                </div>

              </div>

              {/* Right: Live Preview */}
              <div className="w-full lg:w-[360px] shrink-0 bg-stone-50 border border-stone-200 rounded-xl shadow-sm flex flex-col items-center justify-center p-6 relative">
                <div className="text-[10px] font-bold text-stone-400 uppercase tracking-wider absolute top-4 left-4">User Preview</div>
                
                {/* Mock Phone Device Frame */}
                <div className="w-[280px] h-[580px] bg-white rounded-[40px] shadow-xl border-[8px] border-stone-900 relative overflow-hidden flex flex-col">
                  {/* Notch */}
                  <div className="w-32 h-6 bg-stone-900 absolute top-0 left-1/2 -translate-x-1/2 rounded-b-xl z-20"></div>
                  
                  {/* Screen Content */}
                  <div className="flex-1 bg-stone-100 relative pt-12 p-4">
                    
                    {/* Mock Push Notification */}
                    <div className="bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-white mt-12 animate-fade-in-up">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="w-5 h-5 bg-emerald-600 rounded flex items-center justify-center text-[10px]">🌿</span>
                        <span className="text-[10px] font-bold text-stone-500 uppercase tracking-wider">YATREN</span>
                        <span className="text-[10px] text-stone-400 ml-auto">now</span>
                      </div>
                      <h4 className="font-bold text-stone-900 text-sm mb-1">Weekend Getaway in Netarhat</h4>
                      <p className="text-xs text-stone-700 leading-tight">Discover the Queen of Chotanagpur. Book an eco-stay this weekend and get 15% off.</p>
                    </div>

                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

      </main>
    </div>
  )
}
