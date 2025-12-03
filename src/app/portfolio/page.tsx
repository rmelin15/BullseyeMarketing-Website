import { Metadata } from 'next'
import { HeroCompact } from '@/components/sections/Hero'
import { PortfolioGrid } from '@/components/sections/PortfolioGrid'
import { CTASection } from '@/components/sections/CTASection'

export const metadata: Metadata = {
  title: 'Portfolio | Our Work',
  description: 'Explore our diverse portfolio of graphics and print management projects across industries - from stadiums to corporate offices, retail spaces to municipal facilities.',
}

export default function PortfolioPage() {
  return (
    <>
      <HeroCompact
        title="Our Portfolio"
        subtitle="See Our Work"
        description="Over 10,000 projects completed across every industry imaginable. Explore our work and see the Bullseye difference."
        backgroundImage="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1920&q=80"
      />
      <PortfolioGrid showHeader={false} showViewAll={false} />
      <CTASection
        title="Have a Project in Mind?"
        description="Let's discuss how we can transform your space with precision graphics."
      />
    </>
  )
}

