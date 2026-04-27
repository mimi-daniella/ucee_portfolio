import { useState } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import PageTransition from '@/components/ui/PageTransition'
import VideoCard from '@/components/ui/VideoCard'
import { getVideoBySlug, getRelatedVideos } from '@/data/videos'

function BackArrow() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
      <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
    </svg>
  )
}

export default function VideoDetail() {
  const { slug } = useParams()
  const video = getVideoBySlug(slug)
  const [videoLoaded, setVideoLoaded] = useState(false)

  if (!video) return <Navigate to="/portfolio" replace />

  const related = getRelatedVideos(slug, video.category, 3)

  return (
    <>
      <Helmet>
        <title>{video.title} | RIO — Video Editor</title>
        <meta name="description" content={video.shortDesc} />
        <meta property="og:title" content={`${video.title} | RIO`} />
        <meta property="og:description" content={video.shortDesc} />
        <meta property="og:image" content={video.thumbnail} />
        <link rel="canonical" href={`https://alexreyes.co/portfolio/${video.slug}`} />
      </Helmet>

      <PageTransition>
        <div className="pt-28 pb-24 px-6 md:px-10 min-h-screen">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-xs" style={{ color: 'var(--text3)' }}>
              <li>
                <Link
                  to="/"
                  className="hover:text-white transition-colors duration-200"
                  style={{ color: 'var(--text3)' }}
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  to="/portfolio"
                  className="hover:text-white transition-colors duration-200"
                  style={{ color: 'var(--text3)' }}
                >
                  Portfolio
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li style={{ color: 'var(--text2)' }} aria-current="page">
                {video.title}
              </li>
            </ol>
          </nav>

          <div className="max-w-5xl mx-auto">
            {/* Back link */}
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 mb-8 text-sm font-medium transition-colors duration-200 hover:text-white"
              style={{ color: 'var(--text2)' }}
            >
              <BackArrow />
              Back to Portfolio
            </Link>

            {/* Video player */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="rounded-2xl overflow-hidden mb-10 relative"
              style={{ background: '#000' }}
            >
              {!videoLoaded && (
                <div
                  className="skeleton absolute inset-0 z-10"
                  style={{ aspectRatio: '16/9' }}
                  aria-hidden="true"
                />
              )}
              <div className="video-iframe-wrapper">
                <iframe
                  src={`${video.embedUrl}?rel=0&modestbranding=1&color=white`}
                  title={`${video.title} — video player`}
                  allowFullScreen
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  onLoad={() => setVideoLoaded(true)}
                />
              </div>
            </motion.div>

            {/* Content grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              {/* Main content */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="lg:col-span-2"
              >
                <div
                  className="text-xs font-semibold tracking-widest uppercase mb-3"
                  style={{ color: 'var(--accent3)' }}
                >
                  {video.category}
                </div>
                <h1
                  className="font-sora font-bold text-white mb-5 leading-tight"
                  style={{
                    fontSize: 'clamp(1.6rem, 4vw, 2.4rem)',
                    letterSpacing: '-0.03em',
                  }}
                >
                  {video.title}
                </h1>
                <p
                  className="text-base leading-relaxed mb-6 font-light"
                  style={{ color: 'var(--text2)' }}
                >
                  {video.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {video.tags.map((tag) => (
                    <span key={tag} className="tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Sidebar */}
              <motion.aside
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="flex flex-col gap-6"
                aria-label="Project details"
              >
                {/* Project info */}
                <div
                  className="rounded-2xl p-6"
                  style={{
                    background: 'var(--bg3)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div
                    className="text-xs font-semibold tracking-widest uppercase mb-5"
                    style={{ color: 'var(--text3)' }}
                  >
                    Project Details
                  </div>
                  <dl className="flex flex-col gap-4">
                    {[
                      { label: 'Client', value: video.client },
                      { label: 'Category', value: video.category },
                      { label: 'Year', value: video.year },
                      { label: 'Duration', value: video.duration },
                      { label: 'Views', value: video.views },
                    ].map((item) => (
                      <div key={item.label}>
                        <dt
                          className="text-xs tracking-wider uppercase mb-0.5"
                          style={{ color: 'var(--text3)' }}
                        >
                          {item.label}
                        </dt>
                        <dd className="text-sm font-medium" style={{ color: 'var(--text)' }}>
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* Tools */}
                <div
                  className="rounded-2xl p-6"
                  style={{
                    background: 'var(--bg3)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div
                    className="text-xs font-semibold tracking-widest uppercase mb-4"
                    style={{ color: 'var(--text3)' }}
                  >
                    Tools Used
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {video.tools.map((tool) => (
                      <span key={tool} className="tool-chip">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <Link to="/contact" className="btn-primary justify-center">
                  Start a Similar Project
                </Link>
              </motion.aside>
            </div>

            {/* Related videos */}
            {related.length > 0 && (
              <section className="mt-20" aria-labelledby="related-heading">
                <div
                  className="h-px mb-12"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent, var(--border2), transparent)',
                  }}
                  aria-hidden="true"
                />
                <div className="section-tag">More Like This</div>
                <h2
                  id="related-heading"
                  className="font-sora font-bold text-white mb-8"
                  style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', letterSpacing: '-0.03em' }}
                >
                  Related Projects
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {related.map((v, i) => (
                    <VideoCard key={v.id} video={v} index={i} />
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </PageTransition>
    </>
  )
}
