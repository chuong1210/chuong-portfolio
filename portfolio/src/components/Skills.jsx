import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const tabs = [
  {
    id: 'ai',
    label: 'AI & Data Science',
    skills: [
      'OpenCV', 'YOLOv12', 'SAM', 'Faster R-CNN', 'ResNet / CNNs / RNNs',
      'TensorFlow', 'PyTorch', 'Keras', 'Scikit-learn',
      'RAG', 'LangChain', 'LangGraph', 'Google ADK', 'A2A', 'Langflow', 'LLMs',
      'PPO', 'NCF', 'Pandas', 'NumPy', 'Matplotlib',
    ],
  },
  {
    id: 'backend',
    label: 'Backend & Architecture',
    skills: [
      'C# / .NET 8', 'Python', 'Java', 'TypeScript', 'SQL',
      'ASP.NET Core 8', 'Spring Boot',
      'SQL Server', 'PostgreSQL', 'MySQL', 'SQLite',
      'Redis', 'Elasticsearch', 'FAISS', 'Firebase',
      'Microservices', 'CQRS / MediatR', 'Event-driven', 'gRPC', 'SignalR', 'REST',
      'Apache Kafka', 'JWT', 'OAuth 2.0',
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend & DevOps',
    skills: [
      'ReactJS', 'Next.js', 'Tailwind CSS',
      'Zustand', 'Redux', 'TanStack Query',
      'Docker', 'Git / GitHub', 'GitLab CI/CD',
      'Microsoft Azure', 'Linux', 'Postman',
    ],
  },
]

export default function Skills() {
  const [active, setActive] = useState('ai')
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const current = tabs.find((t) => t.id === active)

  return (
    <section id="skills" className="py-28 px-6" ref={ref} style={{ backgroundColor: 'var(--parchment-deep)' }}>
      <div className="max-w-[1100px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
        >
          <div className="text-center mb-14">
            <span className="font-[Cormorant_Garamond] text-lg italic tracking-wide" style={{ color: 'var(--gold)' }}>
              Expertise
            </span>
            <h2 className="font-[Playfair_Display] text-4xl sm:text-5xl font-bold mt-3 mb-4 tracking-tight" style={{ color: 'var(--ink)' }}>
              Technical Skills
            </h2>
            <div className="section-divider" />
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {tabs.map((tab) => {
              const isActive = active === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => setActive(tab.id)}
                  className="px-6 py-3 rounded-full text-sm font-medium transition-all duration-500 active:scale-[0.97]"
                  style={isActive
                    ? { backgroundColor: 'var(--ink)', color: 'var(--parchment)', boxShadow: '0 4px 16px -4px rgba(26,22,18,0.2)' }
                    : { backgroundColor: 'var(--card-bg)', color: 'var(--ink-muted)', border: '1px solid var(--divider)' }
                  }
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
            className="flex flex-wrap justify-center gap-3"
          >
            {current.skills.map((name, i) => (
              <motion.span
                key={name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03, duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
                className="px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-500 cursor-default active:scale-[0.97]"
                style={{ backgroundColor: 'var(--card-bg)', color: 'var(--ink-light)', border: '1px solid var(--divider)' }}
                onMouseEnter={(e) => { e.target.style.borderColor = 'var(--warm-border)'; e.target.style.boxShadow = '0 2px 12px -4px rgba(184,134,11,0.12)' }}
                onMouseLeave={(e) => { e.target.style.borderColor = 'var(--divider)'; e.target.style.boxShadow = 'none' }}
              >
                {name}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
