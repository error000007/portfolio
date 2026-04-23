import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiExternalLink, FiGithub } from 'react-icons/fi'

const projects = [
  {
    title: 'AI-Powered Code Generation System',
    description: 'A multi-agent system that generates full-stack applications from natural language prompts. Features a 5-agent pipeline (Planner → Architect → Coder → Reviewer → Fixer) with automated review loops.',
    tech: ['LangGraph', 'LangChain', 'Python', 'React'],
    github: 'https://github.com/error000007',
    live: '#',
    year: '2025',
    featured: true,
  },
  {
    title: 'Smart Traffic Management System',
    description: 'An AI-based traffic control system using real-time vehicle detection and tracking with YOLOv8 + DeepSORT. Features a weighted optimization algorithm for dynamic signal timing.',
    tech: ['Python', 'YOLOv8', 'OpenCV', 'DeepSORT', 'Streamlit'],
    github: 'https://github.com/error000007',
    live: '#',
    year: '2024',
    featured: true,
  },
  {
    title: 'Portfolio Website',
    description: 'A modern, responsive portfolio website built with React, Tailwind CSS, and Framer Motion. Features dark/light mode, smooth animations, and particle effects.',
    tech: ['React', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    github: 'https://github.com/error000007',
    live: '#',
    year: '2025',
    featured: false,
  },
]

export default function Projects() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="projects" className="relative z-10 section-padding" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm font-semibold tracking-[0.2em] uppercase mb-3" style={{ color: 'var(--color-primary-light)' }}>
            Portfolio
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-16 h-1 mx-auto rounded-full" style={{ background: 'linear-gradient(90deg, var(--color-primary), var(--color-accent))' }} />
        </motion.div>

        <div className="grid gap-8">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              className="group relative rounded-2xl overflow-hidden transition-all duration-500"
              style={{
                background: 'var(--color-dark-800)',
                border: '1px solid var(--color-dark-600)',
              }}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 * i, duration: 0.6 }}
              whileHover={{ y: -4 }}
            >
              {/* Glow effect on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: 'linear-gradient(135deg, rgba(124,58,237,0.05), rgba(6,182,212,0.03))',
                }}
              />

              <div className="relative p-6 md:p-8">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    {p.featured && (
                      <span
                        className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3"
                        style={{ background: 'rgba(124,58,237,0.15)', color: 'var(--color-primary-light)' }}
                      >
                        Featured
                      </span>
                    )}
                    <h3 className="text-xl md:text-2xl font-bold group-hover:text-[var(--color-primary-light)] transition-colors duration-300">
                      {p.title}
                    </h3>
                    <span className="text-xs font-mono mt-1 block" style={{ color: 'var(--color-text-muted)' }}>
                      {p.year}
                    </span>
                  </div>
                  <div className="flex gap-3">
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-lg transition-all duration-300 hover:bg-[var(--color-dark-600)] hover:text-[var(--color-primary-light)]"
                      style={{ color: 'var(--color-text-muted)' }}
                      aria-label={`${p.title} GitHub`}
                    >
                      <FiGithub size={18} />
                    </a>
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-lg transition-all duration-300 hover:bg-[var(--color-dark-600)] hover:text-[var(--color-accent)]"
                      style={{ color: 'var(--color-text-muted)' }}
                      aria-label={`${p.title} Live Demo`}
                    >
                      <FiExternalLink size={18} />
                    </a>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: 'var(--color-text-secondary)' }}>
                  {p.description}
                </p>

                {/* Tech */}
                <div className="flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1.5 rounded-md text-xs font-mono font-medium"
                      style={{ background: 'var(--color-dark-700)', color: 'var(--color-accent-light)' }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom gradient line */}
              <div
                className="h-[2px] w-0 group-hover:w-full transition-all duration-700"
                style={{ background: 'linear-gradient(90deg, var(--color-primary), var(--color-accent))' }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
