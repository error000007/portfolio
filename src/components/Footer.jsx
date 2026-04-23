import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { FiMail, FiHeart } from 'react-icons/fi'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      className="relative z-10 py-8 px-6"
      style={{ borderTop: '1px solid var(--color-dark-600)' }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-1 text-sm" style={{ color: 'var(--color-text-muted)' }}>
          <span>© {year} Ashwani Kumar. Built with</span>
          <FiHeart size={14} className="text-red-400 mx-0.5" />
          <span>& React</span>
        </div>

        <div className="flex items-center gap-4">
          {[
            { icon: <FaGithub size={18} />, href: 'https://github.com/error000007', label: 'GitHub' },
            { icon: <FaLinkedin size={18} />, href: 'https://linkedin.com/in/ashwani-kumar-84770a262', label: 'LinkedIn' },
            { icon: <FiMail size={18} />, href: 'mailto:ashwani45015@gmail.com', label: 'Email' },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="transition-all duration-300 hover:text-[var(--color-primary-light)] hover:-translate-y-0.5"
              style={{ color: 'var(--color-text-muted)' }}
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
