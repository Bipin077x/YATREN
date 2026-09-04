import { useState } from 'react'

export interface AdminVerificationWorkspaceProps {
  onNavigate: (href: string) => void
}

export function AdminVerificationWorkspace({ onNavigate }: AdminVerificationWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<'queue' | 'workspace'>('workspace')
  const [aiAnalysisOpen, setAiAnalysisOpen] = useState(false)
  const [decisionModal, setDecisionModal] = useState<'none' | 'approve' | 'reject' | 'changes'>('none')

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

      {/* Sub Header for Verification */}
      <div className="bg-white border-b border-stone-200 shrink-0 shadow-sm z-40">
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-serif text-stone-900 mb-0.5">Verification & Moderation</h1>
            <p className="text-xs text-stone-500 font-medium">Review submitted information, evidence, and reports before making platform decisions.</p>
          </div>
          <div className="flex gap-4 text-xs font-bold">
            <div className="flex flex-col items-center px-4 border-r border-stone-200">
              <span className="text-stone-400 uppercase tracking-wider text-[10px]">Pending</span>
              <span className="text-stone-900 text-lg">42</span>
            </div>
            <div className="flex flex-col items-center px-4 border-r border-stone-200">
              <span className="text-red-400 uppercase tracking-wider text-[10px]">High Priority</span>
              <span className="text-red-600 text-lg">8</span>
            </div>
            <div className="flex flex-col items-center px-4">
              <span className="text-amber-500 uppercase tracking-wider text-[10px]">Overdue</span>
              <span className="text-amber-600 text-lg">3</span>
            </div>
          </div>
        </div>
      </div>

      <main className="flex-1 overflow-hidden flex flex-col">
        {/* Workspace Layout - 3 Columns Desktop */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden max-w-[1800px] mx-auto w-full">
          
          {/* ================= LEFT COLUMN: ENTITY INFORMATION ================= */}
          <div className="w-full lg:w-[350px] xl:w-[400px] bg-stone-50 border-r border-stone-200 flex flex-col overflow-y-auto shrink-0 custom-scrollbar">
            <div className="p-5 border-b border-stone-200 bg-white">
              <div className="flex justify-between items-start mb-3">
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">Sustainability Review</span>
                <span className="bg-red-100 text-red-800 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">High Priority</span>
              </div>
              <h2 className="text-xl font-bold text-stone-900 mb-1">Netarhat Forest Lodge</h2>
              <div className="text-xs font-mono text-stone-500 mb-3">REF-ECO-99214</div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between border-b border-stone-100 pb-2">
                  <span className="text-stone-500">Applicant:</span>
                  <span className="font-bold">Rahul Sharma</span>
                </div>
                <div className="flex justify-between border-b border-stone-100 pb-2">
                  <span className="text-stone-500">Entity Type:</span>
                  <span className="font-bold">Eco Stay</span>
                </div>
                <div className="flex justify-between border-b border-stone-100 pb-2">
                  <span className="text-stone-500">Submitted:</span>
                  <span className="font-bold">Aug 26, 2026</span>
                </div>
                <div className="flex justify-between pb-2">
                  <span className="text-stone-500">Status:</span>
                  <span className="font-bold text-amber-600">In Review</span>
                </div>
              </div>
            </div>

            <div className="p-5 flex-1">
              <h3 className="font-bold text-stone-900 text-sm mb-4 uppercase tracking-wider">Verification Summary</h3>
              <div className="space-y-3">
                {[
                  { label: 'Identity', status: 'Verified', color: 'emerald' },
                  { label: 'Business', status: 'Verified', color: 'emerald' },
                  { label: 'Location', status: 'Verified', color: 'emerald' },
                  { label: 'Safety', status: 'Verified', color: 'emerald' },
                  { label: 'Sustainability', status: 'Pending Review', color: 'amber', active: true }
                ].map(item => (
                  <div key={item.label} className={`flex justify-between items-center p-3 rounded-lg border ${item.active ? 'border-amber-300 bg-amber-50 shadow-sm' : 'border-stone-200 bg-white'}`}>
                    <span className="text-sm font-bold text-stone-700">{item.label}</span>
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-${item.color}-100 text-${item.color}-800`}>
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <h3 className="font-bold text-stone-900 text-sm mb-3 uppercase tracking-wider">Review Timeline</h3>
                <div className="relative border-l-2 border-stone-200 ml-3 pl-4 space-y-4 text-xs">
                  <div className="relative">
                    <div className="absolute -left-[23px] w-3 h-3 bg-stone-300 rounded-full"></div>
                    <div className="font-bold text-stone-700">Aug 26 · Submitted</div>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-[23px] w-3 h-3 bg-stone-300 rounded-full"></div>
                    <div className="font-bold text-stone-700">Aug 26 · Assigned to Admin SA</div>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-[23px] w-3 h-3 bg-emerald-500 rounded-full border-2 border-white shadow-sm"></div>
                    <div className="font-bold text-emerald-700">Aug 27 · Documents In Review</div>
                    <div className="text-stone-500 mt-1">Reviewing sustainability claims and evidence.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ================= CENTER COLUMN: EVIDENCE VIEWER ================= */}
          <div className="flex-1 bg-stone-200/50 flex flex-col relative overflow-hidden">
            {/* Toolbar */}
            <div className="bg-white border-b border-stone-200 p-3 flex justify-between items-center shrink-0">
              <div className="flex gap-2">
                <button className="px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold rounded transition-colors">Document 1 of 2</button>
                <button className="px-3 py-1.5 bg-white border border-stone-200 hover:bg-stone-50 text-stone-700 text-xs font-bold rounded transition-colors">Metadata</button>
              </div>
              <div className="flex gap-2">
                <button className="w-8 h-8 flex items-center justify-center bg-white border border-stone-200 rounded hover:bg-stone-50" title="Zoom Out">-</button>
                <button className="w-8 h-8 flex items-center justify-center bg-white border border-stone-200 rounded hover:bg-stone-50" title="Zoom In">+</button>
                <button className="w-8 h-8 flex items-center justify-center bg-white border border-stone-200 rounded hover:bg-stone-50" title="Rotate">↻</button>
                <button className="w-8 h-8 flex items-center justify-center bg-white border border-stone-200 rounded hover:bg-stone-50 ml-4" title="Download">⬇</button>
              </div>
            </div>

            {/* Document Viewer Area */}
            <div className="flex-1 overflow-auto p-4 md:p-8 flex items-center justify-center">
              {/* Mock Certificate PDF/Image */}
              <div className="bg-white shadow-xl max-w-2xl w-full aspect-[1/1.4] relative p-12 border border-stone-200">
                <div className="absolute inset-0 border-8 border-double border-[#1a3d2b]/20 m-6 pointer-events-none"></div>
                <div className="text-center space-y-6">
                  <div className="w-20 h-20 bg-emerald-100 text-emerald-800 rounded-full mx-auto flex items-center justify-center text-3xl">🌿</div>
                  <h1 className="text-3xl font-serif text-[#1a3d2b]">Certificate of Renewable Energy</h1>
                  <p className="text-stone-600 font-medium">This document certifies that</p>
                  <h2 className="text-2xl font-bold text-stone-900 border-b border-stone-300 pb-2 inline-block">Netarhat Forest Lodge</h2>
                  <p className="text-stone-600 text-sm leading-relaxed max-w-md mx-auto">
                    Operates an off-grid 15kW Solar Photovoltaic system, providing 100% of their operational energy requirements without reliance on fossil fuels.
                  </p>
                  <div className="flex justify-between items-end mt-20 pt-8 border-t border-stone-200">
                    <div className="text-left">
                      <div className="text-xs text-stone-500 uppercase font-bold">Issued By</div>
                      <div className="font-bold text-stone-900">Jharkhand Renewable Energy Agency</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-stone-500 uppercase font-bold">Valid Until</div>
                      <div className="font-bold text-stone-900">Dec 2027</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Assistant Overlay */}
            {aiAnalysisOpen && (
              <div className="absolute bottom-4 left-4 right-4 bg-white rounded-xl shadow-2xl border border-blue-200 overflow-hidden animate-in slide-in-from-bottom-10 z-20">
                <div className="bg-blue-50 border-b border-blue-100 p-3 flex justify-between items-center">
                  <div className="flex items-center gap-2 text-sm font-bold text-blue-900">
                    <span className="text-xl">🤖</span> Review Assistant Analysis
                  </div>
                  <button onClick={() => setAiAnalysisOpen(false)} className="text-stone-400 hover:text-stone-900">✕</button>
                </div>
                <div className="p-4 text-sm space-y-4">
                  <p className="text-stone-700"><strong>Document Match:</strong> The submitted certificate matches the entity name "Netarhat Forest Lodge".</p>
                  <p className="text-stone-700"><strong>Validity:</strong> Expiration date (Dec 2027) is valid.</p>
                  <p className="text-stone-700"><strong>Missing Evidence:</strong> The applicant claimed "Zero Waste to Landfill" but only provided evidence for Solar Energy.</p>
                  <div className="bg-stone-50 p-3 rounded border border-stone-200">
                    <strong className="text-stone-900">Suggested Outcome:</strong> <span className="text-amber-700 font-bold">Request More Information</span> for the missing waste management evidence, while tentatively accepting the energy claim.
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ================= RIGHT COLUMN: DECISION PANEL ================= */}
          <div className="w-full lg:w-[350px] xl:w-[400px] bg-white border-l border-stone-200 flex flex-col shrink-0">
            <div className="p-5 border-b border-stone-200">
              <h2 className="text-lg font-bold text-stone-900 flex items-center justify-between">
                Review Decision
                <button onClick={() => setAiAnalysisOpen(!aiAnalysisOpen)} className="text-xs font-bold text-blue-700 bg-blue-50 px-2 py-1 rounded hover:bg-blue-100 transition-colors border border-blue-200">
                  🤖 AI Assist
                </button>
              </h2>
            </div>

            <div className="flex-1 overflow-y-auto p-5 custom-scrollbar">
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-bold text-stone-900 mb-2">Submitted Claim</h3>
                  <div className="bg-stone-50 p-3 rounded-lg border border-stone-200 text-sm text-stone-700">
                    "We operate entirely on solar power and follow a zero-waste policy."
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-stone-900 mb-2">Reviewer Notes (Internal Only)</h3>
                  <textarea 
                    rows={4} 
                    className="w-full border border-stone-300 rounded-lg p-3 text-sm focus:outline-none focus:border-stone-900 bg-stone-50 focus:bg-white"
                    placeholder="Record your observations, limitations of evidence, or reasons for your decision here..."
                    defaultValue="Solar certificate verified and valid. However, no evidence provided for the zero-waste policy claim. Need to request documentation for waste management before verifying the entire sustainability profile."
                  />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-stone-900 mb-3">Checklist</h3>
                  <div className="space-y-2 text-sm text-stone-700">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded text-stone-900 focus:ring-stone-900 w-4 h-4" defaultChecked />
                      Document is legible and untampered
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded text-stone-900 focus:ring-stone-900 w-4 h-4" defaultChecked />
                      Entity names match perfectly
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded text-stone-900 focus:ring-stone-900 w-4 h-4" />
                      All claims have supporting evidence
                    </label>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-5 border-t border-stone-200 bg-stone-50 flex flex-col gap-3">
              <button 
                onClick={() => setDecisionModal('approve')}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl transition-colors shadow-sm"
              >
                Approve Sustainability
              </button>
              <button 
                onClick={() => setDecisionModal('changes')}
                className="w-full bg-white hover:bg-amber-50 text-amber-700 border border-amber-200 font-bold py-3 rounded-xl transition-colors shadow-sm"
              >
                Request More Information
              </button>
              <div className="flex gap-3">
                <button 
                  onClick={() => setDecisionModal('reject')}
                  className="flex-1 bg-white hover:bg-red-50 text-red-700 border border-red-200 font-bold py-2.5 rounded-xl transition-colors"
                >
                  Reject
                </button>
                <button className="admin-card animate-admin-fade-in flex-1 bg-white hover:bg-stone-100 text-stone-700 border border-stone-200 font-bold py-2.5 rounded-xl transition-colors">
                  Escalate
                </button>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Decision Modals */}
      {decisionModal !== 'none' && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden">
            <div className={`p-6 border-b ${decisionModal === 'approve' ? 'bg-emerald-50 border-emerald-100 text-emerald-900' : decisionModal === 'reject' ? 'bg-red-50 border-red-100 text-red-900' : 'bg-amber-50 border-amber-100 text-amber-900'}`}>
              <h3 className="text-xl font-bold mb-1">
                {decisionModal === 'approve' ? 'Approve Sustainability Claim?' : decisionModal === 'reject' ? 'Reject Submission?' : 'Request More Information'}
              </h3>
              <p className="text-sm opacity-80">
                {decisionModal === 'approve' ? 'This will mark the eco stay as verified for these claims on the public platform.' : decisionModal === 'reject' ? 'This decision is final and will notify the applicant.' : 'The applicant will be notified to provide missing evidence.'}
              </p>
            </div>
            
            <div className="p-6">
              {decisionModal === 'changes' ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-stone-700 mb-1">What information is missing?</label>
                    <textarea 
                      className="w-full border border-stone-300 rounded-lg p-3 text-sm focus:outline-none focus:border-stone-900" 
                      rows={4}
                      defaultValue="While the solar energy certificate has been verified, we require evidence (such as photos, policies, or third-party audits) supporting the 'zero-waste to landfill' claim."
                    />
                  </div>
                </div>
              ) : decisionModal === 'reject' ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-stone-700 mb-1">Rejection Reason</label>
                    <select className="w-full border border-stone-300 rounded-lg p-3 text-sm focus:outline-none focus:border-stone-900 bg-white">
                      <option>Insufficient Evidence</option>
                      <option>Incorrect Information</option>
                      <option>Policy Violation</option>
                      <option>Unsupported Claim</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-stone-700 mb-1">Explanation to Applicant</label>
                    <textarea 
                      className="w-full border border-stone-300 rounded-lg p-3 text-sm focus:outline-none focus:border-stone-900" 
                      rows={3}
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-4 text-sm text-stone-700">
                  <div className="bg-stone-50 p-4 rounded-lg border border-stone-200">
                    <strong>Entity:</strong> Netarhat Forest Lodge<br/>
                    <strong>Scope:</strong> Energy Sustainability Claim<br/>
                    <strong>Evidence:</strong> 1 Document verified<br/>
                  </div>
                  <p>A permanent audit log will be created recording this approval.</p>
                </div>
              )}
            </div>
            
            <div className="p-4 border-t border-stone-100 bg-stone-50 flex justify-end gap-3">
              <button 
                onClick={() => setDecisionModal('none')}
                className="px-5 py-2.5 text-sm font-bold text-stone-600 hover:text-stone-900 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => { setDecisionModal('none'); onNavigate('/admin'); }}
                className={`px-6 py-2.5 text-sm font-bold text-white rounded-xl shadow-sm transition-colors ${decisionModal === 'approve' ? 'bg-emerald-600 hover:bg-emerald-700' : decisionModal === 'reject' ? 'bg-red-600 hover:bg-red-700' : 'bg-amber-600 hover:bg-amber-700'}`}
              >
                {decisionModal === 'approve' ? 'Confirm Approval' : decisionModal === 'reject' ? 'Confirm Rejection' : 'Send Request'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}
