import { Hero, TrustStrip, LegacySection, PortfolioGrid, ServicesPreview, CTASection } from '@/components/sections'

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <LegacySection />
      <PortfolioGrid limit={6} />
      <ServicesPreview />
      <CTASection />
    </>
  )
}

