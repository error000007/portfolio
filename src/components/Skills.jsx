import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const categories = [
  {
    title: 'Languages',
    skills: [
      { name: 'JavaScript', level: 90 },
      { name: 'Python', level: 85 },
      { name: 'C++', level: 80 },
      { name: 'Java', level: 75 },
      { name: 'SQL', level: 80 },
    ],
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'React.js', level: 90 },
      { name: 'HTML/CSS', level: 92 },
      { name: 'Tailwind CSS', level: 88 },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', level: 85 },
      { name: 'Express.js', level: 85 },
      { name: 'REST APIs', level: 88 },
      { name: 'Spring Boot', level: 65 },
    ],
  },
  {
    title: 'Tools & AI',
    skills: [
      { name: 'Git / GitHub', level: 90 },
      { name: 'MongoDB', level: 82 },
      { name: 'LangChain', level: 78 },
      { name: 'Docker', level: 60 },
    ],
  },
]

export default function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="skills" className="relative z-10 section-padding" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm font-semibold tracking-[0.2em] uppercase mb-3" style={{ color: 'var(--color-primary-light)' }}>
            Expertise
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-16 h-1 mx-auto rounded-full" style={{ background: 'linear-gradient(90deg, var(--color-primary), var(--color-accent))' }} />
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-8">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              className="rounded-2xl p-6"
              style={{ background: 'var(--color-dark-800)', border: '1px solid var(--color-dark-600)' }}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 * ci, duration: 0.5 }}
            >
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ background: 'var(--color-primary)' }}
                />
                {cat.title}
              </h3>

              <div className="space-y-5">
                {cat.skills.map((skill, si) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium" style={{ color: 'var(--color-text-secondary)' }}>
                        {skill.name}
                      </span>
                      <span className="text-xs font-mono" style={{ color: 'var(--color-text-muted)' }}>
                        {skill.level}%
                      </span>
                    </div>
                    <div
                      className="h-2 rounded-full overflow-hidden"
                      style={{ background: 'var(--color-dark-600)' }}
                    >
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: 'linear-gradient(90deg, var(--color-primary), var(--color-accent))' }}
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{ delay: 0.3 + ci * 0.15 + si * 0.08, duration: 1, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
