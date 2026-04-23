import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiBriefcase } from 'react-icons/fi'

const experiences = [
  {
    role: "Founder's Office Intern",
    company: 'NOCAGE',
    location: 'Delhi',
    period: 'June 2025 – Aug 2025',
    description: 'A startup specializing in strategic investments and portfolio management.',
    highlights: [
      { text: 'Led outreach to 15+ potential investors, resulting in 3 successful funding partnerships', metric: '25%', metricLabel: 'portfolio performance improvement' },
      { text: 'Set up automated reports and organized data pipelines', metric: '30%', metricLabel: 'reduction in data prep time' },
      { text: 'Collaborated with 5+ student unions across Delhi', metric: '5000+', metricLabel: 'new users onboarded' },
    ],
  },
]

const achievements = [
  { icon: '🏆', title: 'JEE Mains AIR 8,775', desc: 'Top 0.7% out of 1 million candidates' },
  { icon: '🎓', title: 'Desh ke Mentor', desc: 'Mentored 6 school students (Grades 9-12)' },
  { icon: '💻', title: 'IEEE DTU – Vihaan', desc: "Active coordinator of Delhi's largest hackathon" },
  { icon: '⚡', title: '250+ LeetCode', desc: 'Data Structures & Algorithms problems solved' },
]

export default function Experience() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="experience" className="relative z-10 section-padding" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm font-semibold tracking-[0.2em] uppercase mb-3" style={{ color: 'var(--color-primary-light)' }}>
            Experience & Achievements
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            My <span className="gradient-text">Journey</span>
          </h2>
          <div className="w-16 h-1 mx-auto rounded-full" style={{ background: 'linear-gradient(90deg, var(--color-primary), var(--color-accent))' }} />
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto mb-20">
          {/* Vertical line */}
          <div
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2"
            style={{ background: 'linear-gradient(to bottom, var(--color-primary), var(--color-accent), transparent)' }}
          />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              className="relative pl-16 md:pl-0 mb-12"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.2 }}
            >
              {/* Timeline dot */}
              <div
                className="absolute left-6 md:left-1/2 top-0 w-4 h-4 rounded-full -translate-x-1/2 z-10"
                style={{
                  background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))',
                  boxShadow: '0 0 20px var(--color-glow-purple)',
                }}
              />

              <div
                className="md:w-[calc(50%-2rem)] md:ml-[calc(50%+2rem)] rounded-2xl p-6"
                style={{ background: 'var(--color-dark-800)', border: '1px solid var(--color-dark-600)' }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="p-2.5 rounded-lg"
                    style={{ background: 'rgba(124,58,237,0.15)', color: 'var(--color-primary-light)' }}
                  >
                    <FiBriefcase size={18} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">{exp.role}</h3>
                    <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                      {exp.company} · {exp.location}
                    </p>
                  </div>
                </div>
                <span
                  className="inline-block text-xs font-mono px-3 py-1 rounded-full mb-4"
                  style={{ background: 'var(--color-dark-700)', color: 'var(--color-accent-light)' }}
                >
                  {exp.period}
                </span>
                <p className="text-sm mb-4 italic" style={{ color: 'var(--color-text-muted)' }}>
                  {exp.description}
                </p>
                <ul className="space-y-3">
                  {exp.highlights.map((h, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <span className="flex-shrink-0 mt-1 w-1.5 h-1.5 rounded-full" style={{ background: 'var(--color-primary)' }} />
                      <div>
                        <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>{h.text}</p>
                        <span className="text-xs font-bold gradient-text">{h.metric}</span>
                        <span className="text-xs ml-1" style={{ color: 'var(--color-text-muted)' }}>{h.metricLabel}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Achievements grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {achievements.map((a, i) => (
            <motion.div
              key={a.title}
              className="group p-6 rounded-2xl text-center transition-all duration-300 hover:-translate-y-2"
              style={{ background: 'var(--color-dark-800)', border: '1px solid var(--color-dark-600)' }}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + i * 0.1 }}
              whileHover={{ boxShadow: '0 8px 30px rgba(124,58,237,0.15)' }}
            >
              <span className="text-3xl mb-3 block">{a.icon}</span>
              <h4 className="font-bold text-sm mb-1 group-hover:text-[var(--color-primary-light)] transition-colors">{a.title}</h4>
              <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{a.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
