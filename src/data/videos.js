export const CATEGORIES = [
  'All',
  'Music Videos',
  'Commercials',
  'Social Media',
  'Documentaries',
]

export const videos = [
  {
    id: 1,
    slug: 'neon-dreams',
    title: 'Neon Dreams',
    category: 'Music Videos',
    client: 'KΛIROS (Independent Artist)',
    year: '2024',
    duration: '3:42',
    description:
      'A visual journey through a cyberpunk cityscape, synced to pulsing electronic beats. Every frame was meticulously color-graded to amplify the neon-lit atmosphere, with custom particle effects and liquid transitions built in After Effects.',
    shortDesc: 'Cyberpunk visual journey synced to electronic beats with custom motion graphics.',
    thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
    // Replace with your actual YouTube/Vimeo embed URL
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    tags: ['4K', 'Cyberpunk', 'Electronic', 'VFX'],
    tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Cinema 4D'],
    featured: true,
    views: '2.4M',
  },
  {
    id: 2,
    slug: 'urban-pulse-nike',
    title: 'Urban Pulse — Nike Campaign',
    category: 'Commercials',
    client: 'Nike',
    year: '2024',
    duration: '1:02',
    description:
      'A high-energy 60-second commercial capturing the raw energy of street culture and athletic performance. Delivered across broadcast and digital platforms globally, the spot featured over 40 athletes filmed across 6 cities in 5 days.',
    shortDesc: '60-second global commercial capturing street culture and athletic performance.',
    thumbnail: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    tags: ['Commercial', '60s Cut', 'Broadcast', 'Global'],
    tools: ['Premiere Pro', 'After Effects', 'Cinema 4D', 'DaVinci Resolve'],
    featured: true,
    views: '8.1M',
  },
  {
    id: 3,
    slug: 'visage-makeup-brand',
    title: 'Visage — Luxury Beauty',
    category: 'Social Media',
    client: 'Visage Cosmetics',
    year: '2024',
    duration: '0:30',
    description:
      'A vertical-first social content series for a luxury beauty brand. 15 individual reels crafted for Instagram and TikTok, each optimized for maximum watch-time and shareability. The campaign generated over 8 million organic views and a 34% lift in brand awareness.',
    shortDesc: 'Vertical social content series generating 8M+ organic views on Instagram & TikTok.',
    thumbnail: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    tags: ['Vertical', 'Instagram', 'TikTok', 'Series'],
    tools: ['Premiere Pro', 'After Effects', 'Photoshop'],
    featured: true,
    views: '8M+',
  },
  {
    id: 4,
    slug: 'the-last-frame',
    title: 'The Last Frame',
    category: 'Documentaries',
    client: 'Pacific Arts Foundation',
    year: '2024',
    duration: '18:45',
    description:
      'A short documentary following three independent photographers on assignment across Southeast Asia. Festival selected at over 8 film festivals in 2024, with a special mention at the Pacific Film Awards for cinematography and editing.',
    shortDesc: 'Festival-selected short documentary about photographers in Southeast Asia.',
    thumbnail: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&q=80',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    tags: ['Documentary', 'Festival', '2024', 'Award'],
    tools: ['Premiere Pro', 'DaVinci Resolve', 'Adobe Audition'],
    featured: false,
    views: '340K',
  },
  {
    id: 5,
    slug: 'frequencies',
    title: 'Frequencies',
    category: 'Music Videos',
    client: 'Mira Sol',
    year: '2023',
    duration: '4:18',
    description:
      'Abstract visual narrative for an indie electronic artist exploring themes of connection and isolation. VFX-heavy production with custom particle systems, 3D camera tracking, and a dreamlike color palette inspired by bioluminescent organisms.',
    shortDesc: 'Abstract VFX-heavy visual narrative with particle systems and 3D camera tracking.',
    thumbnail: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&q=80',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    tags: ['VFX', 'Abstract', 'Electronic', 'Particles'],
    tools: ['After Effects', 'Cinema 4D', 'DaVinci Resolve', 'Premiere Pro'],
    featured: false,
    views: '1.2M',
  },
  {
    id: 6,
    slug: 'bloom-spring-collection',
    title: 'Bloom — Spring Collection',
    category: 'Commercials',
    client: 'Maison Éclat',
    year: '2023',
    duration: '2:30',
    description:
      'A fashion brand seasonal campaign shot across five locations in Marrakech. Elegant transitions, a warm Moroccan-inspired color palette, and emotionally-driven storytelling elevated this from a product spot to a short film.',
    shortDesc: 'Luxury fashion campaign shot in Marrakech with warm color grading.',
    thumbnail: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    tags: ['Fashion', 'Color Grade', 'Luxury', 'International'],
    tools: ['Premiere Pro', 'DaVinci Resolve', 'Photoshop'],
    featured: false,
    views: '780K',
  },
  {
    id: 7,
    slug: 'rooftop-sessions',
    title: 'Rooftop Sessions',
    category: 'Social Media',
    client: 'StreamWave Music',
    year: '2023',
    duration: '5:10',
    description:
      'A recurring content series for a music streaming platform capturing intimate live performances on LA rooftops. Each episode features a different artist and was edited to preserve the raw, unfiltered energy of live music.',
    shortDesc: 'Intimate live music content series on LA rooftops for streaming platform.',
    thumbnail: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=800&q=80',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    tags: ['Live Music', 'Series', 'Social', 'Los Angeles'],
    tools: ['Final Cut Pro', 'After Effects', 'Adobe Audition'],
    featured: false,
    views: '3.6M',
  },
  {
    id: 8,
    slug: 'momentum-fitness-app',
    title: 'Momentum — Fitness App Launch',
    category: 'Commercials',
    client: 'Momentum Health',
    year: '2023',
    duration: '1:30',
    description:
      'High-energy launch campaign for a fitness tech startup entering a competitive market. Dynamic cuts, motivational pacing, and seamlessly integrated UI screen recordings created a visually cohesive narrative.',
    shortDesc: 'High-energy launch commercial for a fitness tech startup with UI integration.',
    thumbnail: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    tags: ['App', 'Startup', 'Energy', 'Tech'],
    tools: ['Premiere Pro', 'After Effects', 'Cinema 4D'],
    featured: false,
    views: '420K',
  },
  {
    id: 9,
    slug: 'voices-human-rights',
    title: 'Voices — Climate Stories',
    category: 'Documentaries',
    client: 'Green Earth Foundation',
    year: '2023',
    duration: '22:00',
    description:
      'Award-winning short documentary on climate displacement, told through intimate personal testimonies from three families across Bangladesh, Kenya, and Peru. Winner — Best Short Documentary, Pacific Film Festival 2023.',
    shortDesc: 'Award-winning climate displacement documentary. Best Short Doc — Pacific Film Festival 2023.',
    thumbnail: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    tags: ['Documentary', 'Award Winner', 'Climate', 'International'],
    tools: ['Premiere Pro', 'DaVinci Resolve', 'Adobe Audition'],
    featured: false,
    views: '890K',
  },
]

export function getVideoBySlug(slug) {
  return videos.find((v) => v.slug === slug) || null
}

export function getFeaturedVideos() {
  return videos.filter((v) => v.featured)
}

export function getVideosByCategory(category) {
  if (category === 'All') return videos
  return videos.filter((v) => v.category === category)
}

export function getRelatedVideos(currentSlug, category, limit = 3) {
  return videos
    .filter((v) => v.slug !== currentSlug && v.category === category)
    .slice(0, limit)
}
