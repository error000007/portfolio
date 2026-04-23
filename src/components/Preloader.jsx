import { motion } from 'framer-motion'

export default function Preloader() {
  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
      style={{ background: '#0a0a0f' }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
    >
      <motion.div
        className="relative flex items-center justify-center"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Spinning ring */}
        <motion.div
          className="w-20 h-20 rounded-full border-2 border-transparent"
          style={{ borderTopColor: '#7c3aed', borderRightColor: '#06b6d4' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
        />
        {/* Inner pulse */}
        <motion.div
          className="absolute w-8 h-8 rounded-full"
          style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)' }}
          animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </motion.div>
      <motion.p
        className="mt-8 text-sm tracking-[0.3em] uppercase"
        style={{ color: '#a0a0b8' }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        Loading
      </motion.p>
      {/* Progress bar */}
      <motion.div
        className="mt-4 h-[2px] rounded-full"
        style={{ background: 'linear-gradient(90deg, #7c3aed, #06b6d4)' }}
        initial={{ width: 0 }}
        animate={{ width: 160 }}
        transition={{ duration: 2, ease: 'easeInOut' }}
      />
    </motion.div>
  )
}
