import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiSend, FiMail, FiPhone, FiMapPin } from 'react-icons/fi'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

export default function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [focused, setFocused] = useState('')

  const validate = () => {
    const err = {}
    if (!form.name.trim()) err.name = 'Name is required'
    if (!form.email.trim()) err.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) err.email = 'Invalid email'
    if (!form.message.trim()) err.message = 'Message is required'
    return err
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const err = validate()
    if (Object.keys(err).length) {
      setErrors(err)
      return
    }
    setErrors({})
    setSubmitted(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSubmitted(false), 4000)
  }

  const contactInfo = [
    { icon: <FiMail size={18} />, label: 'ashwani45015@gmail.com', href: 'mailto:ashwani45015@gmail.com' },
    { icon: <FiPhone size={18} />, label: '+91 9905026550', href: 'tel:+919905026550' },
    { icon: <FiMapPin size={18} />, label: 'New Delhi, India', href: null },
  ]

  const socials = [
    { icon: <FaGithub size={20} />, href: 'https://github.com/error000007', label: 'GitHub' },
    { icon: <FaLinkedin size={20} />, href: 'https://linkedin.com/in/ashwani-kumar-84770a262', label: 'LinkedIn' },
    { icon: <FiMail size={20} />, href: 'mailto:ashwani45015@gmail.com', label: 'Email' },
  ]

  const inputClass = (field) =>
    `w-full px-4 py-3.5 rounded-xl text-sm outline-none transition-all duration-300 ${
      focused === field ? 'ring-2 ring-[var(--color-primary)]' : ''
    } ${errors[field] ? 'ring-2 ring-red-500' : ''}`

  return (
    <section id="contact" className="relative z-10 section-padding" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm font-semibold tracking-[0.2em] uppercase mb-3" style={{ color: 'var(--color-primary-light)' }}>
            Get In Touch
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <div className="w-16 h-1 mx-auto rounded-full" style={{ background: 'linear-gradient(90deg, var(--color-primary), var(--color-accent))' }} />
        </motion.div>

        <div className="grid md:grid-cols-5 gap-10">
          {/* Info side */}
          <motion.div
            className="md:col-span-2 space-y-8"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <div>
              <h3 className="text-xl font-bold mb-3">Let's work together</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
              </p>
            </div>

            <div className="space-y-4">
              {contactInfo.map((c) => (
                <div key={c.label} className="flex items-center gap-4">
                  <div
                    className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ background: 'rgba(124,58,237,0.12)', color: 'var(--color-primary-light)' }}
                  >
                    {c.icon}
                  </div>
                  {c.href ? (
                    <a href={c.href} className="text-sm hover:text-[var(--color-primary-light)] transition-colors" style={{ color: 'var(--color-text-secondary)' }}>
                      {c.label}
                    </a>
                  ) : (
                    <span className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>{c.label}</span>
                  )}
                </div>
              ))}
            </div>

            <div>
              <p className="text-xs font-semibold mb-3 uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>Follow me</p>
              <div className="flex gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="p-3 rounded-xl transition-all duration-300 hover:-translate-y-1 hover:text-[var(--color-primary-light)]"
                    style={{ background: 'var(--color-dark-800)', color: 'var(--color-text-muted)', border: '1px solid var(--color-dark-600)' }}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Form side */}
          <motion.form
            className="md:col-span-3 rounded-2xl p-6 md:p-8"
            style={{ background: 'var(--color-dark-800)', border: '1px solid var(--color-dark-600)' }}
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="grid sm:grid-cols-2 gap-5 mb-5">
              <div>
                <label className="text-xs font-medium mb-2 block" style={{ color: 'var(--color-text-muted)' }}>Name</label>
                <input
                  type="text"
                  placeholder="Your name"
                  className={inputClass('name')}
                  style={{ background: 'var(--color-dark-700)', color: 'var(--color-text-primary)', border: '1px solid var(--color-dark-600)' }}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  onFocus={() => setFocused('name')}
                  onBlur={() => setFocused('')}
                />
                {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
              </div>
              <div>
                <label className="text-xs font-medium mb-2 block" style={{ color: 'var(--color-text-muted)' }}>Email</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className={inputClass('email')}
                  style={{ background: 'var(--color-dark-700)', color: 'var(--color-text-primary)', border: '1px solid var(--color-dark-600)' }}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  onFocus={() => setFocused('email')}
                  onBlur={() => setFocused('')}
                />
                {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
              </div>
            </div>

            <div className="mb-6">
              <label className="text-xs font-medium mb-2 block" style={{ color: 'var(--color-text-muted)' }}>Message</label>
              <textarea
                rows={5}
                placeholder="Tell me about your project..."
                className={`${inputClass('message')} resize-none`}
                style={{ background: 'var(--color-dark-700)', color: 'var(--color-text-primary)', border: '1px solid var(--color-dark-600)' }}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                onFocus={() => setFocused('message')}
                onBlur={() => setFocused('')}
              />
              {errors.message && <p className="text-xs text-red-400 mt-1">{errors.message}</p>}
            </div>

            <motion.button
              type="submit"
              className="btn-primary w-full justify-center"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {submitted ? '✓ Message Sent!' : <><FiSend /> Send Message</>}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
