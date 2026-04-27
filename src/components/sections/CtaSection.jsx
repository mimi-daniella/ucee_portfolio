import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useScrollReveal } from '@/hooks/useScrollReveal'

export default function CtaSection() {
  const { ref, isInView } = useScrollReveal()

  return (
    <section
      className="py-24 px-6 md:px-10 text-center relative overflow-hidden"
      style={{ background: 'var(--bg)' }}
      aria-labelledby="cta-heading"
    >
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(124,58,237,0.12) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div ref={ref} className="relative z-10 max-w-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="section-tag justify-center"
        >
          Let's Collaborate
        </motion.div>

        <motion.h2
          id="cta-heading"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="font-sora font-bold text-white mb-4"
          style={{
            fontSize: 'clamp(1.8rem, 4vw, 2.6rem)',
            letterSpacing: '-0.03em',
            lineHeight: 1.1,
          }}
        >
          Ready to tell your story?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-base leading-relaxed mb-8 font-light"
          style={{ color: 'var(--text2)' }}
        >
          From concept to final cut — I bring your vision to life with precision, style, and storytelling that resonates.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Link to="/contact" className="btn-primary">
            Start a Project
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white" aria-hidden="true">
              <path d="M12 4l-1.4 1.4L16.2 11H4v2h12.2l-5.6 5.6L12 20l8-8-8-8z" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
