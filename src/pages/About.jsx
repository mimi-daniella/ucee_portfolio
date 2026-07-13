import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import PageTransition from "@/components/ui/PageTransition";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const skills = [
  "Cinematography",
  "Lighting Design",
  "Camera Operation",
  "Storyboarding",
  "Directing",
  "Color Grading",
  "Editing",
];

const tools = [
  "Premiere Pro",
  "After Effects",
  "DaVinci Resolve",
  "Final Cut Pro",
  "Cinema 4D",
  "Adobe Audition",
  "Photoshop",
  "Illustrator",
];

export default function About() {
  const { ref: headerRef, isInView: headerInView } = useScrollReveal();

  return (
    <>
      <Helmet>
        <title>About | Cinematographer Portfolio</title>
        <meta
          name="description"
          content="Learn about my journey as a cinematographer, videographer, and visual storyteller."
        />
        <link rel="canonical" href="https://yourdomain.com/about" />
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
                    aspectRatio: "4/5",
                    background: "var(--bg3)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <img
                    src="/images/UCEE.jpeg"
                    alt="Cinematographer portrait"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>

                {/* Stats grid */}
                <div
                  className="grid grid-cols-2 gap-3"
                  aria-label="Career statistics"
                >
                  {[
                    { value: "5+", label: "Years" },
                    { value: "100+", label: "Projects" },
                    { value: "1M+", label: "Views" },
                    { value: "100%", label: "Client Satisfaction" },
                  ].map((s) => (
                    <div
                      key={s.label}
                      className="rounded-xl p-5 text-center"
                      style={{
                        background: "var(--glass)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      <div
                        className="font-sora font-extrabold gradient-text"
                        style={{ fontSize: "1.75rem", lineHeight: 1 }}
                      >
                        {s.value}
                      </div>
                      <div
                        className="text-xs tracking-widest uppercase mt-1"
                        style={{ color: "var(--text3)" }}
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
                      fontSize: "clamp(2rem, 5vw, 3rem)",
                      letterSpacing: "-0.04em",
                    }}
                  >
                    Cinematographer · Videographer · Visual Storyteller
                  </motion.h1>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <p
                    className="text-base leading-relaxed mb-5 font-light"
                    style={{ color: "var(--text2)" }}
                  >
                    Hi, I'm Udaba Uche Emmanuel (UC_ACE) - a cinematographer and
                    visual storyteller based in Lagos, Nigeria. I specialize in
                    creating compelling visuals that capture emotion, elevate
                    brands, and preserve unforgettable moments.
                  </p>
                  <p
                    className="text-base leading-relaxed mb-10 font-light"
                    style={{ color: "var(--text2)" }}
                  >
                    My work spans music videos, commercials, social media
                    campaigns, and documentary shorts. I believe every frame
                    should serve a purpose, and every shot should tell a story.
                  </p>

                  {/* Skills */}
                  <div className="mb-12">
                    <h2
                      className="font-sora font-semibold text-white mb-6"
                      style={{ fontSize: "1.05rem" }}
                    >
                      Core Skills
                    </h2>
                    <ul
                      className="space-y-2 text-base"
                      style={{ color: "var(--text2)" }}
                    >
                      {skills.map((skill) => (
                        <li key={skill}>• {skill}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Tools */}
                  <div className="mb-12">
                    <h2
                      className="font-sora font-semibold text-white mb-5"
                      style={{ fontSize: "1.05rem" }}
                    >
                      Software & Tools
                    </h2>
                    <div className="flex flex-wrap gap-2.5">
                      {tools.map((tool) => (
                        <span key={tool} className="tool-chip">
                          {tool}
                        </span>
                      ))}
                    </div>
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
  );
}
