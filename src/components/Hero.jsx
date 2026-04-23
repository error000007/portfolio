import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { FiArrowRight, FiMail } from 'react-icons/fi'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative z-10 min-h-screen flex items-center justify-center section-padding"
    >
      <div className="max-w-4xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium mb-8"
          style={{
            background: 'rgba(124,58,237,0.12)',
            border: '1px solid rgba(124,58,237,0.25)',
            color: 'var(--color-primary-light)',
          }}
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Available for opportunities
        </motion.div>

        {/* Name */}
        <motion.h1
          className="text-4xl sm:text-5xl md:text-7xl font-extrabold leading-tight mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
        >
          Hi, I'm{' '}
          <span className="gradient-text">Ashwani Kumar</span>
        </motion.h1>

        {/* Typing animation */}
        <motion.div
          className="text-lg sm:text-xl md:text-2xl font-medium mb-8"
          style={{ color: 'var(--color-text-secondary)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
        >
          <TypeAnimation
            sequence={[
              'Software Engineer',
              2000,
              'MERN Stack Developer',
              2000,
              'Problem Solver',
              2000,
              'AI/ML Enthusiast',
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            style={{ fontFamily: 'var(--font-mono)' }}
          />
        </motion.div>

        {/* Description */}
        <motion.p
          className="text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ color: 'var(--color-text-muted)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          B.Tech in Computer Science at Delhi Technological University. Passionate about
          building scalable applications, AI-powered systems, and solving complex problems.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85 }}
        >
          <a href="#projects" className="btn-primary">
            View Projects <FiArrowRight />
          </a>
          <a href="#contact" className="btn-outline">
            <FiMail /> Contact Me
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div
          className="flex items-center justify-center gap-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          {[
            { icon: <FaGithub size={20} />, href: 'https://github.com/error000007', label: 'GitHub' },
            { icon: <FaLinkedin size={20} />, href: 'https://linkedin.com/in/ashwani-kumar-84770a262', label: 'LinkedIn' },
            { icon: <FiMail size={20} />, href: 'mailto:ashwani45015@gmail.com', label: 'Email' },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="p-3 rounded-xl transition-all duration-300 hover:bg-[var(--color-dark-700)] hover:text-[var(--color-primary-light)] hover:-translate-y-1"
              style={{ color: 'var(--color-text-muted)' }}
            >
              {s.icon}
            </a>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div
            className="w-5 h-8 rounded-full border-2 flex items-start justify-center pt-1.5"
            style={{ borderColor: 'var(--color-dark-500)' }}
          >
            <div
              className="w-1 h-2 rounded-full"
              style={{ background: 'var(--color-primary)' }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
