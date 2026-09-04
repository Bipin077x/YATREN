import { useState } from 'react'

export interface AdminDocumentsWorkspaceProps {
  onNavigate: (href: string) => void
}

type DocumentTab = 'library' | 'verification' | 'disputes' | 'quarantine'

export function AdminDocumentsWorkspace({ onNavigate }: AdminDocumentsWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<DocumentTab>('library')
  const [activeDocument, setActiveDocument] = useState<string | null>(null)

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

  const handleOpenDocument = (id: string | null) => {
    setActiveDocument(id)
  }

  return (
    <div className="min-h-screen bg-stone-100 font-sans text-stone-900 pb-24 lg:pb-0 flex flex-col overflow-hidden">
      <TopNav />

      {/* Sub Header for Documents Workspace */}
      <div className="bg-white border-b border-stone-200 shrink-0 shadow-sm z-40">
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-serif text-stone-900 mb-0.5 flex items-center gap-2">Documents & Files</h1>
            <p className="text-xs text-stone-500 font-medium">Securely manage platform documents, evidence, reports, and uploaded files.</p>
          </div>
          
          <div className="flex flex-col items-end gap-2">
            <div className="flex gap-4 text-xs font-bold overflow-x-auto hide-scrollbar w-full lg:w-auto">
              <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
                <span className="text-stone-400 uppercase tracking-wider text-[10px]">Total Files</span>
                <span className="text-stone-900 text-lg font-mono">245.2k</span>
              </div>
              <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
                <span className="text-amber-500 uppercase tracking-wider text-[10px]">Pending Review</span>
                <span className="text-amber-600 text-lg font-mono">42</span>
              </div>
              <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
                <span className="text-red-500 uppercase tracking-wider text-[10px]">Restricted</span>
                <span className="text-red-600 text-lg font-mono">1,104</span>
              </div>
              <div className="flex flex-col items-center px-4 shrink-0">
                <span className="text-stone-400 uppercase tracking-wider text-[10px]">Storage Used</span>
                <span className="text-stone-900 text-lg font-mono">1.2 TB</span>
              </div>
            </div>
          </div>
        </div>

        {/* View Toggle / Tabs */}
        {!activeDocument && (
          <div className="px-4 sm:px-6 lg:px-8 flex justify-between border-t border-stone-100 overflow-x-auto hide-scrollbar">
            <div className="flex gap-4">
              {[
                { id: 'library', label: 'File Library' },
                { id: 'verification', label: 'Identity & Verification' },
                { id: 'disputes', label: 'Evidence Repository' },
                { id: 'quarantine', label: 'Quarantined (0)' }
              ].map(tab => (
                <button 
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as DocumentTab)} 
                  className={`py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${activeTab === tab.id ? 'border-[#1a1c1e] text-stone-900' : 'border-transparent text-stone-500 hover:text-stone-700'}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 py-2">
              <button className="admin-button bg-[#1a1c1e] text-white px-4 py-1.5 rounded text-xs font-bold shadow-sm hover:bg-stone-800 transition-colors">
                + Upload Document
              </button>
            </div>
          </div>
        )}
      </div>

      <main className="flex-1 overflow-hidden flex flex-col relative">

        {/* Floating AI Assistant Callout */}
        <div className="absolute bottom-6 right-6 z-50 max-w-sm hidden md:block">
          <div className="bg-white border border-stone-200 shadow-xl rounded-2xl p-4">
            <h3 className="font-bold text-stone-900 flex items-center gap-2 mb-2"><span className="text-xl">🤖</span> Document Assistant</h3>
            <p className="text-xs text-stone-600 mb-3">Ask for help summarizing contracts or locating specific evidence.</p>
            <div className="space-y-2">
              <button className="text-[10px] text-left font-bold text-stone-700 bg-stone-50 border border-stone-200 p-2 rounded-lg hover:bg-stone-100 w-full transition-colors">"Summarize the cancellation policy changes in version 2.4."</button>
            </div>
          </div>
        </div>

        {/* ================= VIEW: FILE LIBRARY ================= */}
        {activeTab === 'library' && !activeDocument && (
          <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 max-w-[1800px] mx-auto w-full custom-scrollbar space-y-6">
            
            <div className="flex justify-between items-center bg-white p-3 rounded-xl border border-stone-200 shadow-sm flex-col lg:flex-row gap-4">
              <div className="relative w-full lg:w-96">
                <span className="absolute left-3 top-2 text-stone-400 text-sm">🔍</span>
                <input type="text" placeholder="Search filename, ID, owner..." className="w-full pl-9 pr-4 py-2 text-sm border border-stone-300 rounded-lg focus:outline-none focus:border-[#1a1c1e] bg-white" />
              </div>
              <div className="flex gap-2 w-full lg:w-auto overflow-x-auto hide-scrollbar">
                <select className="bg-white border border-stone-300 rounded-lg text-xs font-bold py-2 px-3 outline-none shrink-0">
                  <option>All Document Types</option>
                  <option>Identity</option>
                  <option>Business</option>
                  <option>Safety</option>
                  <option>Financial</option>
                </select>
                <select className="bg-white border border-stone-300 rounded-lg text-xs font-bold py-2 px-3 outline-none shrink-0">
                  <option>All Statuses</option>
                  <option>Under Review</option>
                  <option>Verified</option>
                  <option>Expiring</option>
                </select>
                <select className="bg-white border border-stone-300 rounded-lg text-xs font-bold py-2 px-3 outline-none shrink-0">
                  <option>All Access Levels</option>
                  <option>Public</option>
                  <option>Internal</option>
                  <option>Restricted</option>
                </select>
              </div>
            </div>

            <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-stone-50 border-b border-stone-200">
                    <tr>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">File</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Type</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Owner</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Category</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Status</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Access</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {/* Identity - Restricted */}
                    <tr className="hover:bg-red-50/30 transition-colors cursor-pointer border-l-2 border-l-red-500 bg-red-50/10" onClick={() => handleOpenDocument('DOC-94212')}>
                      <td className="px-5 py-4">
                        <div className="font-bold text-stone-900 flex items-center gap-2"><span>🔒</span> govt_id_front.jpg</div>
                        <div className="text-[10px] text-stone-500 font-mono">ID: DOC-94212 • 2.4 MB</div>
                      </td>
                      <td className="px-5 py-4 font-bold text-stone-700 text-xs">Govt ID</td>
                      <td className="px-5 py-4 text-stone-600 text-xs">M. Kumar (Host)</td>
                      <td className="px-5 py-4 text-stone-600 text-xs">Verification</td>
                      <td className="px-5 py-4"><span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-amber-200">Pending Review</span></td>
                      <td className="px-5 py-4"><span className="bg-stone-800 text-white px-2 py-0.5 rounded font-bold text-[10px] uppercase">Restricted</span></td>
                    </tr>

                    {/* Dispute Evidence - Internal */}
                    <tr className="admin-row transition-colors cursor-pointer border-l-2 border-l-transparent">
                      <td className="px-5 py-4">
                        <div className="font-bold text-stone-900 flex items-center gap-2"><span>📄</span> room_damage_photo.pdf</div>
                        <div className="text-[10px] text-stone-500 font-mono">ID: DOC-94210 • 1.1 MB</div>
                      </td>
                      <td className="px-5 py-4 font-bold text-stone-700 text-xs">Damage Claim</td>
                      <td className="px-5 py-4 text-stone-600 text-xs">S. Devi (Host)</td>
                      <td className="px-5 py-4 text-stone-600 text-xs">Dispute Evidence</td>
                      <td className="px-5 py-4"><span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-blue-200">Verified</span></td>
                      <td className="px-5 py-4"><span className="bg-stone-200 text-stone-700 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-stone-300">Internal</span></td>
                    </tr>
                    
                    {/* Policy Document - Public */}
                    <tr className="admin-row transition-colors cursor-pointer border-l-2 border-l-transparent">
                      <td className="px-5 py-4">
                        <div className="font-bold text-stone-900 flex items-center gap-2"><span>📄</span> marketplace_terms_v2.pdf</div>
                        <div className="text-[10px] text-stone-500 font-mono">ID: DOC-90111 • 450 KB</div>
                      </td>
                      <td className="px-5 py-4 font-bold text-stone-700 text-xs">Platform Policy</td>
                      <td className="px-5 py-4 text-stone-600 text-xs">System</td>
                      <td className="px-5 py-4 text-stone-600 text-xs">Legal</td>
                      <td className="px-5 py-4"><span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-emerald-200">Active</span></td>
                      <td className="px-5 py-4"><span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-emerald-200">Public</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* ================= VIEW: DOCUMENT DETAIL ================= */}
        {activeDocument === 'DOC-94212' && (
          <div className="flex-1 flex flex-col lg:flex-row overflow-hidden max-w-[1800px] mx-auto w-full">
            
            {/* LEFT: Viewer & Context */}
            <div className="flex-1 bg-stone-900 flex flex-col min-w-0">
              <div className="p-4 border-b border-stone-800 flex items-center justify-between sticky top-0 z-10">
                <div className="flex items-center gap-4">
                  <button onClick={() => setActiveDocument(null)} className="text-stone-400 hover:text-white font-bold text-xs flex items-center gap-1 transition-colors">← Back</button>
                  <div className="flex items-center gap-2">
                    <span className="text-xl">🔒</span>
                    <h2 className="text-white font-bold text-sm">govt_id_front.jpg</h2>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="bg-stone-800 text-stone-300 px-3 py-1.5 rounded text-xs font-bold hover:bg-stone-700 transition-colors">Print</button>
                  <button className="bg-stone-800 text-stone-300 px-3 py-1.5 rounded text-xs font-bold hover:bg-stone-700 transition-colors">Download</button>
                </div>
              </div>

              <div className="flex-1 flex items-center justify-center p-8 overflow-y-auto custom-scrollbar relative">
                {/* Watermark overlay */}
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden opacity-5 z-10">
                  <div className="text-white text-6xl font-bold -rotate-45 whitespace-nowrap">AUTHORIZED ADMIN PREVIEW ONLY</div>
                </div>
                
                {/* Mock Image Content */}
                <div className="max-w-xl w-full aspect-[1.6/1] bg-stone-300 rounded-lg shadow-2xl relative overflow-hidden flex flex-col items-center justify-center border-4 border-stone-200">
                  <div className="text-stone-400 text-6xl mb-4">🪪</div>
                  <div className="text-stone-500 font-bold uppercase tracking-widest text-sm">Valid ID Document</div>
                  {/* PII Masking */}
                  <div className="absolute top-12 right-12 w-24 h-32 bg-stone-400 rounded"></div>
                  <div className="absolute bottom-12 left-12 w-64 h-6 bg-stone-400 rounded"></div>
                  <div className="absolute bottom-24 left-12 w-48 h-6 bg-stone-400 rounded"></div>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 text-white text-[10px] font-mono px-3 py-1 rounded backdrop-blur-sm">Masked for Privacy</div>
                </div>
              </div>
            </div>

            {/* RIGHT: Document Metadata & Actions */}
            <div className="w-full lg:w-[380px] bg-white border-l border-stone-200 flex flex-col shrink-0 custom-scrollbar overflow-y-auto">
              
              <div className="p-5 border-b border-stone-200 bg-stone-50">
                <div className="flex justify-between items-start mb-2">
                  <span className="bg-stone-800 text-white px-2 py-0.5 rounded font-bold text-[10px] uppercase">Restricted</span>
                  <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-emerald-200">Clean</span>
                </div>
                <h3 className="font-serif text-lg text-stone-900 mb-1">Identity Verification</h3>
                <p className="text-xs text-stone-500 font-mono mb-4">DOC-94212</p>

                <div className="bg-amber-50 border border-amber-200 rounded p-3 flex gap-2 items-start mb-4">
                  <span className="text-sm">⚠️</span>
                  <div>
                    <h4 className="font-bold text-amber-900 text-xs uppercase tracking-wider mb-0.5">Need-To-Know Access</h4>
                    <p className="text-[10px] text-amber-800">Your access to this sensitive identity document is currently being logged for audit purposes.</p>
                  </div>
                </div>
              </div>

              <div className="p-5 border-b border-stone-200 space-y-4">
                <h4 className="font-bold text-stone-900 text-xs uppercase tracking-wider mb-2">Metadata</h4>
                
                <div className="flex justify-between">
                  <span className="text-xs text-stone-500">File Type</span>
                  <span className="text-xs font-bold text-stone-900">JPEG Image</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs text-stone-500">File Size</span>
                  <span className="text-xs font-bold text-stone-900">2.4 MB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs text-stone-500">Uploaded</span>
                  <span className="text-xs font-bold text-stone-900 font-mono">Aug 27, 2026</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs text-stone-500">Checksum (SHA256)</span>
                  <span className="text-[10px] font-bold text-stone-900 font-mono truncate w-32 text-right">a8f9c2e1b4...</span>
                </div>
              </div>

              <div className="p-5 border-b border-stone-200">
                <h4 className="font-bold text-stone-900 text-xs uppercase tracking-wider mb-3">Related Entities</h4>
                
                <div className="bg-stone-50 border border-stone-200 rounded p-3 shadow-sm cursor-pointer hover:border-stone-300 transition-colors mb-2">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500">Owner / Host</span>
                    <span className="text-[10px] font-mono text-stone-400">USR-841</span>
                  </div>
                  <div className="font-bold text-stone-900 text-xs">M. Kumar</div>
                  <div className="text-[10px] text-stone-500 mt-1">Verification Status: <span className="text-amber-600 font-bold">Pending Review</span></div>
                </div>
              </div>

              {/* Actions Box */}
              <div className="p-5 mt-auto bg-stone-50 border-t border-stone-200">
                <h4 className="font-bold text-stone-900 text-xs uppercase tracking-wider mb-3">Verification Action</h4>
                <div className="space-y-2">
                  <button className="w-full bg-emerald-600 text-white hover:bg-emerald-700 font-bold py-2.5 rounded-lg text-sm shadow-sm transition-colors">
                    Approve Document
                  </button>
                  <button className="w-full bg-white border border-stone-300 text-stone-800 hover:bg-stone-50 font-bold py-2.5 rounded-lg text-sm shadow-sm transition-colors">
                    Request Better Copy
                  </button>
                  <button className="w-full text-red-600 hover:text-red-700 font-bold py-2 text-xs transition-colors mt-2">
                    Reject & Flag Account
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

      </main>
    </div>
  )
}
