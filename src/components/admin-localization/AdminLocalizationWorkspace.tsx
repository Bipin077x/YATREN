import { useState } from 'react'

export interface AdminLocalizationWorkspaceProps {
  onNavigate: (href: string) => void
}

type LocTab = 'overview' | 'languages' | 'translations' | 'review'

export function AdminLocalizationWorkspace({ onNavigate }: AdminLocalizationWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<LocTab>('overview')
  const [activeKey, setActiveKey] = useState<string | null>(null)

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

  const handleOpenTranslation = (id: string | null) => {
    setActiveKey(id)
  }

  return (
    <div className="min-h-screen bg-stone-100 font-sans text-stone-900 pb-24 lg:pb-0 flex flex-col overflow-hidden">
      <TopNav />

      {/* Sub Header for Localization */}
      <div className="bg-white border-b border-stone-200 shrink-0 shadow-sm z-40">
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-serif text-stone-900 mb-0.5 flex items-center gap-2">Localization & Languages</h1>
            <p className="text-xs text-stone-500 font-medium">Manage multilingual content, regional formats, and translation quality.</p>
          </div>
          
          <div className="flex flex-col items-end gap-2">
            <div className="flex gap-4 text-xs font-bold overflow-x-auto hide-scrollbar w-full lg:w-auto">
              <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
                <span className="text-stone-400 uppercase tracking-wider text-[10px]">Active Languages</span>
                <span className="text-stone-900 text-lg font-mono">4</span>
              </div>
              <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
                <span className="text-emerald-500 uppercase tracking-wider text-[10px]">Avg Coverage</span>
                <span className="text-emerald-600 text-lg font-mono">92%</span>
              </div>
              <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
                <span className="text-amber-500 uppercase tracking-wider text-[10px]">Needs Review</span>
                <span className="text-amber-600 text-lg font-mono">156</span>
              </div>
              <div className="flex flex-col items-center px-4 shrink-0">
                <span className="text-red-500 uppercase tracking-wider text-[10px]">Missing (Core)</span>
                <span className="text-red-600 text-lg font-mono">12</span>
              </div>
            </div>
          </div>
        </div>

        {/* View Toggle / Tabs */}
        {!activeKey && (
          <div className="px-4 sm:px-6 lg:px-8 flex justify-between border-t border-stone-100 overflow-x-auto hide-scrollbar">
            <div className="flex gap-4">
              {[
                { id: 'overview', label: 'Coverage & Analytics' },
                { id: 'languages', label: 'Language Configuration' },
                { id: 'translations', label: 'Translation Library' },
                { id: 'review', label: 'Review Queue' }
              ].map(tab => (
                <button 
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as LocTab)} 
                  className={`py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${activeTab === tab.id ? 'border-[#1a1c1e] text-stone-900' : 'border-transparent text-stone-500 hover:text-stone-700'}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 py-2">
              <button className="bg-white border border-stone-300 text-stone-700 px-4 py-1.5 rounded text-xs font-bold shadow-sm hover:bg-stone-50 transition-colors">
                Export Translations
              </button>
              <button className="admin-button bg-[#1a1c1e] text-white px-4 py-1.5 rounded text-xs font-bold shadow-sm hover:bg-stone-800 transition-colors">
                + Add Language
              </button>
            </div>
          </div>
        )}
      </div>

      <main className="flex-1 overflow-hidden flex flex-col relative">

        {/* ================= VIEW: OVERVIEW ================= */}
        {activeTab === 'overview' && !activeKey && (
          <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 max-w-[1800px] mx-auto w-full custom-scrollbar space-y-6">
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm flex flex-col">
                <div className="p-4 border-b border-stone-200 bg-stone-50">
                  <h3 className="font-bold text-stone-900">Translation Coverage by Language</h3>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-center space-y-6">
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <div className="flex items-center gap-2"><span className="text-stone-900">Hindi (hi-IN)</span> <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded text-[10px] uppercase border border-emerald-200">Active</span></div>
                      <span className="font-mono text-stone-900">98% Fully Translated</span>
                    </div>
                    <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden flex">
                      <div className="bg-emerald-500 w-[98%] h-full"></div>
                      <div className="bg-amber-400 w-[1%] h-full"></div>
                      <div className="bg-red-500 w-[1%] h-full"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <div className="flex items-center gap-2"><span className="text-stone-900">Bengali (bn-IN)</span> <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded text-[10px] uppercase border border-emerald-200">Active</span></div>
                      <span className="font-mono text-stone-900">92% Fully Translated</span>
                    </div>
                    <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden flex">
                      <div className="bg-emerald-500 w-[92%] h-full"></div>
                      <div className="bg-amber-400 w-[5%] h-full"></div>
                      <div className="bg-red-500 w-[3%] h-full"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <div className="flex items-center gap-2"><span className="text-stone-900">Santali (sat-IN)</span> <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded text-[10px] uppercase border border-amber-200">Beta</span></div>
                      <span className="font-mono text-stone-900">45% Fully Translated</span>
                    </div>
                    <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden flex">
                      <div className="bg-emerald-500 w-[45%] h-full"></div>
                      <div className="bg-amber-400 w-[20%] h-full"></div>
                      <div className="bg-red-500 w-[35%] h-full"></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm">
                <div className="p-4 border-b border-stone-200 bg-stone-50 flex justify-between items-center">
                  <h3 className="font-bold text-stone-900">Missing Critical Content</h3>
                  <button className="text-[10px] text-stone-500 font-bold uppercase tracking-wider hover:text-stone-900">View Queue</button>
                </div>
                <div className="divide-y divide-stone-100">
                  <div className="p-4 hover:bg-stone-50 transition-colors cursor-pointer" onClick={() => handleOpenTranslation('auth.mfa.warning')}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="bg-red-100 text-red-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-red-200">Security</span>
                      <span className="text-xs font-bold text-stone-900">Missing Translation in Santali</span>
                    </div>
                    <p className="text-xs text-stone-600">The MFA recovery key warning message has not been translated. Reverting to English fallback.</p>
                    <div className="text-[10px] text-stone-400 font-mono mt-2">Key: auth.mfa.warning_description</div>
                  </div>
                  <div className="p-4 hover:bg-stone-50 transition-colors cursor-pointer">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-amber-200">Legal</span>
                      <span className="text-xs font-bold text-stone-900">T&C Update Needs Review in Hindi</span>
                    </div>
                    <p className="text-xs text-stone-600">Recent policy changes generated AI drafts in Hindi that require human approval before publishing.</p>
                    <div className="text-[10px] text-stone-400 font-mono mt-2">Module: Legal Policies</div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* ================= VIEW: TRANSLATIONS ================= */}
        {activeTab === 'translations' && !activeKey && (
          <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 max-w-[1800px] mx-auto w-full custom-scrollbar space-y-6">
            
            <div className="flex justify-between items-center bg-white p-3 rounded-xl border border-stone-200 shadow-sm flex-col lg:flex-row gap-4">
              <div className="relative w-full lg:w-96">
                <span className="absolute left-3 top-2 text-stone-400 text-sm">🔍</span>
                <input type="text" placeholder="Search by key, source text, or translation..." className="w-full pl-9 pr-4 py-2 text-sm border border-stone-300 rounded-lg focus:outline-none focus:border-[#1a1c1e] bg-white" />
              </div>
              <div className="flex gap-2 w-full lg:w-auto overflow-x-auto hide-scrollbar">
                <select className="bg-white border border-stone-300 rounded-lg text-xs font-bold py-2 px-3 outline-none shrink-0">
                  <option>Language: Hindi (hi-IN)</option>
                  <option>Language: Bengali (bn-IN)</option>
                  <option>Language: Santali (sat-IN)</option>
                </select>
                <select className="bg-white border border-stone-300 rounded-lg text-xs font-bold py-2 px-3 outline-none shrink-0">
                  <option>Status: All</option>
                  <option>Status: Needs Review</option>
                  <option>Status: Missing</option>
                </select>
              </div>
            </div>

            <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-stone-50 border-b border-stone-200">
                    <tr>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Translation Key</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Source Text (English)</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Hindi Translation</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    
                    {/* Approved string */}
                    <tr className="admin-row transition-colors cursor-pointer border-l-2 border-l-transparent" onClick={() => handleOpenTranslation('nav.destinations')}>
                      <td className="px-5 py-4 text-xs font-mono font-bold text-stone-600">nav.main.destinations</td>
                      <td className="px-5 py-4">Destinations</td>
                      <td className="px-5 py-4">गंतव्य</td>
                      <td className="px-5 py-4"><span className="flex items-center gap-1 text-[10px] font-bold text-emerald-700 uppercase tracking-wider">🟢 Approved</span></td>
                    </tr>
                    
                    {/* Placeholder string */}
                    <tr className="admin-row transition-colors cursor-pointer border-l-2 border-l-transparent" onClick={() => handleOpenTranslation('booking.welcome')}>
                      <td className="px-5 py-4 text-xs font-mono font-bold text-stone-600">booking.welcome_message</td>
                      <td className="px-5 py-4">Welcome to {'{{eco_stay_name}}'}, {'{{traveler_name}}'}!</td>
                      <td className="px-5 py-4">{'{{eco_stay_name}}'} में आपका स्वागत है, {'{{traveler_name}}'}!</td>
                      <td className="px-5 py-4"><span className="flex items-center gap-1 text-[10px] font-bold text-emerald-700 uppercase tracking-wider">🟢 Approved</span></td>
                    </tr>

                    {/* Needs Review AI Draft */}
                    <tr className="hover:bg-amber-50/30 transition-colors cursor-pointer border-l-2 border-l-amber-500 bg-amber-50/10" onClick={() => handleOpenTranslation('auth.mfa.warning')}>
                      <td className="px-5 py-4 text-xs font-mono font-bold text-stone-600">auth.mfa.warning_description</td>
                      <td className="px-5 py-4 truncate max-w-[200px]">Save this recovery key in a secure location...</td>
                      <td className="px-5 py-4 truncate max-w-[200px] text-stone-500 italic">इस रिकवरी कुंजी को एक सुरक्षित स्थान पर सहेजें...</td>
                      <td className="px-5 py-4"><span className="flex items-center gap-1 text-[10px] font-bold text-amber-700 uppercase tracking-wider">🤖 AI Draft (Review)</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* ================= VIEW: TRANSLATION EDITOR ================= */}
        {activeKey === 'auth.mfa.warning' && (
          <div className="flex-1 flex flex-col lg:flex-row overflow-hidden max-w-[1800px] mx-auto w-full">
            
            {/* LEFT: Editor */}
            <div className="flex-1 bg-white flex flex-col min-w-0 overflow-y-auto custom-scrollbar p-6 lg:p-10 border-r border-stone-200">
              
              <div className="mb-6 pb-4 border-b border-stone-200">
                <button onClick={() => setActiveKey(null)} className="text-stone-500 hover:text-stone-900 font-bold text-xs mb-4 flex items-center gap-1">← Back to Translations</button>
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-xl font-mono text-stone-900 mb-2">auth.mfa.warning_description</h2>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold bg-stone-100 text-stone-600 px-2 py-0.5 rounded border border-stone-200">Module: Security / Auth</span>
                      <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-amber-200">Needs Review</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="bg-white border border-red-300 text-red-700 px-4 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-red-50 transition-colors">Reject Translation</button>
                    <button className="admin-button bg-[#1a1c1e] text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-stone-800 transition-colors">Approve & Publish</button>
                  </div>
                </div>
              </div>

              <div className="space-y-8 max-w-3xl">
                
                {/* Source */}
                <div>
                  <h3 className="font-bold text-stone-900 text-sm border-b border-stone-100 pb-2 mb-3">Source Text (English)</h3>
                  <div className="bg-stone-50 border border-stone-200 rounded p-4 text-sm text-stone-800">
                    Save this recovery key in a secure location. If you lose access to your authenticator app, this key will be the <strong className="text-red-700 font-bold">only way</strong> to recover your account.
                  </div>
                </div>

                {/* Target Editor */}
                <div>
                  <h3 className="font-bold text-stone-900 text-sm border-b border-stone-100 pb-2 mb-3 flex items-center justify-between">
                    <span>Hindi Translation (hi-IN)</span>
                    <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider flex items-center gap-1"><span className="text-sm">🤖</span> AI Draft Generated</span>
                  </h3>
                  <textarea 
                    className="w-full border border-stone-300 rounded-lg p-4 text-sm bg-white font-serif text-stone-900 outline-none focus:border-[#1a1c1e] min-h-[120px]" 
                    defaultValue="इस रिकवरी कुंजी को एक सुरक्षित स्थान पर सहेजें। यदि आप अपने ऑथेंटिकेटर ऐप तक पहुंच खो देते हैं, तो यह कुंजी आपके खाते को पुनर्प्राप्त करने का एकमात्र तरीका होगी।"
                  ></textarea>
                  
                  <div className="mt-3 bg-blue-50 border border-blue-200 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-blue-700 font-bold text-xs">Cultural & Safety Note</span>
                    </div>
                    <p className="text-[10px] text-blue-800">This is critical security text. Ensure the translation accurately conveys the absolute necessity (the "only way") of saving the key without causing undue panic.</p>
                  </div>
                </div>

              </div>
            </div>

            {/* RIGHT: Context & QA Panel */}
            <div className="w-full lg:w-[480px] bg-stone-50 flex flex-col shrink-0 custom-scrollbar overflow-y-auto border-l border-stone-200 p-6">
              <h3 className="font-bold text-stone-900 text-sm mb-4 uppercase tracking-wider text-[10px] text-stone-500">UI Context Preview</h3>
              
              <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 shadow-sm rounded-xl p-6 flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600 mb-4">
                  <span className="text-2xl">⚠️</span>
                </div>
                <h4 className="font-bold text-stone-900 mb-2">रिकवरी कुंजी सहेजें</h4>
                <p className="text-xs text-stone-600 leading-relaxed">
                  इस रिकवरी कुंजी को एक सुरक्षित स्थान पर सहेजें। यदि आप अपने ऑथेंटिकेटर ऐप तक पहुंच खो देते हैं, तो यह कुंजी आपके खाते को पुनर्प्राप्त करने का एकमात्र तरीका होगी।
                </p>
                <div className="mt-6 w-full p-3 bg-stone-100 rounded border border-stone-200 font-mono text-sm text-stone-900 font-bold tracking-widest">
                  AB12-CD34-EF56
                </div>
                <button className="admin-button mt-4 w-full bg-[#1a1c1e] text-white py-2 rounded text-xs font-bold opacity-50 cursor-not-allowed">
                  मैंने इसे सहेज लिया है
                </button>
              </div>

              <h3 className="font-bold text-stone-900 text-sm mt-8 mb-4 uppercase tracking-wider text-[10px] text-stone-500">Validation Checks</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-emerald-600">✅</span>
                  <span className="font-bold text-stone-700">No missing variables</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-emerald-600">✅</span>
                  <span className="font-bold text-stone-700">Text length within limits</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-amber-500">⚠️</span>
                  <span className="font-bold text-stone-700">Safety Policy string (Human Review Required)</span>
                </div>
              </div>
            </div>
            
          </div>
        )}

      </main>
    </div>
  )
}
