import { GitFork, Link2, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="py-16 px-6" style={{ borderTop: '1px solid var(--divider)', backgroundColor: 'var(--parchment-deep)' }}>
      <div className="max-w-[900px] mx-auto text-center">
        <p className="font-[Playfair_Display] text-2xl font-bold mb-3" style={{ color: 'var(--ink)' }}>
          N. <span style={{ color: 'var(--gold)' }}>Chuong</span>
        </p>
        <p className="font-[Cormorant_Garamond] text-lg italic max-w-md mx-auto leading-relaxed mb-8" style={{ color: 'var(--ink-muted)' }}>
          Looking for opportunities to leverage my skills in Backend Engineering and Artificial Intelligence to build impactful products.
        </p>

        <div className="flex justify-center gap-3 mb-10">
          {[
            { icon: GitFork, href: 'https://github.com/chuong1210' },
            { icon: Link2, href: '#' },
            { icon: Mail, href: 'mailto:chuongbd1012@gmail.com' },
          ].map(({ icon: Icon, href }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-500 active:scale-[0.96]"
              style={{ border: '1px solid var(--divider)', color: 'var(--ink-faint)' }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--gold)'; e.currentTarget.style.borderColor = 'var(--warm-border)' }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--ink-faint)'; e.currentTarget.style.borderColor = 'var(--divider)' }}
            >
              <Icon size={18} strokeWidth={1.5} />
            </a>
          ))}
        </div>

        <div className="section-divider mb-8" />
        <p className="text-xs tracking-wide" style={{ color: 'var(--ink-faint)' }}>
          Designed with care &mdash; {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}
