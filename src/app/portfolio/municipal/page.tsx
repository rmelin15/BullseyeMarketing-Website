import { Metadata } from 'next'
import Image from 'next/image'
import { HeroCompact } from '@/components/sections/Hero'
import { CTASection } from '@/components/sections/CTASection'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { 
  Sun,
  Map,
  Truck,
  Landmark,
  ArrowRight,
  CheckCircle,
  Shield
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Municipal & Public Space Graphics',
  description: 'Durable outdoor signage, wayfinding systems, fleet vehicle wraps, park signage, and public facility graphics built to last.',
}

const services = [
  {
    icon: Sun,
    title: 'UV-Resistant Signage',
    description: 'Outdoor signage engineered to maintain appearance through years of sun, rain, and weather exposure.',
  },
  {
    icon: Map,
    title: 'Wayfinding Systems',
    description: 'Comprehensive directional signage for parks, trails, recreation centers, and public facilities.',
  },
  {
    icon: Truck,
    title: 'Fleet Vehicle Wraps',
    description: 'Durable vehicle graphics for municipal fleets with extended warranties and professional installation.',
  },
  {
    icon: Landmark,
    title: 'Heritage & Monument Signs',
    description: 'Durable plaques, monument signs, and displays celebrating local history and landmarks.',
  },
]

const features = [
  'Parks and trail directional signage',
  'Recreation center wayfinding',
  'Transit shelter graphics',
  'Street pole banners',
  'Public safety messaging',
  'ADA accessibility signage',
  'Event and festival graphics',
  'Community center branding',
  'Fleet vehicle full and partial wraps',
  'Outdoor monument signage',
]

const projects = [
  {
    name: 'Municipal Fleet Graphics Program',
    scope: 'Full and partial vehicle wraps for city service vehicles',
    image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80',
  },
  {
    name: 'Provincial Park System',
    scope: 'Comprehensive wayfinding and interpretive signage',
    image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800&q=80',
  },
  {
    name: 'Transit Authority',
    scope: 'Station signage and vehicle graphics program',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&q=80',
  },
]

export default function MunicipalPage() {
  return (
    <>
      <HeroCompact
        title="Municipal & Public Spaces"
        subtitle="Built to Last"
        description="Durable graphics solutions for municipalities, parks, transit systems, and public facilities. UV-resistant materials with extended warranties."
        backgroundImage="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1920&q=80"
      />

      {/* Overview */}
      <Section>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block text-bullseye-red font-semibold text-sm tracking-wider uppercase mb-4">
              Public Sector Graphics Expertise
            </span>
            <h2 className="heading-md text-white mb-6">
              Serving{' '}
              <span className="text-gradient-red">Communities</span>
            </h2>
            <p className="text-lg text-white/60 mb-6 leading-relaxed">
              Municipal and public sector projects demand exceptional durability, 
              strict accessibility compliance, and value for taxpayer dollars. 
              We deliver on all three with materials and installations built to last.
            </p>
            <p className="text-white/60 mb-8">
              Our municipal team understands procurement processes, environmental 
              regulations, and the unique requirements of public-facing installations 
              including fleet graphics, park signage, and facility wayfinding.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button href="/contact" rightIcon={<ArrowRight className="w-5 h-5" />}>
                Request Information
              </Button>
            </div>
          </div>
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80"
              alt="Municipal signage and wayfinding"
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
          title="Municipal Graphics Solutions"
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

      {/* Durability Section */}
      <Section>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-8 h-8 text-bullseye-red" />
              <h2 className="heading-sm text-white">Extended Durability Warranties</h2>
            </div>
            <p className="text-white/60 mb-8">
              All outdoor materials come with comprehensive warranties against 
              fading, peeling, and weather damage. We use only premium-grade 
              materials engineered for outdoor environments.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature) => (
                <div key={feature} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-bullseye-red flex-shrink-0 mt-0.5" />
                  <span className="text-white/80 text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&q=80',
              'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&q=80',
              'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=400&q=80',
              'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=400&q=80',
            ].map((src, i) => (
              <div key={i} className="relative aspect-square rounded-xl overflow-hidden">
                <Image
                  src={src}
                  alt={`Municipal graphics project ${i + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Projects */}
      <Section background="dark">
        <SectionHeader
          subtitle="Featured Projects"
          title="Municipal Graphics Installations"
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
        title="Planning a Municipal Graphics Project?"
        description="Our public sector team understands your unique requirements and procurement processes."
      />
    </>
  )
}
