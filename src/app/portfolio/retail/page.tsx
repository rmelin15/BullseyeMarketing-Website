import { Metadata } from 'next'
import Image from 'next/image'
import { HeroCompact } from '@/components/sections/Hero'
import { CTASection } from '@/components/sections/CTASection'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { 
  Store,
  Footprints,
  Frame,
  Calendar,
  ArrowRight,
  CheckCircle
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Retail & Mall Graphics',
  description: 'High-impact retail graphics including window displays, storefront wraps, floor graphics, promotional signage, and seasonal campaign rollouts.',
}

const services = [
  {
    icon: Store,
    title: 'Storefront & Window Graphics',
    description: 'Eye-catching window wraps, "Coming Soon" hoarding graphics, and promotional displays that draw customers inside.',
  },
  {
    icon: Footprints,
    title: 'Floor Graphics & Decals',
    description: 'Anti-slip floor graphics for promotions, wayfinding, and brand messaging in high-traffic retail environments.',
  },
  {
    icon: Frame,
    title: 'Interior Displays & Fixtures',
    description: 'Point-of-purchase displays, wall graphics, menu boards, and dimensional store fixtures.',
  },
  {
    icon: Calendar,
    title: 'Seasonal Campaign Rollouts',
    description: 'Multi-location promotional graphics with tight timelines for holiday seasons and special events.',
  },
]

const features = [
  'Full storefront window wraps and graphics',
  'Construction hoarding and "Coming Soon" displays',
  'Point of purchase (POP) displays',
  'Promotional banners and signage',
  'Mall directory and wayfinding graphics',
  'Food court and common area graphics',
  'Escalator and elevator graphics',
  'Parking level wayfinding and branding',
  'Seasonal and holiday decorations',
  'In-store dimensional signage',
]

const clients = [
  { 
    name: 'Quick Service Restaurant Chain', 
    type: 'QSR Graphics Program', 
    scope: 'Menu boards, window graphics, and promotional displays',
    image: 'https://images.unsplash.com/photo-1567449303078-57ad995bd329?w=800&q=80' 
  },
  { 
    name: 'Luxury Shopping Centre', 
    type: 'Mall-Wide Graphics', 
    scope: 'Directory signage, storefront graphics, and seasonal displays',
    image: 'https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=800&q=80' 
  },
  { 
    name: 'National Apparel Retailer', 
    type: 'Multi-Location Rollout', 
    scope: 'Window displays and in-store graphics across locations',
    image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&q=80' 
  },
]

export default function RetailPage() {
  return (
    <>
      <HeroCompact
        title="Retail & Mall Graphics"
        subtitle="Stopping Traffic"
        description="High-impact retail graphics that convert foot traffic into sales. Window displays, floor graphics, promotional signage, and seasonal campaign rollouts."
        backgroundImage="https://images.unsplash.com/photo-1567449303078-57ad995bd329?w=1920&q=80"
      />

      {/* Overview */}
      <Section>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block text-bullseye-red font-semibold text-sm tracking-wider uppercase mb-4">
              Retail Graphics Excellence
            </span>
            <h2 className="heading-md text-white mb-6">
              Every Second{' '}
              <span className="text-gradient-red">Counts</span>
            </h2>
            <p className="text-lg text-white/60 mb-6 leading-relaxed">
              In retail, you have seconds to capture attention. Our graphics 
              are designed to stop shoppers in their tracks—from striking window 
              displays to engaging floor graphics and promotional signage that 
              drives traffic into your store.
            </p>
            <p className="text-white/60 mb-8">
              We work with luxury retailers, quick-service restaurants, shopping 
              centres, and national chains to deliver graphics programs that 
              make an impact. Whether it&apos;s a single location or a multi-store 
              rollout, we execute with precision and speed.
            </p>
            <Button href="/contact" rightIcon={<ArrowRight className="w-5 h-5" />}>
              Start Your Retail Project
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1567449303078-57ad995bd329?w=600&q=80"
                  alt="Retail store graphics"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-square rounded-xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=600&q=80"
                  alt="Store interior graphics"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="relative aspect-square rounded-xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=600&q=80"
                  alt="Mall graphics"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=600&q=80"
                  alt="Window display graphics"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Services */}
      <Section background="dark">
        <SectionHeader
          subtitle="Our Capabilities"
          title="Complete Retail Graphics Solutions"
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

      {/* Features */}
      <Section>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature) => (
                <div key={feature} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-bullseye-red flex-shrink-0 mt-0.5" />
                  <span className="text-white/80 text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="heading-md text-white mb-6">
              Full Retail Graphics Package
            </h2>
            <p className="text-white/60 mb-8">
              From exterior storefront graphics to interior displays, we create cohesive 
              retail environments that reinforce your brand and drive sales. Our team 
              handles everything from design through installation.
            </p>
          </div>
        </div>
      </Section>

      {/* Clients */}
      <Section background="dark">
        <SectionHeader
          subtitle="Featured Projects"
          title="Retail Graphics Success Stories"
          align="center"
        />
        <div className="grid md:grid-cols-3 gap-6">
          {clients.map((client) => (
            <div
              key={client.name}
              className="group rounded-2xl overflow-hidden bg-jet border border-white/10 hover:border-white/20 transition-all duration-500"
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={client.image}
                  alt={client.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h3 className="font-montserrat font-bold text-white mb-1">
                  {client.name}
                </h3>
                <p className="text-sm text-white/60 mb-2">{client.type}</p>
                <p className="text-sm text-bullseye-red">{client.scope}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <CTASection
        title="Ready to Transform Your Retail Space?"
        description="Let's create graphics that convert browsers into buyers. Get a custom quote for your retail graphics project."
      />
    </>
  )
}
