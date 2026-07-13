import { Link } from 'react-router-dom'

const footerLinks = [
  { label: 'Home', path: '/' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
]

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/uc__ace?igsh=MW5vZnUxYms4ZXp4MQ%3D%3D&utm_source=qr",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4 fill-current"
        aria-hidden="true"
      >
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@uc_ace?si=BTeSL_FB1uKuki1L",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4 fill-current"
        aria-hidden="true"
      >
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@uc_ace?_r=1&_t=ZS-980egRIBu9I",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4 fill-current"
        aria-hidden="true"
      >
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.27 8.27 0 004.84 1.55V6.79a4.85 4.85 0 01-1.07-.1z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      className="border-t mt-auto"
      style={{ background: "var(--bg2)", borderColor: "var(--border)" }}
      aria-label="Site footer"
    >
      <div className="px-6 md:px-10 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <Link
              to="/"
              className="font-sora font-extrabold text-2xl tracking-tight gradient-text-white inline-block mb-3"
            >
              UC_ACE
            </Link>
            <p
              className="text-sm leading-relaxed max-w-xs"
              style={{ color: "var(--text3)" }}
            >
              Video editor crafting cinematic stories for brands, artists, and
              creators. Focused on clean storytelling and high-impact visuals.
            </p>
          </div>

          {/* Nav links */}
          <nav aria-label="Footer navigation">
            <div
              className="text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ color: "var(--text3)" }}
            >
              Navigation
            </div>
            <ul className="flex flex-col gap-2.5 list-none" role="list">
              {footerLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm transition-colors duration-200 hover:text-white"
                    style={{ color: "var(--text2)" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social + contact */}
          <div>
            <div
              className="text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ color: "var(--text3)" }}
            >
              Follow My Work
            </div>
            <div className="flex flex-wrap gap-2.5 mb-6">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex items-center gap-2 text-xs font-medium px-3.5 py-2 rounded-lg transition-all duration-200"
                  style={{
                    background: "var(--glass)",
                    border: "1px solid var(--border)",
                    color: "var(--text2)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "var(--border2)";
                    e.currentTarget.style.color = "#fff";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "var(--border)";
                    e.currentTarget.style.color = "var(--text2)";
                  }}
                >
                  {s.icon}
                  {s.label}
                </a>
              ))}
            </div>
            <a
              href="mailto:uc.acee@gmail.com"
              className="text-sm transition-colors duration-200 hover:text-white"
              style={{ color: "var(--text2)" }}
            >
              uc.acee@gmail.com
            </a>
          </div>
        </div>
      </div>
      <div
        className=" md:px-10 text-center text-xs mt-[-50px]"
        style={{ color: "var(--text3)" }}
      >
        &copy; {year} UDABA UCHE EMMANUEL. All rights reserved.
      </div>
    </footer>
  );
} 