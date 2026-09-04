import { useState, useEffect } from 'react'

export interface AdminSettingsWorkspaceProps {
  onNavigate: (href: string) => void
}

type SettingsTab = 'general' | 'admins' | 'roles' | 'security' | 'platform'

export function AdminSettingsWorkspace({ onNavigate }: AdminSettingsWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<SettingsTab>('roles')
  const [showRoleChangeConfirm, setShowRoleChangeConfirm] = useState(false)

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
        <div className="w-8 h-8 bg-emerald-700 text-white rounded-full flex items-center justify-center font-bold text-xs">SA</div>
      </div>
    </header>
  )

  return (
    <div className="min-h-screen bg-stone-100 font-sans text-stone-900 pb-24 lg:pb-0 flex flex-col overflow-hidden">
      <TopNav />

      {/* Sub Header for Settings Workspace */}
      <div className="bg-white border-b border-stone-200 shrink-0 shadow-sm z-40">
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-serif text-stone-900 mb-0.5 flex items-center gap-2">Platform Settings</h1>
            <p className="text-xs text-stone-500 font-medium">Configure platform behavior, administrator access, security, and operational policies.</p>
          </div>
          
          <div className="flex flex-col items-end gap-2">
            <div className="flex items-center gap-2 py-2">
              <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">Super Admin Access</span>
            </div>
          </div>
        </div>
      </div>

      <main className="flex-1 flex overflow-hidden max-w-[1800px] w-full mx-auto relative">

        {/* LEFT: Secondary Navigation Sidebar */}
        <div className="w-64 bg-stone-50 border-r border-stone-200 shrink-0 overflow-y-auto hidden md:block">
          <div className="p-4 space-y-1">
            
            <div className="text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-2 mt-4 px-3">Access Control</div>
            <button onClick={() => setActiveTab('admins')} className={`w-full text-left px-3 py-2 rounded-lg text-sm font-bold transition-colors ${activeTab === 'admins' ? 'bg-white text-[#1a1c1e] shadow-sm border border-stone-200' : 'text-stone-600 hover:bg-stone-200/50'}`}>Admin Users</button>
            <button onClick={() => setActiveTab('roles')} className={`w-full text-left px-3 py-2 rounded-lg text-sm font-bold transition-colors ${activeTab === 'roles' ? 'bg-white text-[#1a1c1e] shadow-sm border border-stone-200' : 'text-stone-600 hover:bg-stone-200/50'}`}>Roles & Permissions</button>
            <button onClick={() => setActiveTab('security')} className={`w-full text-left px-3 py-2 rounded-lg text-sm font-bold transition-colors ${activeTab === 'security' ? 'bg-white text-[#1a1c1e] shadow-sm border border-stone-200' : 'text-stone-600 hover:bg-stone-200/50'}`}>Security</button>
            
            <div className="text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-2 mt-6 px-3">Configuration</div>
            <button onClick={() => setActiveTab('general')} className={`w-full text-left px-3 py-2 rounded-lg text-sm font-bold transition-colors ${activeTab === 'general' ? 'bg-white text-[#1a1c1e] shadow-sm border border-stone-200' : 'text-stone-600 hover:bg-stone-200/50'}`}>General</button>
            <button onClick={() => setActiveTab('platform')} className={`w-full text-left px-3 py-2 rounded-lg text-sm font-bold transition-colors ${activeTab === 'platform' ? 'bg-white text-[#1a1c1e] shadow-sm border border-stone-200' : 'text-stone-600 hover:bg-stone-200/50'}`}>Platform & Bookings</button>
            
            <div className="text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-2 mt-6 px-3">Integrations</div>
            <button className="w-full text-left px-3 py-2 rounded-lg text-sm font-bold text-stone-500 hover:bg-stone-200/50 transition-colors">Payments</button>
            <button className="w-full text-left px-3 py-2 rounded-lg text-sm font-bold text-stone-500 hover:bg-stone-200/50 transition-colors">Integrations</button>
            
          </div>
        </div>

        {/* RIGHT: Active Setting Panel */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
          
          {/* ================= VIEW: ROLES ================= */}
          {activeTab === 'roles' && (
            <div className="space-y-6 max-w-5xl">
              
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-serif text-stone-900">Roles & Permissions</h2>
                  <p className="text-sm text-stone-500 mt-1">Manage what administrators are authorized to see and do.</p>
                </div>
                <button className="admin-button bg-[#1a1c1e] text-white px-4 py-2 rounded-lg text-xs font-bold shadow-sm">+ Create Role</button>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex gap-3 items-start shadow-sm">
                <span className="text-xl mt-0.5">ℹ️</span>
                <div>
                  <h4 className="font-bold text-blue-900 text-sm">Recommended: Least Privilege</h4>
                  <p className="text-xs text-blue-800 mt-1">Grant only the permissions required for the administrator's responsibilities. Avoid assigning Super Admin to daily operational roles.</p>
                </div>
              </div>

              <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm">
                <div className="grid grid-cols-12 gap-0 border-b border-stone-200 bg-stone-50 p-4">
                  <div className="col-span-4 font-bold text-stone-900">Role</div>
                  <div className="col-span-2 font-bold text-stone-500 text-xs uppercase tracking-wider">Users</div>
                  <div className="col-span-4 font-bold text-stone-500 text-xs uppercase tracking-wider">Description</div>
                  <div className="col-span-2 font-bold text-stone-500 text-xs uppercase tracking-wider text-right">Status</div>
                </div>

                <div className="grid grid-cols-12 gap-0 border-b border-stone-100 p-4 items-center hover:bg-stone-50 transition-colors cursor-pointer">
                  <div className="col-span-4 font-bold text-stone-900">Super Admin</div>
                  <div className="col-span-2 text-stone-600 font-mono text-xs">2</div>
                  <div className="col-span-4 text-stone-600 text-xs">Full authorized access to all systems and settings.</div>
                  <div className="col-span-2 text-right"><span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-emerald-200">Active</span></div>
                </div>

                <div className="grid grid-cols-12 gap-0 border-b border-stone-100 p-4 items-center bg-stone-50/50 hover:bg-stone-50 transition-colors cursor-pointer">
                  <div className="col-span-4 font-bold text-stone-900">Platform Admin</div>
                  <div className="col-span-2 text-stone-600 font-mono text-xs">3</div>
                  <div className="col-span-4 text-stone-600 text-xs">Platform configuration and feature management.</div>
                  <div className="col-span-2 text-right"><span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-emerald-200">Active</span></div>
                </div>

                <div className="grid grid-cols-12 gap-0 border-b border-stone-100 p-4 items-center hover:bg-stone-50 transition-colors cursor-pointer bg-blue-50/20 border-l-4 border-l-blue-500">
                  <div className="col-span-4 font-bold text-blue-900">Finance Admin</div>
                  <div className="col-span-2 text-stone-600 font-mono text-xs">4</div>
                  <div className="col-span-4 text-stone-600 text-xs">Payments, refunds, and financial operations.</div>
                  <div className="col-span-2 text-right"><span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-emerald-200">Active</span></div>
                </div>

                <div className="grid grid-cols-12 gap-0 border-b border-stone-100 p-4 items-center hover:bg-stone-50 transition-colors cursor-pointer">
                  <div className="col-span-4 font-bold text-stone-900">Support Admin</div>
                  <div className="col-span-2 text-stone-600 font-mono text-xs">12</div>
                  <div className="col-span-4 text-stone-600 text-xs">Customer support, messaging, and ticket resolution.</div>
                  <div className="col-span-2 text-right"><span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-emerald-200">Active</span></div>
                </div>
              </div>

              {/* Permission Editor for selected role */}
              <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl shadow-sm mt-8">
                <div className="p-5 border-b border-stone-200 flex justify-between items-center bg-stone-50 rounded-t-xl">
                  <div>
                    <h3 className="font-bold text-stone-900">Edit Permissions: Finance Admin</h3>
                    <p className="text-xs text-stone-500">Payments, refunds, and financial operations.</p>
                  </div>
                  <button className="text-stone-500 hover:text-stone-700 font-bold text-xs border border-stone-300 bg-white px-3 py-1.5 rounded transition-colors">Duplicate Role</button>
                </div>
                
                <div className="p-0 overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-white border-b border-stone-200">
                      <tr>
                        <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Module</th>
                        <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px] text-center">View</th>
                        <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px] text-center">Create</th>
                        <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px] text-center">Edit</th>
                        <th className="px-5 py-3 font-bold text-amber-600 uppercase tracking-wider text-[10px] text-center">Approve</th>
                        <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px] text-center">Delete</th>
                        <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px] text-center">Export</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      <tr className="admin-row">
                        <td className="px-5 py-4 font-bold text-stone-900">Payments & Transactions</td>
                        <td className="px-5 py-4 text-center"><input type="checkbox" defaultChecked className="accent-[#1a1c1e]" /></td>
                        <td className="px-5 py-4 text-center"><input type="checkbox" defaultChecked className="accent-[#1a1c1e]" /></td>
                        <td className="px-5 py-4 text-center"><input type="checkbox" defaultChecked className="accent-[#1a1c1e]" /></td>
                        <td className="px-5 py-4 text-center"><input type="checkbox" className="accent-[#1a1c1e]" /></td>
                        <td className="px-5 py-4 text-center"><input type="checkbox" className="accent-[#1a1c1e]" /></td>
                        <td className="px-5 py-4 text-center"><input type="checkbox" defaultChecked className="accent-[#1a1c1e]" /></td>
                      </tr>
                      <tr className="hover:bg-amber-50/30 bg-amber-50/10">
                        <td className="px-5 py-4 font-bold text-amber-900 flex items-center gap-1">Refunds <span>⚠️</span></td>
                        <td className="px-5 py-4 text-center"><input type="checkbox" defaultChecked className="accent-[#1a1c1e]" /></td>
                        <td className="px-5 py-4 text-center"><input type="checkbox" defaultChecked className="accent-[#1a1c1e]" /></td>
                        <td className="px-5 py-4 text-center"><input type="checkbox" defaultChecked className="accent-[#1a1c1e]" /></td>
                        <td className="px-5 py-4 text-center"><input type="checkbox" defaultChecked className="accent-[#1a1c1e]" /></td>
                        <td className="px-5 py-4 text-center"><input type="checkbox" className="accent-[#1a1c1e]" /></td>
                        <td className="px-5 py-4 text-center"><input type="checkbox" defaultChecked className="accent-[#1a1c1e]" /></td>
                      </tr>
                      <tr className="admin-row">
                        <td className="px-5 py-4 font-bold text-stone-900">Bookings</td>
                        <td className="px-5 py-4 text-center"><input type="checkbox" defaultChecked className="accent-[#1a1c1e]" /></td>
                        <td className="px-5 py-4 text-center"><input type="checkbox" className="accent-[#1a1c1e]" /></td>
                        <td className="px-5 py-4 text-center"><input type="checkbox" className="accent-[#1a1c1e]" /></td>
                        <td className="px-5 py-4 text-center"><input type="checkbox" className="accent-[#1a1c1e]" /></td>
                        <td className="px-5 py-4 text-center"><input type="checkbox" className="accent-[#1a1c1e]" /></td>
                        <td className="px-5 py-4 text-center"><input type="checkbox" defaultChecked className="accent-[#1a1c1e]" /></td>
                      </tr>
                      <tr className="admin-row">
                        <td className="px-5 py-4 font-bold text-stone-900">Host Payouts</td>
                        <td className="px-5 py-4 text-center"><input type="checkbox" defaultChecked className="accent-[#1a1c1e]" /></td>
                        <td className="px-5 py-4 text-center"><input type="checkbox" defaultChecked className="accent-[#1a1c1e]" /></td>
                        <td className="px-5 py-4 text-center"><input type="checkbox" defaultChecked className="accent-[#1a1c1e]" /></td>
                        <td className="px-5 py-4 text-center"><input type="checkbox" defaultChecked className="accent-[#1a1c1e]" /></td>
                        <td className="px-5 py-4 text-center"><input type="checkbox" className="accent-[#1a1c1e]" /></td>
                        <td className="px-5 py-4 text-center"><input type="checkbox" defaultChecked className="accent-[#1a1c1e]" /></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="p-4 bg-stone-50 border-t border-stone-200 flex justify-end gap-3 rounded-b-xl">
                  <button className="text-stone-600 font-bold px-4 py-2 text-sm hover:text-stone-900 transition-colors">Discard</button>
                  <button onClick={() => setShowRoleChangeConfirm(true)} className="admin-button bg-[#1a1c1e] text-white px-6 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-stone-800 transition-colors">Save Permissions</button>
                </div>
              </div>

            </div>
          )}

          {/* ================= VIEW: ADMIN USERS ================= */}
          {activeTab === 'admins' && (
             <div className="space-y-6 max-w-5xl">
              
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-serif text-stone-900">Administrator Accounts</h2>
                  <p className="text-sm text-stone-500 mt-1">Manage personnel access to the platform backend.</p>
                </div>
                <button className="admin-button bg-[#1a1c1e] text-white px-4 py-2 rounded-lg text-xs font-bold shadow-sm">+ Add Administrator</button>
              </div>

               <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm mt-4">
                <div className="p-4 border-b border-stone-200 bg-stone-50 flex justify-between items-center">
                  <div className="relative w-64">
                    <span className="absolute left-3 top-2 text-stone-400 text-sm">🔍</span>
                    <input type="text" placeholder="Search name or email..." className="w-full pl-9 pr-4 py-1.5 text-xs border border-stone-300 rounded-lg focus:outline-none focus:border-[#1a1c1e] bg-white" />
                  </div>
                </div>
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-white border-b border-stone-200">
                    <tr>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Admin</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Role</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Status</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">MFA</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Last Active</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    <tr className="admin-row">
                      <td className="px-5 py-4">
                        <div className="font-bold text-stone-900">Me (SA)</div>
                        <div className="text-xs text-stone-500">super@yatren.com</div>
                      </td>
                      <td className="px-5 py-4 font-bold text-stone-700 text-xs">Super Admin</td>
                      <td className="px-5 py-4"><span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase">Active</span></td>
                      <td className="px-5 py-4 text-emerald-600 font-bold text-xs">Enabled</td>
                      <td className="px-5 py-4 text-stone-500 text-xs font-mono">Just now</td>
                      <td className="px-5 py-4 text-stone-400 font-bold text-xs">Edit</td>
                    </tr>
                    <tr className="admin-row">
                      <td className="px-5 py-4">
                        <div className="font-bold text-stone-900">R. Singh</div>
                        <div className="text-xs text-stone-500">rsingh@yatren.com</div>
                      </td>
                      <td className="px-5 py-4 font-bold text-blue-700 text-xs">Finance Admin</td>
                      <td className="px-5 py-4"><span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase">Active</span></td>
                      <td className="px-5 py-4 text-emerald-600 font-bold text-xs">Enabled</td>
                      <td className="px-5 py-4 text-stone-500 text-xs font-mono">2h ago</td>
                      <td className="px-5 py-4 text-blue-600 font-bold text-xs cursor-pointer hover:underline">Edit</td>
                    </tr>
                    <tr className="admin-row">
                      <td className="px-5 py-4">
                        <div className="font-bold text-stone-900">A. Devi</div>
                        <div className="text-xs text-stone-500">adevi@yatren.com</div>
                      </td>
                      <td className="px-5 py-4 font-bold text-stone-700 text-xs">Support Admin</td>
                      <td className="px-5 py-4"><span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-amber-200">Pending</span></td>
                      <td className="px-5 py-4 text-stone-400 font-bold text-xs italic">Setup req.</td>
                      <td className="px-5 py-4 text-stone-500 text-xs font-mono">-</td>
                      <td className="px-5 py-4 text-stone-600 font-bold text-xs cursor-pointer hover:underline">Resend Invite</td>
                    </tr>
                  </tbody>
                </table>
               </div>
            </div>
          )}

          {/* ================= VIEW: SECURITY ================= */}
          {activeTab === 'security' && (
            <div className="space-y-6 max-w-4xl">
              <h2 className="text-xl font-serif text-stone-900">Authentication & Security</h2>
              <p className="text-sm text-stone-500 mt-1 mb-6">Manage global security policies for administrative access.</p>

              <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl shadow-sm p-6">
                <h3 className="font-bold text-stone-900 border-b border-stone-200 pb-3 mb-4">Multi-Factor Authentication</h3>
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <div className="font-bold text-sm">Enforce MFA for Administrators</div>
                    <div className="text-xs text-stone-500">Require two-step verification for all admin logins.</div>
                  </div>
                  <div className="bg-emerald-500 w-12 h-6 rounded-full relative cursor-pointer shadow-inner">
                    <div className="bg-white w-4 h-4 rounded-full absolute right-1 top-1 shadow"></div>
                  </div>
                </div>
              </div>

              <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl shadow-sm p-6">
                <h3 className="font-bold text-stone-900 border-b border-stone-200 pb-3 mb-4">Session Management</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-bold text-sm">Session Idle Timeout</div>
                      <div className="text-xs text-stone-500">Log out admins automatically after inactivity.</div>
                    </div>
                    <select className="border border-stone-300 rounded p-1.5 text-sm bg-white font-bold text-stone-700">
                      <option>15 Minutes</option>
                      <option>30 Minutes</option>
                      <option>1 Hour</option>
                    </select>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t border-stone-100">
                    <div>
                      <div className="font-bold text-sm">Max Session Duration</div>
                      <div className="text-xs text-stone-500">Require re-authentication regardless of activity.</div>
                    </div>
                    <select className="border border-stone-300 rounded p-1.5 text-sm bg-white font-bold text-stone-700">
                      <option>12 Hours</option>
                      <option>24 Hours</option>
                      <option>7 Days</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================= VIEW: PLATFORM & BOOKINGS ================= */}
          {activeTab === 'platform' && (
            <div className="space-y-6 max-w-4xl">
              <h2 className="text-xl font-serif text-stone-900">Platform Configuration</h2>
              <p className="text-sm text-stone-500 mt-1 mb-6">Manage global booking rules and platform behavior.</p>

              <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl shadow-sm p-6">
                <h3 className="font-bold text-stone-900 border-b border-stone-200 pb-3 mb-4 flex items-center gap-2"><span>🏨</span> Booking Rules</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-stone-900 mb-1">Default Cancellation Policy</label>
                    <p className="text-xs text-stone-500 mb-2">Applies to new host listings unless manually overridden.</p>
                    <select className="w-full border border-stone-300 rounded p-2 text-sm bg-white font-bold text-stone-700 outline-none focus:border-[#1a1c1e]">
                      <option>Flexible (Full refund up to 24h)</option>
                      <option>Moderate (Full refund up to 5 days)</option>
                      <option>Strict (50% refund up to 7 days)</option>
                    </select>
                  </div>

                  <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-sm">Require Host Approval</div>
                      <div className="text-xs text-stone-500">Disable instant book globally for all new listings.</div>
                    </div>
                    <div className="bg-stone-300 w-12 h-6 rounded-full relative cursor-pointer shadow-inner">
                      <div className="bg-white w-4 h-4 rounded-full absolute left-1 top-1 shadow"></div>
                    </div>
                  </div>
                </div>
              </div>

               <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl shadow-sm p-6">
                <h3 className="font-bold text-stone-900 border-b border-stone-200 pb-3 mb-4 flex items-center gap-2"><span>🛡️</span> Verification Configuration</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-bold text-sm">Require Identity Verification for Booking</div>
                      <div className="text-xs text-stone-500">Travelers must provide Government ID before booking stays.</div>
                    </div>
                    <div className="bg-emerald-500 w-12 h-6 rounded-full relative cursor-pointer shadow-inner">
                      <div className="bg-white w-4 h-4 rounded-full absolute right-1 top-1 shadow"></div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-stone-100">
                    <div>
                      <div className="font-bold text-sm">Require Manual Listing Approval</div>
                      <div className="text-xs text-stone-500">All new Host listings must pass Admin Review before publishing.</div>
                    </div>
                    <div className="bg-emerald-500 w-12 h-6 rounded-full relative cursor-pointer shadow-inner">
                      <div className="bg-white w-4 h-4 rounded-full absolute right-1 top-1 shadow"></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-stone-200 flex justify-end gap-3">
                <button className="text-stone-600 font-bold px-4 py-2 text-sm hover:text-stone-900 transition-colors">Discard Changes</button>
                <button className="admin-button bg-[#1a1c1e] text-white px-6 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-stone-800 transition-colors">Save Configuration</button>
              </div>

            </div>
          )}

        </div>

        {/* Modal: High Risk Confirmation */}
        {showRoleChangeConfirm && (
          <div className="absolute inset-0 bg-stone-900/40 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
            <div className="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden border border-stone-200">
              <div className="bg-amber-50 border-b border-amber-200 p-4 flex gap-3 items-start">
                <span className="text-2xl">⚠️</span>
                <div>
                  <h3 className="font-bold text-amber-900">High-Impact Permission</h3>
                  <p className="text-xs text-amber-800 mt-1">You are modifying a role containing sensitive permissions.</p>
                </div>
              </div>
              <div className="p-6">
                <p className="text-sm text-stone-700 mb-4">Adding the following permissions to <strong className="font-bold">Finance Admin</strong>:</p>
                <ul className="text-sm font-mono text-stone-600 space-y-2 mb-6">
                  <li className="flex items-center gap-2"><span className="text-emerald-500">+</span> Refund (Approve)</li>
                </ul>
                <div className="text-xs text-stone-500 italic mb-6">This action will be recorded in the audit log under your name.</div>
                
                <div className="flex justify-end gap-3">
                  <button onClick={() => setShowRoleChangeConfirm(false)} className="text-stone-600 font-bold px-4 py-2 text-sm hover:bg-stone-100 rounded transition-colors">Cancel</button>
                  <button onClick={() => setShowRoleChangeConfirm(false)} className="bg-amber-600 text-white px-6 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-amber-700 transition-colors">Confirm Role Change</button>
                </div>
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  )
}
