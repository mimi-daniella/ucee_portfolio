import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import PageTransition from '@/components/ui/PageTransition'

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>404 — Page Not Found | RIO</title>
      </Helmet>
      <PageTransition>
        <div className="min-h-screen flex items-center justify-center px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div
              className="font-sora font-extrabold gradient-text mb-4"
              style={{ fontSize: 'clamp(5rem, 20vw, 10rem)', lineHeight: 1 }}
              aria-hidden="true"
            >
              404
            </div>
            <h1 className="font-sora font-bold text-white text-2xl mb-3" style={{ letterSpacing: '-0.03em' }}>
              This frame is missing
            </h1>
            <p className="text-base mb-8 max-w-sm mx-auto font-light" style={{ color: 'var(--text2)' }}>
              The page you're looking for doesn't exist. Maybe the editor cut it.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link to="/" className="btn-primary">
                Back to Home
              </Link>
              <Link to="/portfolio" className="btn-secondary">
                View Portfolio
              </Link>
            </div>
          </motion.div>
        </div>
      </PageTransition>
    </>
  )
}
