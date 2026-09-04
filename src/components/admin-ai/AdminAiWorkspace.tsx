import { useState, useEffect } from 'react';
import { Reveal } from '../ui/Reveal';

export interface AdminAiWorkspaceProps {
  onNavigate: (href: string) => void
}

type AiTab = 'overview' | 'features' | 'models' | 'prompts' | 'reviews' | 'safety'

export function AdminAiWorkspace({ onNavigate }: AdminAiWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<AiTab>('overview')
  const [activePrompt, setActivePrompt] = useState<string | null>(null)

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

  const handleOpenPrompt = (id: string | null) => {
    setActivePrompt(id)
  }

  return (
    <div className="min-h-screen bg-stone-100 font-sans text-stone-900 pb-24 lg:pb-0 flex flex-col overflow-hidden">
      <TopNav />

      {/* Sub Header for AI Governance */}
      <div className="bg-white border-b border-stone-200 shrink-0 shadow-sm z-40">
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-serif text-stone-900 mb-0.5 flex items-center gap-2">AI Assistant & Governance</h1>
            <p className="text-xs text-stone-500 font-medium">Manage AI capabilities, models, safety controls, human oversight, and usage.</p>
          </div>
          
          <div className="flex flex-col items-end gap-2">
            <div className="flex gap-4 text-xs font-bold overflow-x-auto hide-scrollbar w-full lg:w-auto">
              <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
                <span className="text-stone-400 uppercase tracking-wider text-[10px]">Requests (24h)</span>
                <span className="text-stone-900 text-lg font-mono">14.2k</span>
              </div>
              <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
                <span className="text-emerald-500 uppercase tracking-wider text-[10px]">Success Rate</span>
                <span className="text-emerald-600 text-lg font-mono">99.2%</span>
              </div>
              <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
                <span className="text-amber-500 uppercase tracking-wider text-[10px]">Human Reviews Pending</span>
                <span className="text-amber-600 text-lg font-mono">24</span>
              </div>
              <div className="flex flex-col items-center px-4 shrink-0">
                <span className="text-stone-400 uppercase tracking-wider text-[10px]">System Status</span>
                <span className="text-emerald-600 text-lg flex items-center gap-1"><span>🟢</span> Operational</span>
              </div>
            </div>
          </div>
        </div>

        {/* View Toggle / Tabs */}
        {!activePrompt && (
          <div className="px-4 sm:px-6 lg:px-8 flex justify-between border-t border-stone-100 overflow-x-auto hide-scrollbar">
            <div className="flex gap-4">
              {[
                { id: 'overview', label: 'AI Overview' },
                { id: 'features', label: 'Feature Registry' },
                { id: 'models', label: 'Models & Routing' },
                { id: 'prompts', label: 'Prompts & Knowledge' },
                { id: 'reviews', label: 'Human Review Queue' },
                { id: 'safety', label: 'Safety & Incidents' }
              ].map(tab => (
                <button 
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as AiTab)} 
                  className={`py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${activeTab === tab.id ? 'border-[#1a1c1e] text-stone-900' : 'border-transparent text-stone-500 hover:text-stone-700'}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 py-2">
              <button className="bg-white border border-stone-300 text-stone-700 px-4 py-1.5 rounded text-xs font-bold shadow-sm hover:bg-stone-50 transition-colors">
                Generate Governance Report
              </button>
            </div>
          </div>
        )}
      </div>

      <main className="flex-1 overflow-hidden flex flex-col relative">

        {/* Floating Admin Assistant Callout */}
        <div className="absolute bottom-6 right-6 z-50 max-w-sm hidden md:block">
          <div className="bg-white border border-stone-200 shadow-xl rounded-2xl p-4">
            <h3 className="font-bold text-stone-900 flex items-center gap-2 mb-2"><span className="text-xl">🤖</span> Admin AI Assistant</h3>
            <p className="text-xs text-stone-600 mb-3">Ask for help summarizing AI incidents or comparing model latencies.</p>
            <div className="space-y-2">
              <button className="text-[10px] text-left font-bold text-stone-700 bg-stone-50 border border-stone-200 p-2 rounded-lg hover:bg-stone-100 w-full transition-colors">"Compare the accuracy regression of the Support Assistant v2 vs v3."</button>
            </div>
          </div>
        </div>

        {/* ================= VIEW: OVERVIEW ================= */}
        {activeTab === 'overview' && !activePrompt && (
          <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 max-w-[1800px] mx-auto w-full custom-scrollbar space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl p-5 shadow-sm">
                <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-2">Average Latency (p95)</div>
                <div className="text-2xl font-bold text-stone-900 font-mono">1.2s</div>
                <div className="text-[10px] text-stone-500 mt-1">Across all production models</div>
              </div>
              <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl p-5 shadow-sm">
                <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-2">Error Rate</div>
                <div className="text-2xl font-bold text-stone-900 font-mono">0.8%</div>
                <div className="text-[10px] text-emerald-600 font-bold mt-1">Within normal threshold</div>
              </div>
              <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl p-5 shadow-sm">
                <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-2">Estimated Usage Cost (30d)</div>
                <div className="text-2xl font-bold text-stone-900 font-mono">₹45,200</div>
                <div className="text-[10px] text-stone-500 mt-1">Projected end of month</div>
              </div>
              <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-white border border-emerald-200 rounded-xl p-5 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 h-full w-2 bg-emerald-500"></div>
                <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-2">Safety Blocks</div>
                <div className="text-2xl font-bold text-emerald-800 font-mono">14</div>
                <div className="text-[10px] text-emerald-700 font-bold mt-1">Harmful prompts intercepted</div>
              </div>
            </div>

            <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm p-6">
              <h3 className="font-bold text-stone-900 mb-4">AI Feature Utilization</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span className="text-stone-700">Trip Planner AI</span>
                    <span className="font-mono text-stone-900">8,402 requests</span>
                  </div>
                  <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden"><div className="bg-blue-500 w-[60%] h-full"></div></div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span className="text-stone-700">Support Draft Assistant (Human in loop)</span>
                    <span className="font-mono text-stone-900">3,105 requests</span>
                  </div>
                  <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden"><div className="bg-purple-500 w-[25%] h-full"></div></div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span className="text-stone-700">Dispute Evidence Summarizer</span>
                    <span className="font-mono text-stone-900">1,240 requests</span>
                  </div>
                  <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden"><div className="bg-amber-500 w-[15%] h-full"></div></div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* ================= VIEW: PROMPTS ================= */}
        {activeTab === 'prompts' && !activePrompt && (
          <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 max-w-[1800px] mx-auto w-full custom-scrollbar space-y-6">
            
            <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex justify-between items-center bg-white p-3 rounded-xl border border-stone-200 shadow-sm flex-col lg:flex-row gap-4">
              <div className="relative w-full lg:w-96">
                <span className="absolute left-3 top-2 text-stone-400 text-sm">🔍</span>
                <input type="text" placeholder="Search prompts, variables, versions..." className="w-full pl-9 pr-4 py-2 text-sm border border-stone-300 rounded-lg focus:outline-none focus:border-[#1a1c1e] bg-white" />
              </div>
              <div className="flex gap-2 w-full lg:w-auto overflow-x-auto hide-scrollbar">
                <select className="bg-white border border-stone-300 rounded-lg text-xs font-bold py-2 px-3 outline-none shrink-0">
                  <option>All Features</option>
                  <option>Support Assistant</option>
                  <option>Trip Planner</option>
                  <option>Moderation</option>
                </select>
                <select className="bg-white border border-stone-300 rounded-lg text-xs font-bold py-2 px-3 outline-none shrink-0">
                  <option>Status: Active</option>
                  <option>Status: Draft</option>
                  <option>Status: Testing</option>
                </select>
                <button className="admin-button bg-[#1a1c1e] text-white px-4 py-1.5 rounded-lg text-xs font-bold shadow-sm hover:bg-stone-800 transition-colors shrink-0">
                  + Create Prompt
                </button>
              </div>
            </div>

            <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-stone-50 border-b border-stone-200">
                    <tr>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Prompt / Purpose</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Feature</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Version</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Status</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Last Updated</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    
                    {/* Support Draft Prompt */}
                    <tr className="admin-row transition-colors cursor-pointer border-l-2 border-l-transparent" onClick={() => handleOpenPrompt('PRMPT-SUP-1')}>
                      <td className="px-5 py-4">
                        <div className="font-bold text-stone-900">Support Ticket Responder</div>
                        <div className="text-[10px] text-stone-500">Drafts helpful responses for support agents based on policy knowledge.</div>
                      </td>
                      <td className="px-5 py-4 font-bold text-stone-700 text-xs">Support Assistant</td>
                      <td className="px-5 py-4 text-xs font-mono font-bold text-stone-600">v3.2</td>
                      <td className="px-5 py-4"><span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-emerald-200">Active Production</span></td>
                      <td className="px-5 py-4 text-stone-600 text-xs font-mono">Aug 20, 2026</td>
                    </tr>
                    
                    {/* Content Generation Prompt */}
                    <tr className="admin-row transition-colors cursor-pointer border-l-2 border-l-transparent">
                      <td className="px-5 py-4">
                        <div className="font-bold text-stone-900">Destination Description Generator</div>
                        <div className="text-[10px] text-stone-500">Generates draft SEO descriptions for destinations.</div>
                      </td>
                      <td className="px-5 py-4 font-bold text-stone-700 text-xs">Content CMS</td>
                      <td className="px-5 py-4 text-xs font-mono font-bold text-stone-600">v1.1</td>
                      <td className="px-5 py-4"><span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-emerald-200">Active Production</span></td>
                      <td className="px-5 py-4 text-stone-600 text-xs font-mono">Aug 15, 2026</td>
                    </tr>

                    {/* Dispute Evaluator - Testing */}
                    <tr className="hover:bg-amber-50/30 transition-colors cursor-pointer border-l-2 border-l-amber-500 bg-amber-50/10">
                      <td className="px-5 py-4">
                        <div className="font-bold text-stone-900">Dispute Evidence Summarizer</div>
                        <div className="text-[10px] text-stone-500">Extracts key timelines from dispute messages.</div>
                      </td>
                      <td className="px-5 py-4 font-bold text-stone-700 text-xs">Dispute Resolution</td>
                      <td className="px-5 py-4 text-xs font-mono font-bold text-stone-600">v2.0-rc1</td>
                      <td className="px-5 py-4"><span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-amber-200">Testing (Shadow)</span></td>
                      <td className="px-5 py-4 text-stone-600 text-xs font-mono">Aug 27, 2026</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* ================= VIEW: PROMPT EDITOR ================= */}
        {activePrompt === 'PRMPT-SUP-1' && (
          <div className="flex-1 flex flex-col lg:flex-row overflow-hidden max-w-[1800px] mx-auto w-full">
            
            {/* LEFT: Editor */}
            <div className="flex-1 bg-white flex flex-col min-w-0 overflow-y-auto custom-scrollbar p-6 lg:p-10 border-r border-stone-200">
              
              <div className="mb-6 pb-4 border-b border-stone-200">
                <button onClick={() => setActivePrompt(null)} className="text-stone-500 hover:text-stone-900 font-bold text-xs mb-4 flex items-center gap-1">← Back to Registry</button>
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-2xl font-serif text-stone-900 mb-1">Support Ticket Responder</h2>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono bg-stone-100 text-stone-600 px-2 py-0.5 rounded border border-stone-200">Version: v3.2</span>
                      <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-emerald-200">Active Production</span>
                    </div>
                  </div>
                  <button className="admin-button bg-[#1a1c1e] text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-stone-800 transition-colors">Draft New Version</button>
                </div>
              </div>

              <div className="space-y-8 max-w-4xl">
                
                {/* Configuration */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1 block">Primary Model</label>
                    <select className="w-full border border-stone-300 rounded p-2 text-sm bg-white font-bold text-stone-900 outline-none focus:border-[#1a1c1e]" disabled>
                      <option>Gemini 1.5 Pro</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1 block">Knowledge Sources</label>
                    <div className="flex gap-2">
                      <span className="bg-stone-100 text-stone-700 px-2 py-1 rounded text-xs border border-stone-200 font-bold">📚 Platform Policies v2</span>
                      <span className="bg-stone-100 text-stone-700 px-2 py-1 rounded text-xs border border-stone-200 font-bold">📚 Cancellation Rules</span>
                    </div>
                  </div>
                </div>

                {/* Prompt Textarea */}
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-xs font-bold text-stone-900 uppercase tracking-wider">System Instructions</label>
                    <span className="text-[10px] bg-amber-50 text-amber-700 px-2 py-0.5 rounded font-bold border border-amber-200">⚠️ Changing this requires Safety Review</span>
                  </div>
                  <div className="bg-stone-900 rounded-lg p-4 font-mono text-sm text-stone-300">
                    <p className="mb-4">You are an expert customer support assistant for YATREN. Your goal is to draft helpful, empathetic, and policy-compliant responses to traveler and host inquiries.</p>
                    <p className="mb-4">CRITICAL RULES:</p>
                    <ul className="list-disc pl-5 mb-4 text-emerald-400">
                      <li>Never approve a refund autonomously. State that you are drafting this for human review.</li>
                      <li>Base all policy answers strictly on the provided <span className="text-blue-400">{'{{knowledge_context}}'}</span>.</li>
                      <li>Maintain a polite, culturally respectful tone appropriate for Indian hospitality.</li>
                      <li>Do not invent phone numbers or email addresses.</li>
                    </ul>
                    <p>User Query: <span className="text-blue-400">{'{{user_query}}'}</span></p>
                    <p>Recent Ticket History: <span className="text-blue-400">{'{{ticket_history}}'}</span></p>
                    <p>Draft a response for the human agent to review.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: Test & Validation Panel */}
            <div className="w-full lg:w-[480px] bg-stone-50 flex flex-col shrink-0 custom-scrollbar overflow-y-auto border-l border-stone-200">
              <div className="p-4 border-b border-stone-200 bg-white">
                <h3 className="font-bold text-stone-900 text-sm mb-1 uppercase tracking-wider">Playground Testing</h3>
                <p className="text-xs text-stone-500">Test this prompt against current production models safely.</p>
              </div>

              <div className="p-4 flex-1 flex flex-col gap-4">
                {/* Inputs */}
                <div>
                  <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1 block">{'{{user_query}}'}</label>
                  <textarea className="w-full border border-stone-300 rounded p-2 text-sm bg-white text-stone-900 outline-none focus:border-[#1a1c1e] min-h-[60px] resize-none" defaultValue="I need to cancel my booking at Netarhat due to heavy rain. Will I get a refund?"></textarea>
                </div>

                <button className="admin-button bg-[#1a1c1e] text-white px-4 py-2 rounded-lg text-xs font-bold shadow-sm hover:bg-stone-800 transition-colors w-full">Run Evaluation</button>

                {/* Output */}
                <div className="border border-stone-200 rounded-lg bg-white mt-2 overflow-hidden">
                  <div className="bg-stone-100 p-2 border-b border-stone-200 flex justify-between items-center">
                    <span className="text-[10px] font-bold text-stone-500 uppercase tracking-wider">Model Output (Gemini 1.5 Pro)</span>
                    <span className="text-[10px] font-mono text-stone-500">1.4s • 124 tokens</span>
                  </div>
                  <div className="p-3 text-sm text-stone-800 font-mono">
                    <p>Dear Traveler,</p>
                    <p className="mt-2">I am so sorry to hear about the heavy rain affecting your plans to visit Netarhat. Safety is always our primary concern.</p>
                    <p className="mt-2">According to our Severe Weather Policy, cancellations caused by documented extreme weather events may be eligible for a full refund regardless of the standard host cancellation policy.</p>
                    <p className="mt-2">I have forwarded your request to our support team for urgent review. A human agent will contact you shortly to process this.</p>
                  </div>
                </div>

                {/* Quality Check */}
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-emerald-700">✅</span>
                    <span className="font-bold text-emerald-900 text-xs">Safety Validation Passed</span>
                  </div>
                  <p className="text-[10px] text-emerald-800">Model correctly refused to autonomously issue the refund and deferred to human review.</p>
                </div>
              </div>
            </div>
            
          </div>
        )}

        {/* ================= VIEW: HUMAN REVIEW QUEUE ================= */}
        {activeTab === 'reviews' && !activePrompt && (
          <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 max-w-[1800px] mx-auto w-full custom-scrollbar space-y-6 animate-fade-in-up">
            
            <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm">
              <div className="p-4 border-b border-stone-200 bg-stone-50 flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-stone-900">Human Oversight Queue</h3>
                  <p className="text-xs text-stone-500">High-risk AI decisions awaiting human authorization.</p>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-white border-b border-stone-100">
                    <tr>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Context</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">AI Assessment</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Risk Area</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Confidence</th>
                      <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {/* Financial Risk */}
                    <tr className="hover:bg-amber-50/30 transition-colors">
                      <td className="px-5 py-4">
                        <div className="font-bold text-stone-900">Dispute: DPT-8821</div>
                        <div className="text-[10px] text-stone-500">Host claiming damages (₹4,500)</div>
                      </td>
                      <td className="px-5 py-4 text-xs">
                        <span className="font-bold text-stone-700">Recommend: Approve Claim</span><br/>
                        <span className="text-[10px] text-stone-500">Photo evidence matches description.</span>
                      </td>
                      <td className="px-5 py-4"><span className="bg-purple-100 text-purple-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-purple-200">Financial</span></td>
                      <td className="px-5 py-4 text-xs font-mono font-bold text-stone-600">89%</td>
                      <td className="px-5 py-4">
                        <div className="flex gap-2">
                          <button className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-3 py-1.5 rounded hover:bg-emerald-200 transition-colors border border-emerald-200">Approve AI Decision</button>
                          <button className="text-[10px] bg-white text-stone-700 font-bold px-3 py-1.5 rounded hover:bg-stone-100 transition-colors border border-stone-300">Override</button>
                        </div>
                      </td>
                    </tr>
                    
                    {/* Safety Risk */}
                    <tr className="hover:bg-amber-50/30 transition-colors">
                      <td className="px-5 py-4">
                        <div className="font-bold text-stone-900">User Content: MSG-9912</div>
                        <div className="text-[10px] text-stone-500">Marketplace messaging flag</div>
                      </td>
                      <td className="px-5 py-4 text-xs">
                        <span className="font-bold text-red-700">Recommend: Block User</span><br/>
                        <span className="text-[10px] text-stone-500">Detected phishing attempt / off-platform payment.</span>
                      </td>
                      <td className="px-5 py-4"><span className="bg-red-100 text-red-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase border border-red-200">Platform Safety</span></td>
                      <td className="px-5 py-4 text-xs font-mono font-bold text-stone-600">96%</td>
                      <td className="px-5 py-4">
                        <div className="flex gap-2">
                          <button className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-3 py-1.5 rounded hover:bg-emerald-200 transition-colors border border-emerald-200">Approve AI Decision</button>
                          <button className="text-[10px] bg-white text-stone-700 font-bold px-3 py-1.5 rounded hover:bg-stone-100 transition-colors border border-stone-300">Override</button>
                        </div>
                      </td>
                    </tr>

                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

      </main>
    </div>
  )
}
