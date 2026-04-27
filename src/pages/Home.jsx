import { Helmet } from 'react-helmet-async'
import PageTransition from '@/components/ui/PageTransition'
import HeroSection from '@/components/sections/HeroSection'
import FeaturedSection from '@/components/sections/FeaturedSection'
import StatsSection from '@/components/sections/StatsSection'
import CtaSection from '@/components/sections/CtaSection'

export default function Home() {
  return (
    <>
      <Helmet>
        <title>RIO | Video Editor & Motion Designer</title>
        <meta
          name="description"
          content="Award-winning video editor crafting cinematic stories for brands, artists, and agencies worldwide. Based in Los Angeles."
        />
        <link rel="canonical" href="https://alexreyes.co/" />
      </Helmet>

      <PageTransition>
        <HeroSection />
        <FeaturedSection />
        <StatsSection />
        <CtaSection />
      </PageTransition>
    </>
  )
}
