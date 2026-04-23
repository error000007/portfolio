import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiCode, FiDatabase, FiCpu } from 'react-icons/fi'

const stats = [
  { value: '250+', label: 'LeetCode Problems' },
  { value: '8,775', label: 'AIR JEE Mains' },
  { value: '5000+', label: 'Users Onboarded' },
]

const techStack = [
  { name: 'React.js', category: 'Frontend' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Express.js', category: 'Backend' },
  { name: 'MongoDB', category: 'Database' },
  { name: 'Python', category: 'Language' },
  { name: 'C++', category: 'Language' },
  { name: 'JavaScript', category: 'Language' },
  { name: 'SQL', category: 'Database' },
  { name: 'LangChain', category: 'AI/ML' },
  { name: 'TailwindCSS', category: 'Frontend' },
]

const highlights = [
  { icon: <FiCode size={22} />, title: 'Full Stack', desc: 'MERN stack applications with modern architectures' },
  { icon: <FiCpu size={22} />, title: 'AI / GenAI', desc: 'LangChain, LangGraph, LLM Tooling & Prompt Engineering' },
  { icon: <FiDatabase size={22} />, title: 'Problem Solving', desc: 'Strong DSA foundation with competitive programming' },
]

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 })

  return (
    <section id="about" className="relative z-10 section-padding" ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm font-semibold tracking-[0.2em] uppercase mb-3" style={{ color: 'var(--color-primary-light)' }}>
            About Me
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Building the <span className="gradient-text">future</span> with code
          </h2>
          <div className="w-16 h-1 mx-auto rounded-full" style={{ background: 'linear-gradient(90deg, var(--color-primary), var(--color-accent))' }} />
        </motion.div>

        {/* Bio + highlights */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-base leading-relaxed mb-6" style={{ color: 'var(--color-text-secondary)' }}>
              I'm a Computer Science undergraduate at <strong style={{ color: 'var(--color-text-primary)' }}>Delhi Technological University</strong> (formerly DCE), passionate about creating impactful software solutions. From building AI-powered autonomous code generation systems to real-time traffic management platforms, I thrive on solving complex problems with elegant code.
            </p>
            <p className="text-base leading-relaxed mb-8" style={{ color: 'var(--color-text-secondary)' }}>
              My expertise spans the MERN stack, Python, C++, and cutting-edge AI/GenAI technologies. I believe in writing clean, scalable code and continuously pushing the boundaries of what's possible.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  className="text-center p-4 rounded-xl"
                  style={{ background: 'var(--color-dark-800)' }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  <div className="text-xl md:text-2xl font-bold gradient-text">{s.value}</div>
                  <div className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>{s.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Highlights */}
          <motion.div
            className="space-y-5"
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {highlights.map((h, i) => (
              <motion.div
                key={h.title}
                className="flex gap-4 p-5 rounded-xl transition-all duration-300 hover:translate-x-2"
                style={{ background: 'var(--color-dark-800)', border: '1px solid var(--color-dark-600)' }}
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.12 }}
              >
                <div
                  className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.15), rgba(6,182,212,0.1))', color: 'var(--color-primary-light)' }}
                >
                  {h.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-base mb-1">{h.title}</h3>
                  <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>{h.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Tech stack pills */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
        >
          <p className="text-sm font-semibold mb-4" style={{ color: 'var(--color-text-muted)' }}>Tech I work with</p>
          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((t, i) => (
              <motion.span
                key={t.name}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:scale-105 cursor-default"
                style={{
                  background: 'var(--color-dark-800)',
                  border: '1px solid var(--color-dark-600)',
                  color: 'var(--color-text-secondary)',
                }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.65 + i * 0.04 }}
                whileHover={{ borderColor: 'var(--color-primary)', color: 'var(--color-primary-light)' }}
              >
                {t.name}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
