import { useMemo } from 'react'

export default function ParticlesBg() {
  const particles = useMemo(() => {
    return Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 15,
      duration: Math.random() * 15 + 15,
      color: Math.random() > 0.5 ? 'rgba(124,58,237,0.25)' : 'rgba(6,182,212,0.2)',
    }))
  }, [])

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: `${p.left}%`,
            bottom: '-10px',
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
      {/* Gradient orbs */}
      <div
        className="absolute animate-gradient"
        style={{
          top: '10%', left: '15%',
          width: 400, height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(124,58,237,0.08), transparent 70%)',
          filter: 'blur(60px)',
        }}
      />
      <div
        className="absolute animate-gradient"
        style={{
          bottom: '20%', right: '10%',
          width: 350, height: 350,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(6,182,212,0.06), transparent 70%)',
          filter: 'blur(60px)',
          animationDelay: '4s',
        }}
      />
    </div>
  )
}
