import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { useTheme } from './ThemeContext'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { dark, toggle } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'backdrop-blur-md shadow-[0_1px_0_var(--divider)] py-3'
          : 'py-6'
      }`}
      style={{ backgroundColor: scrolled ? 'var(--nav-bg)' : 'transparent' }}
    >
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between">
        <a href="#" className="font-[Playfair_Display] text-xl font-semibold tracking-wide" style={{ color: 'var(--ink)' }}>
          N. <span style={{ color: 'var(--gold)' }}>Chuong</span>
        </a>

        <div className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13px] hover:opacity-100 transition-all duration-300 font-medium tracking-[0.05em] uppercase"
              style={{ color: 'var(--ink-muted)' }}
              onMouseEnter={(e) => e.target.style.color = 'var(--gold)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--ink-muted)'}
            >
              {l.label}
            </a>
          ))}

          {/* Theme toggle */}
          <button
            onClick={toggle}
            className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-500 active:scale-[0.92]"
            style={{ border: '1px solid var(--divider)', color: 'var(--ink-faint)' }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--gold)'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'var(--ink-faint)'}
            aria-label="Toggle theme"
          >
            {dark ? <Sun size={16} strokeWidth={1.5} /> : <Moon size={16} strokeWidth={1.5} />}
          </button>

          <a
            href="mailto:chuongbd1012@gmail.com"
            className="text-[13px] px-5 py-2.5 rounded-full font-medium tracking-wide transition-all duration-500"
            style={{ border: '1px solid var(--warm-border)', color: 'var(--gold)' }}
            onMouseEnter={(e) => { e.target.style.backgroundColor = 'var(--gold)'; e.target.style.color = '#fff' }}
            onMouseLeave={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = 'var(--gold)' }}
          >
            Contact
          </a>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={toggle}
            className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300"
            style={{ border: '1px solid var(--divider)', color: 'var(--ink-faint)' }}
            aria-label="Toggle theme"
          >
            {dark ? <Sun size={16} strokeWidth={1.5} /> : <Moon size={16} strokeWidth={1.5} />}
          </button>
          <button onClick={() => setOpen(!open)} style={{ color: 'var(--ink-muted)' }}>
            {open ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
          className="md:hidden backdrop-blur-xl mt-2 mx-4 rounded-2xl p-5 flex flex-col gap-1"
          style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--warm-border)', boxShadow: 'var(--card-shadow)' }}
        >
          {links.map((l, i) => (
            <motion.a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06, duration: 0.3 }}
              className="py-3 px-4 rounded-xl transition-all duration-300 text-sm font-medium"
              style={{ color: 'var(--ink-light)' }}
            >
              {l.label}
            </motion.a>
          ))}
        </motion.div>
      )}
    </motion.nav>
  )
}
