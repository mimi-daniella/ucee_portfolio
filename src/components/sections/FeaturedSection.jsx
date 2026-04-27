import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import VideoCard from '@/components/ui/VideoCard'
import { getFeaturedVideos } from '@/data/videos'
import { useScrollReveal } from '@/hooks/useScrollReveal'

export default function FeaturedSection() {
  const featured = getFeaturedVideos()
  const { ref, isInView } = useScrollReveal()

  return (
    <section
      className="py-24 px-6 md:px-10"
      style={{ background: 'var(--bg)' }}
      aria-labelledby="featured-heading"
    >
      {/* Header */}
      <div className="flex items-end justify-between mb-14 flex-wrap gap-4">
        <div ref={ref}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="section-tag"
          >
            Featured Work
          </motion.div>
          <motion.h2
            id="featured-heading"
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="font-sora font-bold text-white"
            style={{
              fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
            }}
          >
            Recent Projects
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.25 }}
        >
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide transition-all duration-300 group"
            style={{ color: 'var(--accent3)' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--accent3)')}
          >
            View All Work
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 fill-current transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            >
              <path d="M12 4l-1.4 1.4L16.2 11H4v2h12.2l-5.6 5.6L12 20l8-8-8-8z" />
            </svg>
          </Link>
        </motion.div>
      </div>

      {/* Grid — first card is wider on desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {featured.map((video, i) => (
          <div key={video.id} className={i === 0 ? 'lg:col-span-2' : ''}>
            <VideoCard video={video} index={i} featured={i === 0} />
          </div>
        ))}
      </div>
    </section>
  )
}
