import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import PageTransition from '@/components/ui/PageTransition'
import { useScrollReveal } from '@/hooks/useScrollReveal'

const skills = [
  { name: 'Video Editing', pct: 98 },
  { name: 'Color Grading', pct: 92 },
  { name: 'Motion Graphics', pct: 87 },
  { name: 'Sound Design', pct: 80 },
  { name: 'VFX Compositing', pct: 75 },
  { name: 'Cinematography', pct: 70 },
]

const tools = [
  'Premiere Pro',
  'After Effects',
  'DaVinci Resolve',
  'Final Cut Pro',
  'Cinema 4D',
  'Adobe Audition',
  'Photoshop',
  'Illustrator',
]

const experience = [
  {
    year: '2022 — Present',
    role: 'Senior Video Editor',
    company: 'Freelance · Los Angeles, CA',
    desc: 'Working with global brands, independent artists, and creative agencies on high-impact video projects across all formats.',
  },
  {
    year: '2020 — 2022',
    role: 'Lead Editor',
    company: 'Visionary Media Studios',
    desc: 'Led post-production on commercial and branded content campaigns for clients including tech startups and consumer goods brands.',
  },
  {
    year: '2018 — 2020',
    role: 'Junior Video Editor',
    company: 'BrightFrame Productions',
    desc: 'Assisted on documentary and corporate video production, developing core editing and color grading skills.',
  },
]

