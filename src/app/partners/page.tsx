import { Metadata } from 'next'
import Image from 'next/image'
import { HeroCompact } from '@/components/sections/Hero'
import { CTASection } from '@/components/sections/CTASection'
import { Section, SectionHeader } from '@/components/ui/Section'
import { partners, caseStudies } from '@/lib/constants'
import { ArrowRight, Quote } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'Partners & Case Studies',
  description: 'See who trusts Bullseye Marketing for their most critical graphics and print management projects. Case studies from major sports venues, retail chains, and more.',
}

export default function PartnersPage() {
  return (
    <>
      <HeroCompact
        title="Our Partners"
        subtitle="Industry Leaders Trust Bullseye"
        description="From major sports franchises to national retail chains, see who trusts us with their most visible graphics projects."
        backgroundImage="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1920&q=80"
      />

      {/* Partner Logos */}
      <Section>
        <SectionHeader
          subtitle="Trusted By"
          title="Companies That Demand Excellence"
          description="We&apos;re proud to work with leading brands across sports, retail, hospitality, and more."
          align="center"
        />
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="flex flex-col items-center justify-center p-6 h-28 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300 group"
            >
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center mb-2"
                style={{ backgroundColor: `${partner.color}20` }}
              >
                <span 
                  className="font-bold text-lg"
                  style={{ color: partner.color }}
                >
                  {partner.name.charAt(0)}
                </span>
              </div>
              <span className="text-white/60 font-medium text-xs text-center group-hover:text-white/80 transition-colors">
                {partner.name}
              </span>
            </div>
          ))}
        </div>
      </Section>

      {/* Case Studies */}
      <Section background="dark">
        <SectionHeader
          subtitle="Case Studies"
          title="Success Stories"
          description="Real projects. Real results. See how we&apos;ve helped industry leaders achieve their graphics goals."
          align="center"
        />
        <div className="space-y-16">
          {caseStudies.map((study, index) => (
            <div
              key={study.id}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                <div className="relative aspect-video rounded-2xl overflow-hidden">
                  <Image
                    src={study.image}
                    alt={study.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-jet/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="px-3 py-1 bg-bullseye-red rounded-full text-xs font-bold text-white">
                      {study.category}
                    </span>
                  </div>
                </div>
              </div>
              <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                <span className="text-bullseye-red font-semibold text-sm uppercase tracking-wider">
                  {study.client}
                </span>
                <h3 className="heading-sm text-white mt-2 mb-6">{study.title}</h3>

                <div className="space-y-6 mb-8">
                  <div>
                    <h4 className="font-semibold text-white mb-2">Challenge</h4>
                    <p className="text-white/60">{study.challenge}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-2">Solution</h4>
                    <p className="text-white/60">{study.solution}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-2">Result</h4>
                    <p className="text-white/60">{study.result}</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-8">
                  {study.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="p-4 rounded-xl bg-white/5 border border-white/10 text-center"
                    >
                      <div className="font-montserrat font-bold text-xl text-bullseye-red">
                        {stat.value}
                      </div>
                      <div className="text-xs text-white/60">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Testimonials */}
      <Section>
        <SectionHeader
          subtitle="Testimonials"
          title="What Our Partners Say"
          align="center"
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              quote: "Bullseye delivered our entire venue graphics package on an incredibly tight timeline. Their team worked around our schedule and delivered flawless results.",
              author: "VP Operations",
              company: "Major Sports Franchise",
            },
            {
              quote: "We&apos;ve worked with Bullseye across hundreds of locations. Their consistency and reliability is unmatched in the industry.",
              author: "Director of Facilities",
              company: "National Retail Chain",
            },
            {
              quote: "When we needed our headquarters transformed quickly, Bullseye made it happen. The wall murals and dimensional signage exceeded our expectations.",
              author: "Facilities Manager",
              company: "Fortune 500 Company",
            },
          ].map((testimonial, i) => (
            <div
              key={i}
              className="p-8 rounded-2xl bg-white/5 border border-white/10"
            >
              <Quote className="w-10 h-10 text-bullseye-red/30 mb-4" />
              <p className="text-white/80 italic mb-6">{testimonial.quote}</p>
              <div>
                <p className="font-semibold text-white">{testimonial.author}</p>
                <p className="text-sm text-white/60">{testimonial.company}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section background="dark">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="heading-lg text-white mb-6">
            Join the Roster of Industry Leaders
          </h2>
          <p className="text-lg text-white/60 mb-8">
            Ready to see what Bullseye can do for your brand? Let&apos;s start 
            a conversation about your graphics and print management needs.
          </p>
          <Button href="/contact" size="xl" rightIcon={<ArrowRight className="w-5 h-5" />}>
            Become a Partner
          </Button>
        </div>
      </Section>
    </>
  )
}
