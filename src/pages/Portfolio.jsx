import { useState, useMemo } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import PageTransition from '@/components/ui/PageTransition'
import VideoCard from '@/components/ui/VideoCard'
import { videos, CATEGORIES } from '@/data/videos'

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return videos
    return videos.filter((v) => v.category === activeCategory)
  }, [activeCategory])

  return (
    <>
      <Helmet>
        <title>Portfolio | RIO — Video Editor</title>
        <meta
          name="description"
          content="Browse RIO's full video editing portfolio — music videos, commercials, social media content, and documentary films."
        />
        <link rel="canonical" href="https://alexreyes.co/portfolio" />
      </Helmet>

      <PageTransition>
        <div className="pt-28 pb-24 px-6 md:px-10 min-h-screen">
          {/* Page header */}
          <div className="mb-12">
            <div className="section-tag">All Work</div>
            <h1
              className="font-sora font-bold text-white"
              style={{
                fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                letterSpacing: '-0.04em',
                lineHeight: 1.05,
              }}
            >
              Portfolio
            </h1>
          </div>

          {/* Category filters */}
          <div
            className="flex flex-wrap gap-2.5 mb-10"
            role="group"
            aria-label="Filter videos by category"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="text-xs font-medium px-5 py-2 rounded-full transition-all duration-250 cursor-pointer border font-dm"
                style={{
                  background: activeCategory === cat ? 'var(--accent)' : 'transparent',
                  borderColor: activeCategory === cat ? 'var(--accent)' : 'var(--border)',
                  color: activeCategory === cat ? '#fff' : 'var(--text2)',
                  boxShadow:
                    activeCategory === cat ? '0 0 20px rgba(124,58,237,0.35)' : 'none',
                }}
                aria-pressed={activeCategory === cat}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Results count */}
          <p className="text-xs mb-8" style={{ color: 'var(--text3)' }}>
            Showing {filtered.length} project{filtered.length !== 1 ? 's' : ''}
            {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
          </p>

          {/* Video grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((video, i) => (
                <motion.div
                  key={video.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                >
                  <VideoCard video={video} index={i} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <div className="text-center py-20" style={{ color: 'var(--text3)' }}>
              <p className="text-lg font-sora mb-2">No projects found</p>
              <p className="text-sm">Try selecting a different category.</p>
            </div>
          )}
        </div>
      </PageTransition>
    </>
  )
}
