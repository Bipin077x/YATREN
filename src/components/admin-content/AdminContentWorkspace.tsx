import { useState } from 'react'

export interface AdminContentWorkspaceProps {
  onNavigate: (href: string) => void
}

type ContentTab = 'library' | 'editor' | 'review' | 'media' | 'homepage'

export function AdminContentWorkspace({ onNavigate }: AdminContentWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<ContentTab>('library')
  const [activeContent, setActiveContent] = useState<string | null>(null)
  const [publishModal, setPublishModal] = useState(false)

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
        <div className="w-8 h-8 bg-emerald-700 text-white rounded-full flex items-center justify-center font-bold text-xs">CA</div>
      </div>
    </header>
  )

  const handleOpenEditor = (id: string | null) => {
    setActiveContent(id)
    setActiveTab('editor')
  }

  return (
    <div className="min-h-screen bg-stone-100 font-sans text-stone-900 pb-24 lg:pb-0 flex flex-col overflow-hidden">
      <TopNav />

      {/* Sub Header for CMS Workspace */}
      <div className="bg-white border-b border-stone-200 shrink-0 shadow-sm z-40">
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-serif text-stone-900 mb-0.5 flex items-center gap-2">Content Management</h1>
            <p className="text-xs text-stone-500 font-medium">Create, review, organize, and publish trusted Jharkhand tourism content.</p>
          </div>
          <div className="flex gap-4 text-xs font-bold overflow-x-auto hide-scrollbar w-full lg:w-auto">
            <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
              <span className="text-stone-400 uppercase tracking-wider text-[10px]">Drafts</span>
              <span className="text-stone-900 text-lg">24</span>
            </div>
            <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
              <span className="text-amber-500 uppercase tracking-wider text-[10px]">In Review</span>
              <span className="text-amber-600 text-lg">8</span>
            </div>
            <div className="flex flex-col items-center px-4 border-r border-stone-200 shrink-0">
              <span className="text-blue-500 uppercase tracking-wider text-[10px]">Scheduled</span>
              <span className="text-blue-600 text-lg">12</span>
            </div>
            <div className="flex flex-col items-center px-4 shrink-0">
              <span className="text-emerald-500 uppercase tracking-wider text-[10px]">Published</span>
              <span className="text-emerald-600 text-lg">486</span>
            </div>
          </div>
        </div>

        {/* View Toggle / Tabs */}
        <div className="px-4 sm:px-6 lg:px-8 flex gap-4 border-t border-stone-100 overflow-x-auto hide-scrollbar">
          {[
            { id: 'library', label: 'Content Library' },
            { id: 'review', label: 'Editorial Review' },
            { id: 'homepage', label: 'Homepage Settings' },
            { id: 'media', label: 'Media Library' },
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as ContentTab)
                setActiveContent(null)
              }} 
              className={`py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${activeTab === tab.id ? 'border-[#1a1c1e] text-stone-900' : 'border-transparent text-stone-500 hover:text-stone-700'}`}
            >
              {tab.label}
            </button>
          ))}
          {activeTab === 'editor' && (
            <button className="py-3 text-sm font-bold border-b-2 border-[#1a1c1e] text-stone-900 whitespace-nowrap flex items-center gap-2">
              <span className="text-emerald-600">✎</span> {activeContent ? 'Edit Content' : 'New Content'}
            </button>
          )}
        </div>
      </div>

      <main className="flex-1 overflow-hidden flex flex-col">
        {/* ================= VIEW: CONTENT LIBRARY ================= */}
        {activeTab === 'library' && (
          <div className="flex-1 overflow-y-auto p-4 md:p-8 max-w-[1600px] mx-auto w-full custom-scrollbar space-y-4">
            <div className="flex justify-between items-center bg-white p-3 rounded-xl border border-stone-200 shadow-sm flex-col md:flex-row gap-4">
              <div className="relative w-full md:w-96">
                <span className="absolute left-3 top-2 text-stone-400 text-sm">🔍</span>
                <input type="text" placeholder="Search title, ID, author..." className="w-full pl-9 pr-4 py-2 text-sm border border-stone-300 rounded-lg focus:outline-none focus:border-[#1a1c1e] bg-white" />
              </div>
              <div className="flex gap-2 w-full md:w-auto">
                <select className="bg-white border border-stone-300 rounded-lg text-xs font-bold py-2 px-3 outline-none flex-1 md:flex-none">
                  <option>All Types</option>
                  <option>Destination Guide</option>
                  <option>Article</option>
                  <option>Announcement</option>
                </select>
                <select className="bg-white border border-stone-300 rounded-lg text-xs font-bold py-2 px-3 outline-none flex-1 md:flex-none">
                  <option>All Status</option>
                  <option>Published</option>
                  <option>Draft</option>
                  <option>In Review</option>
                </select>
                <button onClick={() => handleOpenEditor(null)} className="admin-button shrink-0 bg-[#1a1c1e] text-white font-bold px-4 py-2 rounded-lg text-xs shadow-sm">+ Create Content</button>
              </div>
            </div>

            <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-stone-50 border-b border-stone-200">
                    <tr>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Content</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Type</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Author</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px] text-center">Status</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px]">Updated</th>
                      <th className="px-6 py-3 font-bold text-stone-500 uppercase tracking-wider text-[10px] text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    <tr className="admin-row transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-bold text-stone-900">Guide to Betla National Park</div>
                        <div className="text-xs text-stone-500">ID: DST-092 • English</div>
                      </td>
                      <td className="px-6 py-4 text-stone-600">Destination</td>
                      <td className="px-6 py-4 text-stone-600 text-xs">J. Tudu</td>
                      <td className="px-6 py-4 text-center"><span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase">Published</span></td>
                      <td className="px-6 py-4 text-stone-500 text-xs">2 days ago</td>
                      <td className="px-6 py-4 text-right">
                        <button onClick={() => handleOpenEditor('DST-092')} className="text-xs font-bold text-stone-600 bg-white border border-stone-300 px-3 py-1.5 rounded hover:bg-stone-50 transition-colors">Edit</button>
                      </td>
                    </tr>
                    <tr className="hover:bg-amber-50/30 transition-colors bg-amber-50/10">
                      <td className="px-6 py-4">
                        <div className="font-bold text-stone-900">Sohrai Painting Origins</div>
                        <div className="text-xs text-stone-500">ID: ART-412 • English</div>
                      </td>
                      <td className="px-6 py-4 text-stone-600">Article</td>
                      <td className="px-6 py-4 text-stone-600 text-xs">A. Singh</td>
                      <td className="px-6 py-4 text-center"><span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase">In Review</span></td>
                      <td className="px-6 py-4 text-stone-500 text-xs">5 hours ago</td>
                      <td className="px-6 py-4 text-right">
                        <button onClick={() => setActiveTab('review')} className="text-xs font-bold text-amber-700 bg-white border border-amber-200 px-3 py-1.5 rounded hover:bg-amber-50 transition-colors">Review</button>
                      </td>
                    </tr>
                    <tr className="admin-row transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-bold text-stone-900">Monsoon Safety Guidelines</div>
                        <div className="text-xs text-stone-500">ID: SFT-11 • Hindi</div>
                      </td>
                      <td className="px-6 py-4 text-stone-600">Safety Information</td>
                      <td className="px-6 py-4 text-stone-600 text-xs">SA (Admin)</td>
                      <td className="px-6 py-4 text-center"><span className="bg-stone-200 text-stone-700 px-2 py-0.5 rounded font-bold text-[10px] uppercase">Draft</span></td>
                      <td className="px-6 py-4 text-stone-500 text-xs">Just now</td>
                      <td className="px-6 py-4 text-right">
                        <button onClick={() => handleOpenEditor('SFT-11')} className="text-xs font-bold text-stone-600 bg-white border border-stone-300 px-3 py-1.5 rounded hover:bg-stone-50 transition-colors">Edit</button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================= VIEW: CONTENT EDITOR ================= */}
        {activeTab === 'editor' && (
          <div className="flex-1 flex flex-col lg:flex-row overflow-hidden max-w-[1800px] mx-auto w-full">
            
            {/* Editor Main Canvas */}
            <div className="flex-1 bg-stone-50 overflow-y-auto p-4 md:p-8 pt-6 custom-scrollbar border-r border-stone-200">
              <div className="max-w-3xl mx-auto space-y-6">
                
                <div className="flex justify-between items-center mb-2">
                  <div className="text-xs font-bold text-stone-500 uppercase tracking-wider flex items-center gap-2">
                    Editing Article <span className="text-stone-300">•</span> <span className={activeContent ? "text-amber-600" : "text-stone-400"}>{activeContent ? "In Review" : "Unsaved Draft"}</span>
                  </div>
                  <span className="text-xs text-stone-500">Autosaved just now ✓</span>
                </div>

                <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-8 space-y-6">
                  {/* Title & Meta */}
                  <div>
                    <input type="text" placeholder="Content Title" className="w-full text-4xl font-serif text-stone-900 focus:outline-none mb-2 placeholder-stone-300" defaultValue={activeContent ? "Sohrai Painting Origins" : ""} />
                    <input type="text" placeholder="Subtitle or Short Summary" className="w-full text-lg text-stone-600 focus:outline-none placeholder-stone-300 font-medium" defaultValue={activeContent ? "Discover the ancient tribal art form celebrating nature and harvest in Jharkhand." : ""} />
                  </div>

                  {/* Editor Toolbar */}
                  <div className="sticky top-0 z-10 bg-stone-50 border border-stone-200 rounded-lg p-2 flex gap-1 flex-wrap">
                    <button className="px-3 py-1.5 hover:bg-white rounded text-stone-600 font-bold text-sm">H2</button>
                    <button className="px-3 py-1.5 hover:bg-white rounded text-stone-600 font-bold text-sm">H3</button>
                    <div className="w-px h-6 bg-stone-300 my-auto mx-1"></div>
                    <button className="px-3 py-1.5 hover:bg-white rounded text-stone-600 font-bold text-sm">B</button>
                    <button className="px-3 py-1.5 hover:bg-white rounded text-stone-600 italic text-sm">I</button>
                    <div className="w-px h-6 bg-stone-300 my-auto mx-1"></div>
                    <button className="px-3 py-1.5 hover:bg-white rounded text-stone-600 text-sm">🔗 Link</button>
                    <button className="px-3 py-1.5 hover:bg-white rounded text-stone-600 text-sm">🖼️ Image</button>
                    <button className="px-3 py-1.5 hover:bg-white rounded text-stone-600 text-sm">❝ Quote</button>
                  </div>

                  {/* Content Area */}
                  <div className="min-h-[400px]">
                    <textarea 
                      className="w-full h-full min-h-[400px] resize-none focus:outline-none text-stone-800 leading-relaxed" 
                      placeholder="Write your content here..."
                      defaultValue={activeContent ? "Sohrai is a traditional harvest festival celebrated in the Indian states of Jharkhand, Bihar, Chhattisgarh, and Odisha. It is accompanied by an ancient art form known as Sohrai painting, primarily practiced by indigenous women.\n\nThese murals, created on the mud walls of houses, are expressions of gratitude to nature and the harvest. They typically feature motifs of animals, birds, and plants, using natural earth colors like red oxide (geru), yellow ochre, and black clay." : ""}
                    ></textarea>
                  </div>
                </div>

                {/* Cultural Review Assistant */}
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 shadow-sm">
                  <h3 className="font-bold text-blue-900 mb-3 flex items-center gap-2"><span>🤖</span> Editorial Assistant</h3>
                  <div className="space-y-3">
                    <div className="bg-white p-3 rounded-lg border border-blue-100 text-sm text-stone-700 flex items-start gap-3">
                      <span className="text-emerald-500 mt-0.5">✓</span>
                      <div>
                        <strong>Cultural Integrity Check Passed</strong>
                        <p className="text-stone-500 mt-1">Terminology aligns with verified cultural style guides for Jharkhand tribal art.</p>
                      </div>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-blue-100 text-sm text-stone-700 flex items-start gap-3">
                      <span className="text-amber-500 mt-0.5">⚠️</span>
                      <div>
                        <strong>Missing Source Attribution</strong>
                        <p className="text-stone-500 mt-1">Consider adding a verified source or community consent record for the specific village referenced in paragraph 3.</p>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Editor Sidebar (Meta & Publishing) */}
            <div className="w-full lg:w-[350px] xl:w-[400px] bg-white border-l border-stone-200 flex flex-col shrink-0 custom-scrollbar overflow-y-auto">
              <div className="p-5 border-b border-stone-200 bg-stone-50">
                <h2 className="font-bold text-stone-900 mb-4">Publishing</h2>
                <div className="flex gap-2 mb-4">
                  <button className="flex-1 bg-white border border-stone-300 text-stone-800 hover:bg-stone-50 font-bold py-2 rounded-lg text-sm shadow-sm transition-colors">Preview</button>
                  <button className="flex-1 bg-white border border-stone-300 text-stone-800 hover:bg-stone-50 font-bold py-2 rounded-lg text-sm shadow-sm transition-colors">Save Draft</button>
                </div>
                {activeContent ? (
                  <button className="admin-button w-full bg-[#1a1c1e] text-white hover:bg-stone-800 font-bold py-2.5 rounded-lg text-sm shadow-sm transition-colors" onClick={() => setPublishModal(true)}>Approve & Publish</button>
                ) : (
                  <button className="admin-button w-full bg-[#1a1c1e] text-white hover:bg-stone-800 font-bold py-2.5 rounded-lg text-sm shadow-sm transition-colors">Submit for Review</button>
                )}
              </div>

              <div className="p-5 border-b border-stone-200">
                <h3 className="font-bold text-stone-900 mb-3 text-sm">Media</h3>
                <div className="border-2 border-dashed border-stone-300 rounded-lg p-4 text-center hover:bg-stone-50 cursor-pointer transition-colors mb-3">
                  <span className="text-2xl mb-1 block">🖼️</span>
                  <span className="text-xs font-bold text-stone-600 block">Set Featured Image</span>
                </div>
                <div className="bg-stone-100 p-2 rounded-lg flex items-center gap-3">
                  <div className="w-12 h-12 bg-stone-300 rounded bg-cover" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1698226064741-2fc5d3d71203?auto=format&fit=crop&q=80&w=200')" }}></div>
                  <div className="flex-1 overflow-hidden">
                    <div className="text-xs font-bold text-stone-900 truncate">sohrai-wall.jpg</div>
                    <div className="text-[10px] text-emerald-600 font-bold mt-0.5">Rights Approved ✓</div>
                  </div>
                </div>
              </div>

              <div className="p-5 border-b border-stone-200">
                <h3 className="font-bold text-stone-900 mb-3 text-sm">Categorization</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-stone-500 mb-1">Category</label>
                    <select className="w-full border border-stone-300 rounded-lg p-2 text-sm bg-white">
                      <option>Culture & Heritage</option>
                      <option>Nature & Wildlife</option>
                      <option>Travel Guides</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-500 mb-1">Tags</label>
                    <input type="text" placeholder="Add tags separated by comma" className="w-full border border-stone-300 rounded-lg p-2 text-sm" defaultValue="Art, Festival, Tribal, Hazaribagh" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-500 mb-1">Language</label>
                    <select className="w-full border border-stone-300 rounded-lg p-2 text-sm bg-white">
                      <option>English</option>
                      <option>Hindi</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-bold text-stone-900 mb-3 text-sm">SEO & Metadata</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-stone-500 mb-1">URL Slug</label>
                    <input type="text" className="w-full border border-stone-300 rounded-lg p-2 text-sm font-mono bg-stone-50" defaultValue="sohrai-painting-origins" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-500 mb-1 flex justify-between">Meta Description <span className="text-[10px] text-blue-600 font-bold cursor-pointer">AI Suggest</span></label>
                    <textarea rows={3} className="w-full border border-stone-300 rounded-lg p-2 text-sm resize-none" defaultValue="Learn about Sohrai painting, a traditional harvest art form from Jharkhand, India. Discover its history, motifs, and cultural significance." />
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ================= VIEW: EDITORIAL REVIEW ================= */}
        {activeTab === 'review' && (
          <div className="flex-1 overflow-y-auto p-4 md:p-8 max-w-[1200px] mx-auto w-full custom-scrollbar space-y-6">
            <button onClick={() => setActiveTab('library')} className="text-stone-600 hover:text-stone-900 font-bold text-xs flex items-center gap-1 mb-2">← Back to Library</button>
            
            <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl shadow-sm p-6 md:p-8">
              <div className="flex justify-between items-start mb-6 pb-6 border-b border-stone-200">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase tracking-wider">In Review</span>
                    <span className="text-sm font-bold text-stone-500">Article • English</span>
                  </div>
                  <h2 className="text-3xl font-serif text-stone-900 mb-2">Sohrai Painting Origins</h2>
                  <p className="text-stone-600">Submitted by A. Singh on 27 Aug 2026, 12:45 IST</p>
                </div>
                <div className="flex gap-2">
                  <button className="bg-white border border-stone-300 text-stone-800 hover:bg-stone-50 font-bold px-4 py-2 rounded-lg text-sm shadow-sm transition-colors">Edit Content</button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-6">
                  <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
                    <h3 className="font-bold text-stone-900 mb-4 text-sm uppercase tracking-wider">Content Preview</h3>
                    <div className="prose prose-sm max-w-none text-stone-800">
                      <p>Sohrai is a traditional harvest festival celebrated in the Indian states of Jharkhand, Bihar, Chhattisgarh, and Odisha. It is accompanied by an ancient art form known as Sohrai painting, primarily practiced by indigenous women.</p>
                      <p>These murals, created on the mud walls of houses, are expressions of gratitude to nature and the harvest. They typically feature motifs of animals, birds, and plants, using natural earth colors like red oxide (geru), yellow ochre, and black clay.</p>
                      <div className="my-4 p-4 bg-amber-50 border-l-4 border-amber-400">
                        <p className="text-xs font-bold text-amber-800 mb-1">Editor Note from Rev. B:</p>
                        <p className="text-sm text-amber-900">Please verify if the specific tribal communities (e.g., Santhal, Munda) should be explicitly credited in this paragraph.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="admin-card animate-admin-fade-in bg-white border border-stone-200 rounded-xl p-5 shadow-sm">
                    <h3 className="font-bold text-stone-900 mb-4 text-sm uppercase tracking-wider">Editorial Checklist</h3>
                    <div className="space-y-3 text-sm">
                      <label className="flex items-center gap-3 cursor-pointer"><input type="checkbox" className="rounded text-stone-900 w-4 h-4" defaultChecked /> <span>Factual accuracy verified</span></label>
                      <label className="flex items-center gap-3 cursor-pointer"><input type="checkbox" className="rounded text-stone-900 w-4 h-4" /> <span className="font-bold text-amber-700">Source attribution confirmed</span></label>
                      <label className="flex items-center gap-3 cursor-pointer"><input type="checkbox" className="rounded text-stone-900 w-4 h-4" defaultChecked /> <span>Cultural sensitivity checked</span></label>
                      <label className="flex items-center gap-3 cursor-pointer"><input type="checkbox" className="rounded text-stone-900 w-4 h-4" defaultChecked /> <span>Media rights approved</span></label>
                      <label className="flex items-center gap-3 cursor-pointer"><input type="checkbox" className="rounded text-stone-900 w-4 h-4" defaultChecked /> <span>SEO metadata complete</span></label>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <button className="w-full bg-white border border-amber-300 text-amber-900 hover:bg-amber-50 font-bold py-2.5 rounded-lg text-sm shadow-sm transition-colors">
                      Request Changes
                    </button>
                    <button className="admin-button w-full bg-[#1a1c1e] text-white hover:bg-stone-800 font-bold py-2.5 rounded-lg text-sm shadow-sm transition-colors" onClick={() => setPublishModal(true)}>
                      Approve & Publish
                    </button>
                    <button className="w-full bg-white border border-red-200 text-red-700 hover:bg-red-50 font-bold py-2.5 rounded-lg text-sm transition-colors mt-4">
                      Reject Content
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* Publish Modal */}
      {publishModal && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden">
            <div className="p-6 border-b border-stone-100">
              <h3 className="text-xl font-bold text-stone-900 mb-1">Publish Content?</h3>
              <p className="text-sm text-stone-500">This content will become publicly visible to travelers.</p>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="bg-stone-50 p-4 rounded-lg border border-stone-200 text-sm space-y-3">
                <div className="flex justify-between">
                  <span className="text-stone-500 font-bold">Title</span>
                  <span className="text-stone-900 font-bold">Sohrai Painting Origins</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500 font-bold">Language</span>
                  <span className="text-stone-900">English</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500 font-bold">Checklist Status</span>
                  <span className="text-amber-600 font-bold flex items-center gap-1">⚠️ 1 item pending</span>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-bold text-stone-700 mb-2">Publishing Schedule</label>
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2 cursor-pointer text-sm">
                    <input type="radio" name="publish_time" defaultChecked className="text-[#1a1c1e]" /> Publish Immediately
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-sm">
                    <input type="radio" name="publish_time" className="text-[#1a1c1e]" /> Schedule for Later
                  </label>
                </div>
              </div>
            </div>
            
            <div className="p-4 border-t border-stone-100 bg-stone-50 flex justify-end gap-3">
              <button 
                onClick={() => setPublishModal(false)}
                className="px-5 py-2.5 text-sm font-bold text-stone-600 hover:text-stone-900 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => setPublishModal(false)}
                className="px-6 py-2.5 text-sm font-bold text-white bg-[#1a1c1e] hover:bg-stone-800 rounded-xl shadow-sm transition-colors"
              >
                Confirm Publish
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}
