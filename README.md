# RIO — Cinematic Video Portfolio

A dark, cinematic video portfolio website for a professional video editor. Built with **React + Vite + Tailwind CSS + Framer Motion**.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + Vite 5 |
| Styling | Tailwind CSS 3 |
| Animations | Framer Motion 11 |
| Routing | React Router v6 |
| SEO | react-helmet-async |
| Deployment | Vercel / Netlify |

---

## Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx          # Sticky nav with mobile menu + scroll effect
│   │   └── Footer.jsx          # Footer with social links
│   ├── sections/
│   │   ├── HeroSection.jsx     # Full-screen hero with video/image bg + orbs
│   │   ├── FeaturedSection.jsx # Asymmetric featured video grid
│   │   ├── StatsSection.jsx    # Animated stats strip
│   │   └── CtaSection.jsx      # Call-to-action band
│   └── ui/
│       ├── VideoCard.jsx       # Lazy-loaded video card with hover overlay
│       ├── PageTransition.jsx  # Framer Motion page wrapper
│       └── ScrollToTop.jsx     # Auto scroll on route change
├── data/
│   └── videos.js               # All video project data — edit this!
├── hooks/
│   ├── useScrollReveal.js      # Intersection observer hook
│   └── useNavScroll.js         # Scroll position tracking for nav
├── pages/
│   ├── Home.jsx
│   ├── Portfolio.jsx           # Filterable video grid
│   ├── VideoDetail.jsx         # Individual video page with embed + related
│   ├── About.jsx               # Bio, animated skill bars, experience timeline
│   ├── Contact.jsx             # Sanitized form with rate limiting + validation
│   └── NotFound.jsx            # 404 page
├── utils/
│   └── sanitize.js             # Input sanitization, email validation, rate limiter
└── index.css                   # Tailwind + global CSS variables
```

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

---

## Customisation Guide

### 1. Add Your Videos

Edit `src/data/videos.js`. Each video object:

```js
{
  id: 1,
  slug: 'your-video-slug',          // URL: /portfolio/your-video-slug
  title: 'My Project Title',
  category: 'Music Videos',          // Must match a CATEGORIES entry
  client: 'Client Name',
  year: '2025',
  duration: '3:42',
  description: 'Full description...',
  shortDesc: 'Short summary for card',
  thumbnail: 'https://...',          // Use your own CDN / Cloudinary URL
  embedUrl: 'https://www.youtube.com/embed/VIDEO_ID', // YouTube or Vimeo embed
  tags: ['4K', 'Cinematic'],
  tools: ['Premiere Pro', 'DaVinci Resolve'],
  featured: true,                    // Shows on Home page (pick 3)
  views: '2.4M',
}
```

**Video embeds** — use these formats:
- YouTube: `https://www.youtube.com/embed/VIDEO_ID`
- Vimeo: `https://player.vimeo.com/video/VIDEO_ID`

### 2. Add a Hero Background Video

In `src/components/sections/HeroSection.jsx`, replace the bg image `<div>` with:

```jsx
<video
  autoPlay muted loop playsInline
  poster="your-poster-image.jpg"
  className="absolute inset-0 w-full h-full object-cover opacity-55"
>
  <source src="/videos/hero-reel.mp4" type="video/mp4" />
</video>
```

Place `hero-reel.mp4` in the `public/videos/` folder. Keep it under 5MB — compress with HandBrake or ffmpeg:

```bash
ffmpeg -i input.mp4 -vcodec libx264 -crf 28 -vf "scale=1920:-2" -an output.mp4
```

### 3. Wire Up the Contact Form

**Option A — Formspree (easiest):**

1. Create a free account at [formspree.io](https://formspree.io)
2. Get your form ID
3. In `src/pages/Contact.jsx`, replace the `await new Promise(...)` line with:

```js
const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(payload),
})
if (!res.ok) throw new Error('Failed')
```

**Option B — Netlify Forms:**

Add `data-netlify="true" name="contact"` to the `<form>` tag and remove the fetch call. Netlify detects and handles it automatically on deploy.

### 4. Add Google reCAPTCHA v3

```bash
npm install react-google-recaptcha-v3
```

Wrap your app in `GoogleReCaptchaProvider` in `main.jsx`, then use the `useGoogleReCaptcha` hook in the Contact page to get a token and send it with your form payload.

### 5. Update SEO / Personal Details

- `index.html` — update all `<meta>` tags with your real info
- `public/sitemap.xml` — update URLs and video slugs
- `public/robots.txt` — update sitemap URL
- `src/components/layout/Navbar.jsx` — update the logo name
- `src/components/layout/Footer.jsx` — update social links + email
- `src/pages/About.jsx` — update bio, skills, experience
- `src/data/videos.js` — add all your real projects

### 6. Replace the About Photo

In `src/pages/About.jsx`, replace the `img src` with your own photo URL or place an image in `public/` and reference it as `/your-photo.jpg`.

---

## Deployment

### Vercel (recommended)

```bash
npm install -g vercel
vercel
```

Or connect your GitHub repo at [vercel.com](https://vercel.com) — auto-deploys on every push.

### Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

Or drag the `dist/` folder to [app.netlify.com/drop](https://app.netlify.com/drop).

### Environment Variables

If you add an API or reCAPTCHA key, create a `.env` file:

```bash
VITE_RECAPTCHA_SITE_KEY=your_key_here
VITE_FORM_ENDPOINT=https://formspree.io/f/xxx
```

Access in code: `import.meta.env.VITE_RECAPTCHA_SITE_KEY`

---

## Performance Notes

- All video thumbnails use `loading="lazy"` — no image loads until in viewport
- Videos are embedded via YouTube/Vimeo iframes — no raw files hosted
- Code-split between vendor, motion, and app chunks via Vite `manualChunks`
- Framer Motion uses `useInView` with `once: true` so animations only fire once
- Form submissions are rate-limited (1 per 60s) client-side, plus honeypot field

---

## License

MIT — free to use and adapt for your own portfolio.
