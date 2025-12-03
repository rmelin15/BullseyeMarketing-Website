import { Metadata } from 'next'
import Image from 'next/image'
import { HeroCompact } from '@/components/sections/Hero'
import { CTASection } from '@/components/sections/CTASection'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { 
  Eye, 
  Paintbrush, 
  BadgeCheck,
  ArrowRight,
  CheckCircle,
  Layers
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Corporate Environment Graphics',
  description: 'Transform corporate workspaces with wall murals, privacy frosting, dimensional logos, reception signage, and branded environmental graphics.',
}

const services = [
  {
    icon: Eye,
    title: 'Privacy Window Films',
    description: 'Custom frosted vinyl, gradient patterns, and branded privacy solutions for meeting rooms and executive offices.',
  },
  {
    icon: Layers,
    title: 'Decorative Glass Graphics',
    description: 'Etched glass effects, custom patterns, company logos, and artistic designs that balance privacy with aesthetics.',
  },
  {
    icon: Paintbrush,
    title: 'Wall Murals & Graphics',
    description: 'Floor-to-ceiling printed murals, inspirational graphics, company values displays, and branded imagery.',
  },
  {
    icon: BadgeCheck,
    title: 'Dimensional Signage',
    description: '3D lettering in metal, acrylic, wood, and mixed materials for reception areas and feature walls.',
  },
]

const features = [
  'Glass partition graphics and custom patterns',
  'Conference room privacy film installations',
  'Branded elevator interior wraps',
  'Inspirational quote walls and displays',
  'Company timeline and history graphics',
  'Donor and recognition wall displays',
  'Interior directional wayfinding systems',
  'Custom dimensional logo installations',
  'Breakroom and common area graphics',
  'Stairwell and corridor murals',
]

const projects = [
  {
    title: 'Technology Company Headquarters',
    type: 'Full Office Branding Package',
    scope: 'Wall murals, glass graphics, and dimensional signage',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=80',
  },
  {
    title: 'Financial Services Firm',
    type: 'Privacy & Reception Graphics',
    scope: 'Frosted glass treatments and 3D logo installation',
    image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80',
  },
  {
    title: 'Creative Agency Office',
    type: 'Full Wall Mural Installation',
    scope: 'Custom designed murals throughout workspace',
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80',
  },
]

export default function CorporatePage() {
  return (
    <>
      <HeroCompact
        title="Corporate Environment Graphics"
        subtitle="Office Culture, Visualized"
        description="Transform your workspace into an inspiring environment with wall murals, privacy solutions, dimensional signage, and branded graphics that reflect your company culture."
        backgroundImage="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1920&q=80"
      />

      {/* Overview Section */}
      <Section>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block text-bullseye-red font-semibold text-sm tracking-wider uppercase mb-4">
              The Corporate Graphics Package
            </span>
            <h2 className="heading-md text-white mb-6">
              Where Work{' '}
              <span className="text-gradient-red">Meets Inspiration</span>
            </h2>
            <p className="text-lg text-white/60 mb-6 leading-relaxed">
              Your office space tells a story about who you are. We help you craft 
              that narrative through wall murals, privacy graphics, dimensional logos, 
              and environmental branding that enhances your workspace while reinforcing 
              your company values.
            </p>
            <p className="text-white/60 mb-8">
              From subtle frosted glass patterns to bold floor-to-ceiling murals, every 
              element is designed to balance function with aesthetic excellence. We create 
              environments where employees feel inspired and visitors are impressed.
            </p>
            <Button href="/contact" rightIcon={<ArrowRight className="w-5 h-5" />}>
              Schedule a Walkthrough
            </Button>
          </div>
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80"
              alt="Modern corporate office with branded graphics"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-jet/80 via-transparent to-transparent" />
          </div>
        </div>
      </Section>

      {/* Services */}
      <Section background="dark">
        <SectionHeader
          subtitle="Our Capabilities"
          title="Complete Corporate Graphics Solutions"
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

      {/* Gallery Grid */}
      <Section>
        <SectionHeader
          subtitle="Our Work"
          title="Corporate Graphics Gallery"
          align="center"
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600&q=80',
            'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600&q=80',
            'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&q=80',
            'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=600&q=80',
            'https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=600&q=80',
            'https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=600&q=80',
            'https://images.unsplash.com/photo-1606836576983-8b458e75221d?w=600&q=80',
            'https://images.unsplash.com/photo-1577412647305-991150c7d163?w=600&q=80',
          ].map((src, i) => (
            <div key={i} className="relative aspect-square rounded-xl overflow-hidden group">
              <Image
                src={src}
                alt={`Corporate graphics installation ${i + 1}`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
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
              Everything Your Office Needs
            </h2>
            <p className="text-white/60 mb-8">
              From the lobby to the executive suite, we provide comprehensive 
              visual solutions including wall murals, glass graphics, dimensional 
              signage, and wayfinding systems that create cohesive, branded environments.
            </p>
            <Button href="/contact" variant="outline">
              Get a Custom Quote
            </Button>
          </div>
        </div>
      </Section>

      {/* Featured Projects */}
      <Section>
        <SectionHeader
          subtitle="Featured Work"
          title="Recent Corporate Projects"
          align="center"
        />
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group rounded-2xl overflow-hidden bg-jet-50 border border-white/10 hover:border-white/20 transition-all duration-500"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h3 className="font-montserrat font-bold text-white mb-1">
                  {project.title}
                </h3>
                <p className="text-sm text-white/60 mb-2">{project.type}</p>
                <p className="text-sm text-bullseye-red">{project.scope}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <CTASection
        title="Ready to Transform Your Workspace?"
        description="Let's discuss how wall murals, dimensional signage, and environmental graphics can enhance your corporate environment."
      />
    </>
  )
}
