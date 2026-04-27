import { motion } from 'framer-motion'
import { useScrollReveal } from '@/hooks/useScrollReveal'

const stats = [
  { value: '50+', label: 'Projects Delivered' },
  { value: '2+', label: 'Years Experience' },
  { value: '40k+', label: 'Views Generated' },
  { value: '100%', label: 'Client Satisfaction' }
]

export default function StatsSection() {
  const { ref, isInView } = useScrollReveal()

  return (
    <section
      className="py-14 px-6 md:px-10"
      style={{
        background: 'var(--bg2)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
      }}
      aria-label="Portfolio statistics"
    >
      <div
        ref={ref}
        className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-3xl mx-auto text-center"
      >
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <div
              className="font-sora font-extrabold gradient-text"
              style={{ fontSize: 'clamp(2rem, 5vw, 2.75rem)', lineHeight: 1 }}
              aria-label={stat.value}
            >
              {stat.value}
            </div>
            <div
              className="text-xs tracking-widest uppercase mt-2 font-medium"
              style={{ color: 'var(--text3)' }}
            >
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
