import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white ml-0.5" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  )
}

function ImageSkeleton() {
  return <div className="skeleton absolute inset-0" aria-hidden="true" />
}

export default function VideoCard({ video, index = 0, featured = false }) {
  const [imgLoaded, setImgLoaded] = useState(false)
  const [imgError, setImgError] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.4, 0, 0.2, 1] }}
    >
      <Link
        to={`/portfolio/${video.slug}`}
        className="video-card block group"
        aria-label={`Watch ${video.title} — ${video.category}`}
      >
        {/* Thumbnail */}
        <div className="relative overflow-hidden" style={{ aspectRatio: '16/9' }}>
          {!imgLoaded && !imgError && <ImageSkeleton />}
          {!imgError ? (
            <img
              src={video.thumbnail}
              alt={video.title}
              loading="lazy"
              className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                imgLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ transitionProperty: 'transform, opacity' }}
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgError(true)}
            />
          ) : (
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{ background: 'var(--bg4)' }}
            >
              <span className="text-[var(--text3)] text-xs">Image unavailable</span>
            </div>
          )}

          {/* Play overlay */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ background: 'rgba(8,8,15,0.35)' }}>
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
              style={{
                background: 'rgba(255,255,255,0.15)',
                backdropFilter: 'blur(10px)',
                border: '2px solid rgba(255,255,255,0.3)',
              }}
            >
              <PlayIcon />
            </div>
          </div>

          {/* Duration badge */}
          <div
            className="absolute bottom-2.5 right-2.5 text-white text-xs font-semibold px-2 py-1 rounded"
            style={{
              background: 'rgba(0,0,0,0.75)',
              backdropFilter: 'blur(6px)',
              letterSpacing: '0.04em',
            }}
          >
            {video.duration}
          </div>
        </div>

        {/* Meta */}
        <div className="p-5">
          <div
            className="text-[11px] font-semibold tracking-widest uppercase mb-2"
            style={{ color: 'var(--accent3)' }}
          >
            {video.category}
          </div>
          <h3
            className="font-sora font-semibold text-base leading-snug mb-1.5"
            style={{ color: 'var(--text)', letterSpacing: '-0.02em' }}
          >
            {video.title}
          </h3>
          <p className="text-xs leading-relaxed line-clamp-2" style={{ color: 'var(--text3)' }}>
            {video.shortDesc}
          </p>
        </div>
      </Link>
    </motion.div>
  )
}
