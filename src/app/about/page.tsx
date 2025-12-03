import { Metadata } from 'next'
import Image from 'next/image'
import { HeroCompact } from '@/components/sections/Hero'
import { CTASection } from '@/components/sections/CTASection'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Timeline } from '@/components/ui/Timeline'
import { StatsGrid } from '@/components/ui/AnimatedCounter'
import { timelineItems, companyValues } from '@/lib/constants'
import { Target, Shield, Lightbulb, TrendingUp, Quote } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Bullseye Marketing\'s 30+ year journey from a small print shop to North America\'s premier graphics and print management company.',
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Target,
  Shield,
  Lightbulb,
  TrendingUp,
}

const stats = [
  { value: 30, label: 'Years in Business', suffix: '+' },
  { value: 10000, label: 'Projects Completed', suffix: '+' },
  { value: 500, label: 'Enterprise Clients', suffix: '+' },
  { value: 150, label: 'Team Members', suffix: '+' },
]

export default function AboutPage() {
  return (
    <>
      <HeroCompact
        title="Our Story"
        subtitle="About Bullseye Marketing"
        description="From a small print shop in downtown Toronto to North America's premier graphics management company. This is our story."
        backgroundImage="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80"
      />

      {/* Story Section */}
      <Section>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block text-bullseye-red font-semibold text-sm tracking-wider uppercase mb-4">
              Our Beginning
            </span>
            <h2 className="heading-md text-white mb-6">
              Built from{' '}
              <span className="text-gradient-red">Grit & Vision</span>
            </h2>
            <p className="text-lg text-white/60 mb-6 leading-relaxed">
              In 1994, Michael Richardson opened a small print shop with a single 
              press and a big dream. Today, Bullseye Marketing operates from a 
              150,000 square foot facility with state-of-the-art equipment and 
              a team of 150+ professionals.
            </p>
            <p className="text-white/60 mb-6">
              Our growth wasn&apos;t accidental. It was built on an unwavering 
              commitment to quality, reliability, and client success. When others 
              said &ldquo;it can&apos;t be done,&rdquo; we found a way.
            </p>
            <p className="text-white/60">
              Three decades later, that same scrappy determination drives every 
              project we take on—from a single banner to a stadium-wide rebrand.
            </p>
          </div>
          <div className="relative">
            <div className="relative aspect-square rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=800&q=80"
                alt="Bullseye Marketing facility"
                fill
                className="object-cover"
              />
            </div>
            {/* Floating Quote */}
            <div className="absolute -bottom-8 -left-8 max-w-xs p-6 bg-bullseye-red rounded-2xl shadow-red-glow">
              <Quote className="w-8 h-8 text-white/30 mb-3" />
              <p className="text-white font-medium italic">
                &ldquo;We don&apos;t babysit. We execute.&rdquo;
              </p>
              <p className="text-white/70 text-sm mt-2">— Michael Richardson, CEO</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Stats */}
      <Section background="dark" padding="small">
        <StatsGrid stats={stats} />
      </Section>

      {/* Values */}
      <Section>
        <SectionHeader
          subtitle="Our Values"
          title="What We Stand For"
          description="These principles have guided us for 30 years and will guide us for 30 more."
          align="center"
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {companyValues.map((value) => {
            const Icon = iconMap[value.icon]
            return (
              <div
                key={value.title}
                className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-bullseye-red/30 transition-all duration-500 text-center group"
              >
                <div className="w-16 h-16 mx-auto rounded-2xl bg-bullseye-red/10 flex items-center justify-center mb-6 group-hover:bg-bullseye-red/20 transition-colors">
                  {Icon && <Icon className="w-8 h-8 text-bullseye-red" />}
                </div>
                <h3 className="font-montserrat font-bold text-xl text-white mb-3">
                  {value.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            )
          })}
        </div>
      </Section>

      {/* Timeline */}
      <Section background="dark">
        <SectionHeader
          subtitle="Our Journey"
          title="30 Years of Growth"
          description="Key milestones in our evolution from print shop to industry leader."
          align="center"
        />
        <Timeline items={timelineItems} />
      </Section>

      {/* Why Us */}
      <Section>
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block text-bullseye-red font-semibold text-sm tracking-wider uppercase mb-4">
            Why Choose Bullseye
          </span>
          <h2 className="heading-lg text-white mb-8">
            Because Results{' '}
            <span className="text-gradient-red">Matter</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8 text-left">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <h3 className="font-montserrat font-bold text-white mb-3">
                Single-Source Accountability
              </h3>
              <p className="text-white/60 text-sm">
                One partner from design through installation. No finger-pointing, 
                no coordination headaches. Just results.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <h3 className="font-montserrat font-bold text-white mb-3">
                Enterprise Scale
              </h3>
              <p className="text-white/60 text-sm">
                50,000 seat stadiums. 5,000 vehicle fleets. 500 location rollouts. 
                We have the capacity for your biggest challenges.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <h3 className="font-montserrat font-bold text-white mb-3">
                Deadline Obsession
              </h3>
              <p className="text-white/60 text-sm">
                100% on-time delivery rate. When we commit to a deadline, 
                it&apos;s sacred. No excuses, no exceptions.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Facility */}
      <Section background="dark">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              {[
                'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&q=80',
                'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=400&q=80',
                'https://images.unsplash.com/photo-1504917595217-d4dc5ebb6571?w=400&q=80',
                'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
              ].map((src, i) => (
                <div key={i} className="relative aspect-square rounded-xl overflow-hidden">
                  <Image
                    src={src}
                    alt={`Facility ${i + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <span className="inline-block text-bullseye-red font-semibold text-sm tracking-wider uppercase mb-4">
              Our Facility
            </span>
            <h2 className="heading-md text-white mb-6">
              State-of-the-Art Production
            </h2>
            <p className="text-white/60 mb-4">
              Our 150,000 square foot facility houses the most advanced large-format 
              printing equipment in North America, including:
            </p>
            <ul className="space-y-3 text-white/60">
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-bullseye-red rounded-full" />
                12 large-format UV and latex printers
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-bullseye-red rounded-full" />
                CNC cutting and routing equipment
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-bullseye-red rounded-full" />
                In-house fabrication and finishing
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-bullseye-red rounded-full" />
                24/7 production capability
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-bullseye-red rounded-full" />
                Climate-controlled material storage
              </li>
            </ul>
          </div>
        </div>
      </Section>

      <CTASection
        title="Ready to Work Together?"
        description="Join the roster of industry leaders who trust Bullseye for their most critical projects."
      />
    </>
  )
}

