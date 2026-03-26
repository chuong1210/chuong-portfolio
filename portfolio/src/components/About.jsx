import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="py-28 px-6" ref={ref}>
      <div className="max-w-[900px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
          className="text-center"
        >
          <span className="font-[Cormorant_Garamond] text-lg italic tracking-wide" style={{ color: 'var(--gold)' }}>
            Introduction
          </span>
          <h2 className="font-[Playfair_Display] text-4xl sm:text-5xl font-bold mt-3 mb-4 tracking-tight" style={{ color: 'var(--ink)' }}>
            About Me
          </h2>
          <div className="section-divider mb-14" />

          <div className="relative">
            <span className="absolute -top-8 -left-4 font-[Playfair_Display] text-[120px] leading-none select-none pointer-events-none" style={{ color: 'var(--gold)', opacity: 0.08 }}>
              &ldquo;
            </span>
            <p className="font-[Cormorant_Garamond] text-xl sm:text-2xl leading-[1.8] mb-8 max-w-[65ch] mx-auto" style={{ color: 'var(--ink-light)' }}>
              I am a versatile and passionate <strong style={{ color: 'var(--ink)', fontWeight: 600 }}>Software Engineer</strong> with
              a unique dual-focus on building highly scalable <strong style={{ color: 'var(--burgundy)', fontWeight: 600 }}>Backend Architectures</strong> and
              integrating advanced <strong style={{ color: 'var(--gold)', fontWeight: 600 }}>Artificial Intelligence / Computer Vision</strong> models.
            </p>
            <p className="text-base leading-[1.85] max-w-[60ch] mx-auto" style={{ color: 'var(--ink-muted)' }}>
              With a strong foundation in .NET/C# for enterprise-level microservices and Python for machine learning pipelines,
              I bridge the gap between complex AI research and production-ready applications. Whether it&apos;s designing event-driven
              backend systems with Apache Kafka, or training YOLO/ResNet models for real-time image processing, I am dedicated
              to delivering comprehensive, data-driven, and robust technological solutions.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
