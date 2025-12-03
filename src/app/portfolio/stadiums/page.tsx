import { Metadata } from 'next'
import Image from 'next/image'
import { HeroCompact } from '@/components/sections/Hero'
import { CTASection } from '@/components/sections/CTASection'
import { Section, SectionHeader } from '@/components/ui/Section'
import { StatsGrid } from '@/components/ui/AnimatedCounter'
import { Button } from '@/components/ui/Button'
import { 
  Trophy,
  Users,
  Armchair,
  Flag,
  ArrowRight,
  CheckCircle
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Sports Stadium & Arena Graphics',
  description: 'Large-format stadium graphics including banners, seat branding, field-level wraps, concourse signage, locker room murals, and championship displays.',
}

const stats = [
  { value: 50, label: 'Venues Completed', suffix: '+' },
  { value: 2000000, label: 'Sq Ft Installed', prefix: '' },
  { value: 100, label: 'On-Time Delivery', suffix: '%' },
  { value: 24, label: 'Hour Production', suffix: '/7' },
]

const services = [
  {
    icon: Armchair,
    title: 'Seat & Section Graphics',
    description: 'Individual seat branding, section markers, and premium seating area designations with durable materials.',
  },
  {
    icon: Flag,
    title: 'Field-Level Graphics',
    description: 'Barrier wraps, dasher boards, turf graphics, and field-side advertising that withstands game-day conditions.',
  },
  {
    icon: Users,
    title: 'Concourse Wayfinding',
    description: 'Massive hanging banners, directional signage, section markers, and sponsor activation graphics.',
  },
  {
    icon: Trophy,
    title: 'Locker Room Murals',
    description: 'Full environment wall wraps, inspirational graphics, and championship display installations.',
  },
]

const features = [
  'Championship banners and rafters displays',
  'Press box and broadcast backdrop graphics',
  'Tunnel and player entrance murals',
  'Suite level premium signage',
  'Scoreboard surrounds and digital frames',
  'Sponsor activation zone graphics',
  'Concession stand menu boards',
  'Outdoor monument and entrance signage',
  'Team store wall graphics',
  'Hall of fame displays',
]

const majorVenues = [
  {
    name: 'Major League Baseball Stadium',
    sport: 'MLB',
    scope: 'Complete venue graphics including concourse banners and field-level wraps',
    image: 'https://images.unsplash.com/photo-1471295253337-3ceaaedca402?w=800&q=80',
  },
  {
    name: 'Professional Hockey Arena',
    sport: 'NHL',
    scope: 'Dasher board graphics, locker room murals, and concourse wayfinding',
    image: 'https://images.unsplash.com/photo-1515703407324-5f753afd8be8?w=800&q=80',
  },
  {
    name: 'Multi-Purpose Sports Complex',
    sport: 'Multi-Sport',
    scope: 'Flexible graphics system for multiple event configurations',
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80',
  },
]

export default function StadiumsPage() {
  return (
    <>
      <HeroCompact
        title="Sports Stadiums & Arenas"
        subtitle="The Big Stage"
        description="Large-format graphics for professional sports venues. Banners, murals, field-level wraps, wayfinding systems, and championship-caliber installations."
        backgroundImage="https://images.unsplash.com/photo-1471295253337-3ceaaedca402?w=1920&q=80"
      />

      {/* Stats Section */}
      <Section>
        <StatsGrid stats={stats} />
      </Section>

      {/* Overview */}
      <Section background="dark">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block text-bullseye-red font-semibold text-sm tracking-wider uppercase mb-4">
              Stadium-Scale Graphics Expertise
            </span>
            <h2 className="heading-md text-white mb-6">
              Where{' '}
              <span className="text-gradient-red">Champions</span>{' '}
              Are Made
            </h2>
            <p className="text-lg text-white/60 mb-6 leading-relaxed">
              We&apos;ve been the trusted graphics partner for professional sports 
              franchises across North America. Our teams work around game schedules, 
              playoff runs, and championship celebrations to deliver massive graphics 
              installations without disrupting operations.
            </p>
            <p className="text-white/60 mb-8">
              When you need thousands of square feet of graphics installed during 
              a tight off-season window, you need a partner with the capacity, 
              experience, and commitment to execute flawlessly.
            </p>
            <Button href="/contact" rightIcon={<ArrowRight className="w-5 h-5" />}>
              Discuss Your Venue
            </Button>
          </div>
          <div className="relative aspect-video rounded-2xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1471295253337-3ceaaedca402?w=800&q=80"
              alt="Stadium graphics and large format banners"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      {/* Services */}
      <Section>
        <SectionHeader
          subtitle="Our Capabilities"
          title="Full Venue Graphics Solutions"
          align="center"
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-bullseye-red/30 transition-all duration-500 group"
            >
              <div className="w-12 h-12 rounded-xl bg-bullseye-red/10 flex items-center justify-center mb-4 group-hover:bg-bullseye-red/20 transition-colors">
                <service.icon className="w-6 h-6 text-bullseye-red" />
              </div>
              <h3 className="font-montserrat font-bold text-white mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-white/60">{service.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Major Venues */}
      <Section background="dark">
        <SectionHeader
          subtitle="Featured Projects"
          title="Stadium Graphics Installations"
          align="center"
        />
        <div className="grid md:grid-cols-3 gap-6">
          {majorVenues.map((venue) => (
            <div
              key={venue.name}
              className="group rounded-2xl overflow-hidden bg-jet border border-white/10 hover:border-bullseye-red/30 transition-all duration-500"
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={venue.image}
                  alt={venue.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-jet via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span className="px-3 py-1 bg-bullseye-red rounded-full text-xs font-bold text-white">
                    {venue.sport}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-montserrat font-bold text-white mb-1">
                  {venue.name}
                </h3>
                <p className="text-sm text-white/60">{venue.scope}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Features */}
      <Section>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="grid grid-cols-2 gap-4">
            {features.map((feature) => (
              <div key={feature} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-bullseye-red flex-shrink-0 mt-0.5" />
                <span className="text-white/80 text-sm">{feature}</span>
              </div>
            ))}
          </div>
          <div>
            <h2 className="heading-md text-white mb-6">
              Every Element,{' '}
              <span className="text-gradient-red">Every Game</span>
            </h2>
            <p className="text-white/60 mb-8">
              From rafters to field level, we provide comprehensive stadium 
              graphics that create immersive fan experiences, powerful sponsor 
              activations, and environments that inspire athletes.
            </p>
            <Button href="/partners" variant="outline">
              View Case Studies
            </Button>
          </div>
        </div>
      </Section>

      <CTASection
        title="Planning a Stadium Graphics Project?"
        description="Our dedicated sports venue team has the experience and capacity to handle your most demanding timelines."
      />
    </>
  )
}
