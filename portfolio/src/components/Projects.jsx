import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { GitFork, ExternalLink } from 'lucide-react'

const projects = [
  {
    title: 'Smart Meal',
    subtitle: 'AI-Driven Nutrition & Meal Planning',
    desc: 'An intelligent dietary system combining modern Backend architecture with advanced AI models for personalized nutrition. Utilized ResNet, YOLOv12, and SAM for food image analysis, PPO/NCF for adaptive meal recommendations, and RAG for nutritional Q&A.',
    image: '/doan1.png',
    tags: ['YOLOv12', 'SAM', 'RAG', 'PPO', 'Python', 'ResNet'],
    span: true,
    github: '#',
  },
  {
    title: 'VShop',
    subtitle: 'E-commerce Backend System',
    desc: 'High-performance e-commerce backend API with Elasticsearch for search, Redis caching, Apache Kafka for async order processing, and VNPay/ZaloPay payment integration.',
    image: '/doan2.png',
    tags: ['ASP.NET', 'Kafka', 'Redis', 'Elasticsearch'],
    github: 'https://github.com/chuong1210/VShop',
  },
  {
    title: 'Health Companion',
    subtitle: 'Fitness Tracking System',
    desc: 'Comprehensive fitness tracking with CQRS architecture, enabling health journey management including weight, BMI, workouts, daily steps, water intake, and sleep.',
    image: '/doan3.png',
    tags: ['.NET Core', 'CQRS', 'MediatR', 'Flutter'],
    github: 'https://github.com/chuong1210/ApiFitnessApp',
  },
]

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" className="py-28 px-6" ref={ref} style={{ backgroundColor: 'var(--parchment-deep)' }}>
      <div className="max-w-[1100px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
        >
          <div className="text-center mb-16">
            <span className="font-[Cormorant_Garamond] text-lg italic tracking-wide" style={{ color: 'var(--gold)' }}>Portfolio</span>
            <h2 className="font-[Playfair_Display] text-4xl sm:text-5xl font-bold mt-3 mb-4 tracking-tight" style={{ color: 'var(--ink)' }}>
              Featured Projects
            </h2>
            <div className="section-divider" />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((p, i) => (
              <motion.article
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.15, duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
                className={`group card-renaissance rounded-[1.5rem] overflow-hidden ${p.span ? 'md:col-span-2' : ''}`}
              >
                <div className="p-1.5">
                  <div className={`relative overflow-hidden rounded-[calc(1.5rem-0.375rem)] ${p.span ? 'h-64 sm:h-80' : 'h-56'}`}>
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-4">
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/15 text-white text-sm font-medium hover:bg-white/25 transition-all duration-300 backdrop-blur-sm"
                      >
                        <GitFork size={15} strokeWidth={1.5} /> Source
                      </a>
                      <span className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium backdrop-blur-sm" style={{ background: 'rgba(184,134,11,0.25)', color: '#e8c164' }}>
                        <ExternalLink size={15} strokeWidth={1.5} /> Demo
                      </span>
                    </div>
                  </div>
                </div>

                <div className="px-7 pb-7 pt-4">
                  <p className="font-[Cormorant_Garamond] text-sm italic mb-1" style={{ color: 'var(--gold)' }}>{p.subtitle}</p>
                  <h3 className="font-[Playfair_Display] text-2xl font-bold mb-3" style={{ color: 'var(--ink)' }}>{p.title}</h3>
                  <p className="text-sm leading-[1.8] mb-5" style={{ color: 'var(--ink-muted)' }}>{p.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map((tag) => (
                      <span key={tag} className="text-xs px-3 py-1.5 rounded-full font-[JetBrains_Mono]" style={{ color: 'var(--ink-muted)', backgroundColor: 'var(--tag-bg)', border: '1px solid var(--divider)' }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
