import { Metadata } from 'next'
import Image from 'next/image'
import { HeroCompact } from '@/components/sections/Hero'
import { CTASection } from '@/components/sections/CTASection'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { 
  Boxes,
  Camera,
  Maximize2,
  Package,
  ArrowRight,
  CheckCircle
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Trade Show & Event Graphics',
  description: 'Custom exhibit booths, tension fabric displays, step-and-repeat backdrops, banners, and portable display systems for trade shows and corporate events.',
}

const services = [
  {
    icon: Boxes,
    title: 'Custom Exhibit Booths',
    description: 'Turnkey booth design, fabrication, and graphics that make your brand stand out on the trade show floor.',
  },
  {
    icon: Camera,
    title: 'Media Backdrops',
    description: 'Press conference backdrops, interview backgrounds, and step-and-repeat banners for media events.',
  },
  {
    icon: Maximize2,
    title: 'Tension Fabric Displays',
    description: 'Lightweight, wrinkle-free fabric graphics on aluminum frames for clean, professional presentations.',
  },
  {
    icon: Package,
    title: 'Portable Display Systems',
    description: 'Retractable banners, pop-up displays, and modular systems that travel well and set up in minutes.',
  },
]

const features = [
  'Step-and-repeat banner walls',
  'Pop-up display systems',
  'Retractable banner stands',
  'Modular exhibit configurations',
  'Hanging signs and structures',
  'Tabletop displays',
  'Literature racks and stands',
  'Lighting integration',
  'Carpet and flooring graphics',
  'Storage and shipping cases',
]

const eventTypes = [
  {
    name: 'Trade Shows & Exhibitions',
    description: 'Command attention on the convention floor with custom booth graphics',
    image: 'https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800&q=80',
  },
  {
    name: 'Corporate Events & Galas',
    description: 'Branded environments for meetings, conferences, and celebrations',
    image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80',
  },
  {
    name: 'Product Launches',
    description: 'Spectacular reveal environments that generate buzz and media coverage',
    image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80',
  },
]

export default function EventsPage() {
  return (
    <>
      <HeroCompact
        title="Trade Shows & Events"
        subtitle="Own the Room"
        description="Make every event an opportunity to dominate your category. Custom exhibit booths, tension fabric displays, backdrops, and portable banner systems."
        backgroundImage="https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=1920&q=80"
      />

      {/* Overview */}
      <Section>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block text-bullseye-red font-semibold text-sm tracking-wider uppercase mb-4">
              Event Graphics Excellence
            </span>
            <h2 className="heading-md text-white mb-6">
              Your Brand,{' '}
              <span className="text-gradient-red">Front and Center</span>
            </h2>
            <p className="text-lg text-white/60 mb-6 leading-relaxed">
              Trade shows and events are high-stakes moments. You get one chance 
              to make an impression on potential customers, partners, and media. 
              Our event graphics ensure you maximize every opportunity.
            </p>
            <p className="text-white/60 mb-8">
              From intimate product launches to massive exhibition spaces, we 
              provide custom booth designs, tension fabric displays, backdrops, 
              and portable systems that travel well and set up quickly.
            </p>
            <Button href="/contact" rightIcon={<ArrowRight className="w-5 h-5" />}>
              Plan Your Event Graphics
            </Button>
          </div>
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800&q=80"
              alt="Trade show booth with custom graphics"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      {/* Services */}
      <Section background="dark">
        <SectionHeader
          subtitle="Our Capabilities"
          title="Event Graphics Solutions"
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

      {/* Event Types */}
      <Section>
        <SectionHeader
          subtitle="Applications"
          title="Events We Support"
          align="center"
        />
        <div className="grid md:grid-cols-3 gap-6">
          {eventTypes.map((event) => (
            <div
              key={event.name}
              className="group rounded-2xl overflow-hidden bg-jet-50 border border-white/10 hover:border-white/20 transition-all duration-500"
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={event.image}
                  alt={event.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h3 className="font-montserrat font-bold text-white mb-2">
                  {event.name}
                </h3>
                <p className="text-sm text-white/60">{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Features */}
      <Section background="dark">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 grid grid-cols-2 gap-4">
            {features.map((feature) => (
              <div key={feature} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-bullseye-red flex-shrink-0 mt-0.5" />
                <span className="text-white/80 text-sm">{feature}</span>
              </div>
            ))}
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="heading-md text-white mb-6">
              Complete Event Graphics Package
            </h2>
            <p className="text-white/60 mb-8">
              From initial concept to on-site installation and teardown, we 
              handle every aspect of your event graphics program. Our team 
              ensures your brand looks its best at every event.
            </p>
            <Button href="/contact" variant="outline">
              Get Event Pricing
            </Button>
          </div>
        </div>
      </Section>

      <CTASection
        title="Event Coming Up?"
        description="Let's create graphics that make your brand the star of the show. Contact us for a custom quote."
      />
    </>
  )
}
