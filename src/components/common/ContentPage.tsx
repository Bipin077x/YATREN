import { CinematicLayout } from '../layout/CinematicLayout'

export interface ContentPageProps {
  title: string;
  subtitle: string;
  content: string;
  onNavigate: (href: string) => void;
}

export function ContentPage({ title, subtitle, content, onNavigate }: ContentPageProps) {
  const paragraphs = content.split('\n\n').filter(p => p.trim() !== '');

  return (
    <CinematicLayout onNavigate={onNavigate}>
      <main className="min-h-screen bg-[#f4f7f5] text-stone-900 pt-32 pb-24 px-6 md:px-12">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 md:p-16 shadow-sm border border-stone-200/60">
          <header className="mb-12 border-b border-stone-200 pb-8">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#1a3d2b] mb-4 tracking-tight">
              {title}
            </h1>
            <p className="text-xl text-stone-500 max-w-2xl">
              {subtitle}
            </p>
          </header>
          
          <article className="prose prose-stone prose-lg max-w-none text-stone-600">
            {paragraphs.map((p, i) => {
              if (p.startsWith('# ')) {
                return <h2 key={i} className="text-2xl font-bold text-[#1a3d2b] mt-8 mb-4">{p.replace('# ', '')}</h2>
              }
              if (p.startsWith('## ')) {
                return <h3 key={i} className="text-xl font-bold text-[#1a3d2b] mt-6 mb-3">{p.replace('## ', '')}</h3>
              }
              return <p key={i} className="mb-6 leading-relaxed">{p}</p>
            })}
          </article>
        </div>
      </main>
    </CinematicLayout>
  )
}
