import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const awards = [
  { label: 'Semi-finalist', detail: 'Eureka Scientific Research Student Competition', year: '2025', accent: true, image: '/anh3.jpg' },
  { label: 'Academic Scholarship', detail: 'HUIT — 3 consecutive years', year: '2024–2026', accent: false, image: '/hocbong.png' },
  { label: '2nd Prize', detail: 'Faculty Scientific Research Competition, HUIT', year: '2025', accent: false, image: '/anh6.jpg' },
  { label: '3rd Prize', detail: 'IT Innovation Competition', year: '2024', accent: false, image: '/anh2.png' },
]

function ImageLightbox({ src, alt, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[100000] flex items-center justify-center p-4"
      onClick={onClose}
      style={{ cursor: 'zoom-out' }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

      {/* Image */}
      <motion.img
        src={src}
        alt={alt}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="relative max-w-[90vw] max-h-[85vh] object-contain rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      />

      {/* Close button */}
      <motion.button
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ delay: 0.15 }}
        onClick={onClose}
        className="absolute top-6 right-6 w-10 h-10 rounded-full flex items-center justify-center text-white/80 hover:text-white transition-colors"
        style={{ backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)' }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </motion.button>
    </motion.div>
  )
}

function ClickableImage({ src, alt, className, containerClass }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <div className={containerClass} onClick={() => setOpen(true)} style={{ cursor: 'zoom-in' }}>
        <img src={src} alt={alt} className={className} />
      </div>
      <AnimatePresence>
        {open && <ImageLightbox src={src} alt={alt} onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </>
  )
}

export default function Education() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="education" className="py-28 px-6" ref={ref}>
      <div className="max-w-[1100px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
        >
          <div className="text-center mb-16">
            <span className="font-[Cormorant_Garamond] text-lg italic tracking-wide" style={{ color: 'var(--gold)' }}>Academic</span>
            <h2 className="font-[Playfair_Display] text-4xl sm:text-5xl font-bold mt-3 mb-4 tracking-tight" style={{ color: 'var(--ink)' }}>
              Education & Honors
            </h2>
            <div className="section-divider" />
          </div>

          <div className="grid lg:grid-cols-[2fr_3fr] gap-8">
            <div className="card-renaissance rounded-[1.5rem] p-1.5">
              <div className="rounded-[calc(1.5rem-0.375rem)] overflow-hidden h-full flex flex-col" style={{ backgroundColor: 'var(--parchment-deep)' }}>
                <ClickableImage
                  src="/truong.jpg"
                  alt="HUIT Campus"
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  containerClass="h-44 overflow-hidden"
                />
                <div className="p-8 flex flex-col justify-center flex-1">
                  <h3 className="font-[Playfair_Display] text-xl font-bold leading-snug" style={{ color: 'var(--ink)' }}>
                    Ho Chi Minh City University of Industry and Trade
                  </h3>
                  <p className="font-[Cormorant_Garamond] text-base italic mb-6" style={{ color: 'var(--gold)' }}>HUIT</p>

                  <div className="space-y-4 text-sm">
                    {[
                      ['Major', 'Information Technology'],
                      ['Timeline', 'Oct 2022 — Present'],
                      ['GPA', '3.6 / 4.0'],
                    ].map(([label, value]) => (
                      <div key={label} className="flex justify-between items-baseline pb-3" style={{ borderBottom: '1px solid var(--divider)' }}>
                        <span style={{ color: 'var(--ink-faint)' }}>{label}</span>
                        <span className={label === 'GPA' ? 'font-[Playfair_Display] text-lg font-bold' : 'font-medium'} style={{ color: label === 'GPA' ? 'var(--gold)' : 'var(--ink-light)' }}>
                          {value}
                        </span>
                      </div>
                    ))}
                    <div className="pt-2">
                      <div className="flex justify-between items-baseline mb-2">
                        <span style={{ color: 'var(--ink-faint)' }}>English</span>
                        <span className="font-medium" style={{ color: 'var(--ink-light)' }}>TOEIC 700</span>
                      </div>
                      <div className="flex justify-between items-baseline">
                        <span style={{ color: 'var(--ink-faint)' }}>Tiếng Việt</span>
                        <span className="font-medium" style={{ color: 'var(--ink-light)' }}>Native</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {awards.map((a, i) => (
                <motion.div
                  key={a.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
                  className="card-renaissance rounded-[1.25rem] p-6"
                  style={a.accent ? { boxShadow: 'var(--card-shadow), inset 0 0 0 1px var(--warm-border)' } : {}}
                >
                  {a.image && (
                    <ClickableImage
                      src={a.image}
                      alt={a.label}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                      containerClass="mb-3 -mx-1 -mt-1 rounded-lg overflow-hidden h-32"
                    />
                  )}
                  <span className="font-[JetBrains_Mono] text-[11px] tracking-wide" style={{ color: 'var(--gold)' }}>{a.year}</span>
                  <h4 className="font-[Playfair_Display] text-lg font-semibold mt-2 mb-1" style={{ color: 'var(--ink)' }}>{a.label}</h4>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>{a.detail}</p>
                  {a.accent && <div className="mt-3 w-8 h-0.5 rounded-full" style={{ backgroundColor: 'var(--gold)', opacity: 0.4 }} />}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
