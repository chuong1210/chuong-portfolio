import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { GitFork, Link2, Mail, Download, ChevronDown } from 'lucide-react'

const titles = ['AI / Computer Vision Engineer', 'Backend Developer', 'Full-Stack Engineer']

function useTypingEffect(strings, typingSpeed = 70, deletingSpeed = 35, pause = 2200) {
  const [text, setText] = useState('')
  const [index, setIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = strings[index]
    let timeout
    if (!isDeleting && text === current) {
      timeout = setTimeout(() => setIsDeleting(true), pause)
    } else if (isDeleting && text === '') {
      setIsDeleting(false)
      setIndex((i) => (i + 1) % strings.length)
    } else {
      timeout = setTimeout(
        () => setText(isDeleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1)),
        isDeleting ? deletingSpeed : typingSpeed
      )
    }
    return () => clearTimeout(timeout)
  }, [text, isDeleting, index, strings, typingSpeed, deletingSpeed, pause])
  return text
}

export default function Hero() {
  const typed = useTypingEffect(titles)

  return (
    <section className="relative min-h-[100dvh] flex items-center pt-24 pb-16 overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full blur-[100px] pointer-events-none" style={{ background: 'radial-gradient(circle, var(--gold-muted), transparent)' }} />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full blur-[100px] pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(114,47,55,0.06), transparent)' }} />

      <div className="max-w-[1200px] mx-auto px-6 grid lg:grid-cols-[1fr_auto] gap-16 items-center w-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.32, 0.72, 0, 1] }}
        >
          <p className="font-[Cormorant_Garamond] text-lg italic tracking-wide mb-6" style={{ color: 'var(--gold)' }}>
            Software Engineer & Researcher
          </p>
          <h1 className="font-[Playfair_Display] text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] mb-4 tracking-tight" style={{ color: 'var(--ink)' }}>
            Võ Ngọc<br />
            Nguyên Chương
          </h1>
          <div className="h-9 mb-8">
            <span className="font-[JetBrains_Mono] text-base" style={{ color: 'var(--ink-muted)' }}>
              {typed}
              <span className="animate-pulse" style={{ color: 'var(--gold)' }}>|</span>
            </span>
          </div>
          <p className="text-base max-w-lg mb-10 leading-[1.75]" style={{ color: 'var(--ink-muted)' }}>
            Bridging the gap between complex AI research and production-ready backend systems.
            Based in Ho Chi Minh City, Vietnam.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <a
              href="#projects"
              className="group px-7 py-3.5 rounded-full font-medium text-sm transition-all duration-500 active:scale-[0.98] flex items-center gap-2"
              style={{ backgroundColor: 'var(--ink)', color: 'var(--parchment)' }}
            >
              View Projects
              <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center group-hover:translate-x-0.5 transition-transform duration-300">
                <ChevronDown size={13} className="-rotate-90" />
              </span>
            </a>
            <a
              href="/CV_BackEnd_VoNgocNguyenChuong.pdf"
              download
              className="px-7 py-3.5 rounded-full font-medium text-sm transition-all duration-500 active:scale-[0.98] flex items-center gap-2"
              style={{ border: '1px solid var(--divider)', color: 'var(--ink-light)' }}
            >
              <Download size={15} strokeWidth={1.5} /> Download CV
            </a>
          </div>

          <div className="flex gap-3">
            {[
              { icon: GitFork, href: 'https://github.com/chuong1210', label: 'GitHub' },
              { icon: Link2, href: 'https://www.linkedin.com/in/vo-ngoc-nguyen-chuong-6baa80283/', label: 'LinkedIn' },
              { icon: Mail, href: 'mailto:chuongbd1012@gmail.com', label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-500 active:scale-[0.96]"
                style={{ border: '1px solid var(--divider)', color: 'var(--ink-faint)' }}
                onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--gold)'; e.currentTarget.style.borderColor = 'var(--warm-border)' }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--ink-faint)'; e.currentTarget.style.borderColor = 'var(--divider)' }}
                aria-label={label}
              >
                <Icon size={18} strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Avatar — REPLACE src WITH YOUR PHOTO */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.32, 0.72, 0, 1] }}
          className="hidden lg:flex justify-center"
        >
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem]" style={{ border: '1px solid var(--warm-border)' }} />
            <div className="absolute -inset-8 rounded-[2.5rem]" style={{ border: '1px solid var(--divider)' }} />
            <div className="relative w-80 h-[420px] rounded-[1.5rem] overflow-hidden" style={{ boxShadow: '0 20px 60px -15px rgba(26,22,18,0.18)' }}>
              {/*
                ===========================================
                  THAY ANH MAT CUA BAN O DAY
                  Dat file anh vao thu muc public/
                  roi doi src thanh "/ten-file-anh.jpg"
                ===========================================
              */}
              <img
                src="/anh1.jpg"
                alt="V\u00f5 Ng\u1ecdc Nguy\u00ean Ch\u01b0\u01a1ng"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
            <motion.div
              animate={{ y: [-4, 4, -4] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-6 -left-6 rounded-xl px-4 py-2.5"
              style={{ backgroundColor: 'var(--card-bg)', boxShadow: 'var(--card-shadow)', border: '1px solid var(--card-border)' }}
            >
              <span className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>GPA</span>
              <span className="block font-[Playfair_Display] text-lg font-bold" style={{ color: 'var(--gold)' }}>3.6 / 4.0</span>
            </motion.div>
            <motion.div
              animate={{ y: [4, -4, 4] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-4 -right-6 rounded-xl px-4 py-2.5"
              style={{ backgroundColor: 'var(--card-bg)', boxShadow: 'var(--card-shadow)', border: '1px solid var(--card-border)' }}
            >
              <span className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>Focus</span>
              <span className="block font-[JetBrains_Mono] text-sm font-medium" style={{ color: 'var(--burgundy)' }}>AI & Backend</span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 rounded-full flex justify-center pt-2" style={{ border: '1px solid var(--divider)' }}>
          <motion.div
            animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-1 rounded-full" style={{ backgroundColor: 'var(--gold)' }}
          />
        </div>
      </motion.div>
    </section>
  )
}
