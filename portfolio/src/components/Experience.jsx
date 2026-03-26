import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ClickableImage } from './ImageLightbox'

const jobs = [
  {
    company: 'Martech Boiler JSC',
    role: 'Fullstack / Backend Developer',
    period: 'Dec 2025 — Present',
    image: '/anh5.jpg',
    bullets: [
      'Developed and maintained microservices-based ERP, Helpdesk, and Workflow systems supporting core business operations.',
      'Built scalable backend services using C# (.NET Core 8) with Apache Kafka for event-driven architecture and Redis for caching and SLA calculation/tracking.',
      'Implemented REST/gRPC APIs and SignalR to enable real-time notifications and reliable inter-service communication.',
      'Developed responsive user interfaces using ReactJS and TypeScript, tightly integrating frontend with distributed backend services.',
    ],
    tags: ['.NET Core 8', 'Kafka', 'Redis', 'gRPC', 'SignalR', 'ReactJS'],
  },
  {
    company: 'Ricons Construction Investment JSC',
    role: 'AI Agent & Backend Developer Intern',
    period: 'Jun 2025 — Sep 2025',
    image: '/anh4.jpg',
    bullets: [
      'Engineered a Multi-Agent ecosystem using LangGraph and Google ADK to automate project tracking tasks in construction management.',
      'Built and optimized a RAG pipeline with FAISS and LLMs, achieving high accuracy in retrieving data from unstructured internal documents.',
      'Integrated AI services into the corporate ERP system via high-performance Python (Flask) RESTful APIs and Redis caching.',
      'Containerized the full application stack with Docker and established a GitLab CI/CD pipeline for automated, scalable deployment.',
    ],
    tags: ['LangGraph', 'Google ADK', 'RAG', 'FAISS', 'Docker', 'Flask'],
  },
]

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="experience" className="py-28 px-6" ref={ref}>
      <div className="max-w-[900px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
        >
          <div className="text-center mb-16">
            <span className="font-[Cormorant_Garamond] text-lg italic tracking-wide" style={{ color: 'var(--gold)' }}>Career</span>
            <h2 className="font-[Playfair_Display] text-4xl sm:text-5xl font-bold mt-3 mb-4 tracking-tight" style={{ color: 'var(--ink)' }}>
              Work Experience
            </h2>
            <div className="section-divider" />
          </div>

          <div className="relative">
            <div className="absolute left-[19px] top-3 bottom-3 w-px hidden sm:block" style={{ background: 'linear-gradient(to bottom, var(--warm-border), transparent)' }} />
            <div className="flex flex-col gap-14">
              {jobs.map((job, i) => (
                <motion.div
                  key={job.company}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.2, duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
                  className="relative sm:pl-14"
                >
                  <div className="absolute left-3 top-1.5 w-[9px] h-[9px] rounded-full hidden sm:block" style={{ border: '2px solid var(--gold)', backgroundColor: 'var(--parchment)' }} />

                  {job.image && (
                    <ClickableImage
                      src={job.image}
                      alt={job.company}
                      className="w-full h-full object-cover"
                      containerClass="mb-5 rounded-xl overflow-hidden h-48 sm:h-56"
                    />
                  )}

                  <div className="flex flex-wrap items-baseline justify-between gap-3 mb-5">
                    <div>
                      <h3 className="font-[Playfair_Display] text-xl font-semibold" style={{ color: 'var(--ink)' }}>{job.role}</h3>
                      <p className="text-sm mt-1" style={{ color: 'var(--ink-muted)' }}>{job.company}</p>
                    </div>
                    <span className="font-[JetBrains_Mono] text-xs px-3 py-1.5 rounded-full" style={{ color: 'var(--gold)', backgroundColor: 'var(--gold-muted)' }}>
                      {job.period}
                    </span>
                  </div>

                  <ul className="space-y-3 mb-6">
                    {job.bullets.map((b, j) => (
                      <li key={j} className="text-[15px] leading-[1.8] flex gap-3" style={{ color: 'var(--ink-muted)' }}>
                        <span className="mt-[3px] shrink-0 text-lg leading-none" style={{ color: 'var(--gold)' }}>&middot;</span>
                        {b}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {job.tags.map((tag) => (
                      <span key={tag} className="text-xs px-3 py-1.5 rounded-full font-[JetBrains_Mono]" style={{ color: 'var(--ink-muted)', backgroundColor: 'var(--tag-bg)', border: '1px solid var(--divider)' }}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  {i < jobs.length - 1 && <div className="mt-14" style={{ borderTop: '1px solid var(--divider)' }} />}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
