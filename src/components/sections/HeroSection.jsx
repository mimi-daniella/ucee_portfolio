import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function HeroSection() {
  const videoRef = useRef(null)

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Background layer */}
      <div className="absolute inset-0 z-0">
        {/* Ambient orbs */}
        <div
          className="orb w-[700px] h-[700px] -top-32 -left-32"
          style={{
            background: 'radial-gradient(circle, rgba(124,58,237,0.4) 0%, transparent 70%)',
            animationDelay: '0s',
          }}
          aria-hidden="true"
        />
        <div
          className="orb w-[600px] h-[600px] -bottom-20 -right-20"
          style={{
            background: 'radial-gradient(circle, rgba(59,130,246,0.3) 0%, transparent 70%)',
            animationDelay: '4s',
          }}
          aria-hidden="true"
        />

        {/* Background image / video */}
        <div className="absolute inset-0 overflow-hidden">
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            poster="https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260"
            className="absolute inset-0 w-full h-full object-cover z-0"
            aria-hidden="true"
          >
            <source src="/videos/hero-reel.mp4" type="video/mp4" />
          </video>

          {/* Gradient overlay */}
          <div
            className="absolute inset-0 z-10"
            style={{
              background:
                'linear-gradient(180deg, rgba(8,8,15,0.25) 0%, rgba(8,8,15,0.55) 60%, #08080f 100%)',
            }}
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
        >
          {/* Availability badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2.5 mb-8 px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase"
            style={{
              background: 'var(--glass)',
              border: '1px solid var(--border2)',
              backdropFilter: 'blur(10px)',
              color: 'var(--accent3)',
            }}
            aria-label="Currently available for projects"
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{
                background: 'var(--accent3)',
                animation: 'pulseDot 2s ease-in-out infinite',
              }}
              aria-hidden="true"
            />
            Available for Projects · 2026
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.8 }}
            className="font-sora font-extrabold leading-none mb-6"
            style={{
              fontSize: 'clamp(2.8rem, 8vw, 5.8rem)',
              letterSpacing: '-0.04em',
            }}
          >
            <span className="block text-white">Crafting Visual</span>
            <span className="block gradient-text">Stories That Hit</span>
            <span className="block text-white">Different</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.7 }}
            className="text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed font-light"
            style={{ color: 'var(--text2)' }}
          >
            Video editor creating clean, high-impact edits for brands and creators. Turning ideas into visuals that hit different.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.72, duration: 0.6 }}
            className="flex items-center justify-center gap-4 flex-wrap"
          >
            <Link to="/portfolio" className="btn-primary">
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
              View Portfolio
            </Link>
            <Link to="/contact" className="btn-secondary">
              Work With Me
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        style={{ color: 'var(--text3)' }}
        aria-hidden="true"
      >
        <div
          className="w-px h-12 rounded"
          style={{
            background: 'linear-gradient(to bottom, transparent, var(--accent3))',
            animation: 'scrollLine 1.8s ease-in-out infinite',
          }}
        />
        <span className="text-[10px] tracking-widest uppercase font-semibold">Scroll</span>
      </motion.div>
    </section>
  )
}