function SkillBar({ skill, index }) {
  const { ref, isInView } = useScrollReveal()

  return (
    <div ref={ref} className="mb-5">
      <div className="flex justify-between text-sm mb-2" style={{ color: 'var(--text2)' }}>
        <span>{skill.name}</span>
        <span style={{ color: 'var(--text3)' }}>{skill.pct}%</span>
      </div>
      <div
        className="h-1 rounded-full overflow-hidden"
        style={{ background: 'var(--bg4)' }}
        role="progressbar"
        aria-valuenow={skill.pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${skill.name}: ${skill.pct}%`}
      >
        <motion.div
          className="h-full rounded-full"
          style={{
            background: 'linear-gradient(90deg, var(--accent), var(--accent2))',
          }}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.pct}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: index * 0.08, ease: [0.4, 0, 0.2, 1] }}
        />
      </div>
    </div>
  )
}

export default function About() {
  const { ref: headerRef, isInView: headerInView } = useScrollReveal()

  return (
    <>
      <Helmet>
        <title>About | RIO — Video Editor</title>
        <meta
          name="description"
          content="Learn about RIO — a video editor creating clean, high-impact edits for brands and creators based in Nairobi."
        />
        <link rel="canonical" href="https://alexreyes.co/about" />
      </Helmet>

      <PageTransition>
        <div className="pt-28 pb-24 px-6 md:px-10 min-h-screen">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">
              {/* ── LEFT: Portrait & stats ── */}
              <motion.aside
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                className="lg:col-span-2 lg:sticky lg:top-28"
              >
                {/* Portrait */}
                <div
                  className="relative rounded-2xl overflow-hidden mb-6"
                  style={{
                    aspectRatio: '4/5',
                    background: 'var(--bg3)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=600&q=80"
                    alt="RIO — Video Editor, Nairobi"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  {/* Gradient overlay */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(135deg, rgba(124,58,237,0.2), rgba(59,130,246,0.1))',
                    }}
                    aria-hidden="true"
                  />
                </div>

                {/* Stats grid */}
                <div className="grid grid-cols-2 gap-3" aria-label="Career statistics">
                  {[
                    { value: '3+', label: 'Years' },
                    { value: '50+', label: 'Projects' },
                    { value: '40k+', label: 'Views' },
                    { value: '100%', label: 'Client Satisfaction' },
                  ].map((s) => (
                    <div
                      key={s.label}
                      className="rounded-xl p-5 text-center"
                      style={{
                        background: 'var(--glass)',
                        border: '1px solid var(--border)',
                      }}
                    >
                      <div
                        className="font-sora font-extrabold gradient-text"
                        style={{ fontSize: '1.75rem', lineHeight: 1 }}
                        aria-label={`${s.value} ${s.label}`}
                      >
                        {s.value}
                      </div>
                      <div
                        className="text-xs tracking-widest uppercase mt-1"
                        style={{ color: 'var(--text3)' }}
                      >
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.aside>

              {/* ── RIGHT: Bio, skills, experience ── */}
              <div className="lg:col-span-3">
                <div ref={headerRef}>
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={headerInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="section-tag"
                  >
                    About Me
                  </motion.div>
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={headerInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.55, delay: 0.1 }}
                    className="font-sora font-extrabold text-white mb-6 leading-tight"
                    style={{
                      fontSize: 'clamp(2rem, 5vw, 3rem)',
                      letterSpacing: '-0.04em',
                    }}
                  >
                    I turn raw footage into{' '}
                    <span className="gradient-text">cinematic magic</span>
                  </motion.h1>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <p
                    className="text-base leading-relaxed mb-5 font-light"
                    style={{ color: 'var(--text2)' }}
                  >
                    Hi, I'm RIO, a video editor and motion designer based in Kenya. With over 2 years of experience working with global brands, music artists, and creative agencies, I specialize in creating visually stunning content that tells powerful stories.
                  </p>
                  <p
                    className="text-base leading-relaxed mb-10 font-light"
                    style={{ color: 'var(--text2)' }}
                  >
                    My work spans music videos, brand commercials, social media campaigns, and documentary shorts. I believe every frame should serve a purpose, and every cut should be felt — not just seen.
                  </p>

                  {/* Skills */}
                  <div className="mb-12">
                    <h2
                      className="font-sora font-semibold text-white mb-6"
                      style={{ fontSize: '1.05rem', letterSpacing: '-0.01em' }}
                    >
                      Core Skills
                    </h2>
                    {skills.map((skill, i) => (
                      <SkillBar key={skill.name} skill={skill} index={i} />
                    ))}
                  </div>

                  {/* Tools */}
                  <div className="mb-12">
                    <h2
                      className="font-sora font-semibold text-white mb-5"
                      style={{ fontSize: '1.05rem', letterSpacing: '-0.01em' }}
                    >
                      Software &amp; Tools
                    </h2>
                    <div className="flex flex-wrap gap-2.5">
                      {tools.map((tool) => (
                        <span key={tool} className="tool-chip">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Experience */}
                  <div className="mb-12">
                    <h2
                      className="font-sora font-semibold text-white mb-8"
                      style={{ fontSize: '1.05rem', letterSpacing: '-0.01em' }}
                    >
                      Experience
                    </h2>
                    <ol
                      className="flex flex-col gap-8 pl-5"
                      style={{ borderLeft: '2px solid var(--border2)' }}
                      aria-label="Work experience timeline"
                    >
                      {experience.map((exp) => (
                        <li key={exp.year} className="relative">
                          {/* Dot */}
                          <div
                            className="absolute -left-[1.375rem] top-1.5 w-2.5 h-2.5 rounded-full"
                            style={{
                              background: 'var(--accent)',
                              border: '2px solid var(--bg)',
                            }}
                            aria-hidden="true"
                          />
                          <div
                            className="text-xs font-semibold tracking-widest uppercase mb-1"
                            style={{ color: 'var(--accent3)' }}
                          >
                            {exp.year}
                          </div>
                          <div
                            className="font-sora font-semibold mb-0.5"
                            style={{ color: 'var(--text)', fontSize: '0.95rem' }}
                          >
                            {exp.role}
                          </div>
                          <div
                            className="text-xs mb-2"
                            style={{ color: 'var(--text3)' }}
                          >
                            {exp.company}
                          </div>
                          <p className="text-sm leading-relaxed" style={{ color: 'var(--text2)' }}>
                            {exp.desc}
                          </p>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* CTA */}
                  <div className="flex gap-4 flex-wrap">
                    <Link to="/contact" className="btn-primary">
                      Work With Me
                    </Link>
                    <Link to="/portfolio" className="btn-secondary">
                      View Portfolio
                    </Link>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </PageTransition>
    </>
  )
}
