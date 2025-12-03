import { Metadata } from 'next'
import Image from 'next/image'
import { HeroCompact } from '@/components/sections/Hero'
import { CTASection } from '@/components/sections/CTASection'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { 
  Hotel,
  Utensils,
  Sparkles,
  Map,
  ArrowRight,
  CheckCircle
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Hospitality & Hotel Graphics',
  description: 'Luxury hospitality graphics including lobby feature walls, elevator wraps, room signage, restaurant graphics, and resort-wide branding programs.',
}

const services = [
  {
    icon: Hotel,
    title: 'Lobby Feature Walls',
    description: 'Statement murals and dimensional graphics that define your property\'s character from the first moment guests arrive.',
  },
  {
    icon: Map,
    title: 'Wayfinding Systems',
    description: 'Elegant directional signage that guides guests seamlessly throughout your property.',
  },
  {
    icon: Utensils,
    title: 'Restaurant & Bar Graphics',
    description: 'Menu boards, wall murals, and ambient graphics for food and beverage venues.',
  },
  {
    icon: Sparkles,
    title: 'Amenity Branding',
    description: 'Branded graphics for pool areas, spa facilities, fitness centers, and recreation spaces.',
  },
]

const features = [
  'Custom room number signage',
  'Elevator interior graphics',
  'Corridor wayfinding systems',
  'Conference center graphics',
  'Pool and spa area signage',
  'Parking and valet graphics',
  'Event space and ballroom graphics',
  'Exterior monument signs',
  'Gift shop displays',
  'Back-of-house signage',
]

const projects = [
  {
    name: 'Luxury Urban Hotel',
    scope: 'Lobby feature wall, elevator wraps, and wayfinding graphics',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80',
  },
  {
    name: 'Resort Property',
    scope: 'Complete property branding including pool and amenity graphics',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
  },
  {
    name: 'Boutique Hotel',
    scope: 'Custom wall murals and dimensional logo installation',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80',
  },
]

export default function HospitalityPage() {
  return (
    <>
      <HeroCompact
        title="Hospitality & Hotels"
        subtitle="Luxurious Impressions"
        description="Creating memorable guest experiences with lobby feature walls, wayfinding systems, elevator graphics, and resort-wide branding programs."
        backgroundImage="https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1920&q=80"
      />

      <Section>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block text-bullseye-red font-semibold text-sm tracking-wider uppercase mb-4">
              Hospitality Graphics Excellence
            </span>
            <h2 className="heading-md text-white mb-6">
              Every Detail{' '}
              <span className="text-gradient-red">Matters</span>
            </h2>
            <p className="text-lg text-white/60 mb-6 leading-relaxed">
              In hospitality, perception is everything. Our graphics elevate guest 
              experiences from the moment they arrive until they reluctantly depart. 
              Feature walls, elegant wayfinding, and branded environments that 
              exceed expectations.
            </p>
            <p className="text-white/60 mb-8">
              We work with boutique hotels, luxury resorts, and international 
              hotel brands to create distinctive visual identities that guests 
              remember and photograph.
            </p>
            <Button href="/contact" rightIcon={<ArrowRight className="w-5 h-5" />}>
              Elevate Your Property
            </Button>
          </div>
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80"
              alt="Luxury hotel lobby with branded graphics"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      <Section background="dark">
        <SectionHeader
          subtitle="Our Capabilities"
          title="Hospitality Graphics Solutions"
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
              Complete Property Branding
            </h2>
            <p className="text-white/60">
              From check-in to checkout, we ensure every touchpoint reinforces 
              your brand and enhances the guest experience with cohesive graphics 
              throughout your property.
            </p>
          </div>
        </div>
      </Section>

      <Section background="dark">
        <SectionHeader
          subtitle="Featured Projects"
          title="Hospitality Graphics Installations"
          align="center"
        />
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.name}
              className="group rounded-2xl overflow-hidden bg-jet border border-white/10 hover:border-white/20 transition-all duration-500"
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h3 className="font-montserrat font-bold text-white mb-1">
                  {project.name}
                </h3>
                <p className="text-sm text-bullseye-red">{project.scope}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <CTASection
        title="Planning a Property Refresh?"
        description="Let's create graphics that guests will remember and share. Elevate your hospitality experience."
      />
    </>
  )
}
