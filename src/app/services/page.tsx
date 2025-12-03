import { Metadata } from 'next'
import Image from 'next/image'
import { HeroCompact } from '@/components/sections/Hero'
import { CTASection } from '@/components/sections/CTASection'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { services } from '@/lib/constants'
import { 
  Palette, 
  Printer, 
  Wrench, 
  ClipboardList, 
  Monitor, 
  Box,
  ArrowRight,
  CheckCircle,
  Truck,
  Headphones,
  RotateCcw
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Comprehensive graphics and print management services. Design, production, installation, and ongoing support - all from a single trusted partner.',
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Palette,
  Printer,
  Wrench,
  ClipboardList,
  Monitor,
  Box,
}

const fullServices = [
  {
    id: 'design',
    icon: Palette,
    title: 'Design & Consultation',
    description: 'Strategic visual planning from concept to execution.',
    features: [
      'Brand consultation and strategy',
      'Environmental graphic design',
      'Wayfinding system design',
      'ADA compliance consulting',
      '3D renderings and mockups',
      'Material and finish selection',
    ],
  },
  {
    id: 'print',
    icon: Printer,
    title: 'Large Format Printing',
    description: 'State-of-the-art printing technology for any scale.',
    features: [
      'UV and latex printing',
      'Vinyl and fabric substrates',
      'Rigid panel printing',
      'Fleet and vehicle wraps',
      'Backlit and lightbox graphics',
      'Custom sizes up to 16ft wide',
    ],
  },
  {
    id: 'fabrication',
    icon: Box,
    title: 'Custom Fabrication',
    description: '3D lettering, fixtures, and dimensional displays.',
    features: [
      'Dimensional lettering (metal, acrylic, foam)',
      'Channel letters and illuminated signs',
      'Custom display fixtures',
      'Monument and pylon signs',
      'Architectural elements',
      'Trade show booth construction',
    ],
  },
  {
    id: 'install',
    icon: Wrench,
    title: 'Professional Installation',
    description: 'Expert teams for flawless execution every time.',
    features: [
      'Nationwide installation crews',
      'After-hours and weekend availability',
      '24/7 rapid response teams',
      'Certified high-access installers',
      'Project documentation and photos',
      'Site surveys and measurements',
    ],
  },
  {
    id: 'management',
    icon: ClipboardList,
    title: 'Project Management',
    description: 'End-to-end coordination for complex rollouts.',
    features: [
      'Dedicated project managers',
      'Multi-location coordination',
      'Timeline and budget tracking',
      'Vendor management',
      'Quality assurance protocols',
      'Real-time status reporting',
    ],
  },
  {
    id: 'digital',
    icon: Monitor,
    title: 'Digital Signage',
    description: 'Dynamic displays and content management systems.',
    features: [
      'Hardware selection and installation',
      'Content management systems',
      'Interactive displays',
      'Menu boards and pricing displays',
      'Emergency messaging integration',
      'Analytics and reporting',
    ],
  },
]

const additionalServices = [
  {
    icon: Truck,
    title: 'Logistics & Fulfillment',
    description: 'Warehousing, kitting, and distribution for multi-location programs.',
  },
  {
    icon: Headphones,
    title: 'Ongoing Support',
    description: '24/7 support line for installation issues and emergency repairs.',
  },
  {
    icon: RotateCcw,
    title: 'Maintenance Programs',
    description: 'Scheduled inspections, cleaning, and replacement programs.',
  },
]

export default function ServicesPage() {
  return (
    <>
      <HeroCompact
        title="Our Services"
        subtitle="Full-Service Excellence"
        description="From initial concept to final installation—and everything in between. We're your single source for graphics and print management."
        backgroundImage="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1920&q=80"
      />

      {/* Services Overview */}
      <Section>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block text-bullseye-red font-semibold text-sm tracking-wider uppercase mb-4">
              Why Single-Source?
            </span>
            <h2 className="heading-md text-white mb-6">
              One Partner.{' '}
              <span className="text-gradient-red">Complete Accountability.</span>
            </h2>
            <p className="text-lg text-white/60 mb-6 leading-relaxed">
              When you work with multiple vendors, finger-pointing is inevitable. 
              Something goes wrong and everyone blames someone else. That doesn&apos;t 
              happen with Bullseye.
            </p>
            <p className="text-white/60 mb-8">
              We own every aspect of your project—from the first design concept 
              to the final installation photo. One phone call gets answers. One 
              team delivers results.
            </p>
            <Button href="/contact" rightIcon={<ArrowRight className="w-5 h-5" />}>
              Discuss Your Project
            </Button>
          </div>
          <div className="relative aspect-square rounded-2xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80"
              alt="Production facility"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      {/* Full Services */}
      <Section background="dark">
        <SectionHeader
          subtitle="Core Services"
          title="What We Do"
          description="Comprehensive capabilities that cover every aspect of graphics and print management."
          align="center"
        />
        <div className="space-y-12">
          {fullServices.map((service, index) => (
            <div
              key={service.id}
              id={service.id}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? '' : ''
              }`}
            >
              <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-xl bg-bullseye-red/10 flex items-center justify-center">
                    <service.icon className="w-7 h-7 text-bullseye-red" />
                  </div>
                  <h3 className="heading-sm text-white">{service.title}</h3>
                </div>
                <p className="text-lg text-white/60 mb-6">{service.description}</p>
                <div className="grid grid-cols-2 gap-3">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-bullseye-red flex-shrink-0 mt-1" />
                      <span className="text-white/70 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div
                className={`relative aspect-video rounded-2xl overflow-hidden bg-jet-50 ${
                  index % 2 === 1 ? 'lg:order-1' : ''
                }`}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <service.icon className="w-24 h-24 text-white/5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Additional Services */}
      <Section>
        <SectionHeader
          subtitle="Support Services"
          title="Beyond Installation"
          description="Our relationship doesn't end when the graphics go up. We're here for the long haul."
          align="center"
        />
        <div className="grid md:grid-cols-3 gap-6">
          {additionalServices.map((service) => (
            <div
              key={service.title}
              className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-bullseye-red/30 transition-all duration-500 group text-center"
            >
              <div className="w-14 h-14 mx-auto rounded-xl bg-bullseye-red/10 flex items-center justify-center mb-6 group-hover:bg-bullseye-red/20 transition-colors">
                <service.icon className="w-7 h-7 text-bullseye-red" />
              </div>
              <h3 className="font-montserrat font-bold text-xl text-white mb-3">
                {service.title}
              </h3>
              <p className="text-white/60">{service.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Process */}
      <Section background="dark">
        <SectionHeader
          subtitle="Our Process"
          title="How We Work"
          align="center"
        />
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { step: '01', title: 'Discovery', description: 'We listen to understand your goals, constraints, and vision.' },
            { step: '02', title: 'Design', description: 'Our team develops concepts and detailed specifications.' },
            { step: '03', title: 'Production', description: 'State-of-the-art facilities bring designs to life.' },
            { step: '04', title: 'Installation', description: 'Expert crews execute flawlessly, on time.' },
          ].map((phase) => (
            <div key={phase.step} className="relative">
              <div className="text-6xl font-montserrat font-black text-bullseye-red/20 mb-4">
                {phase.step}
              </div>
              <h3 className="font-montserrat font-bold text-white mb-2">
                {phase.title}
              </h3>
              <p className="text-sm text-white/60">{phase.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <CTASection
        title="Ready to Get Started?"
        description="Let's discuss how we can support your graphics and print management needs."
      />
    </>
  )
}

