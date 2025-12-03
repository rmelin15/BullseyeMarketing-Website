import { Metadata } from 'next'
import Image from 'next/image'
import { HeroCompact } from '@/components/sections/Hero'
import { CTASection } from '@/components/sections/CTASection'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { 
  Heart,
  Navigation,
  Eye,
  Palette,
  ArrowRight,
  CheckCircle
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Healthcare & Hospital Graphics',
  description: 'Healthcare facility graphics including wayfinding systems, calming wall murals, privacy films, donor recognition displays, and ADA-compliant signage.',
}

const services = [
  {
    icon: Navigation,
    title: 'Wayfinding Systems',
    description: 'Intuitive navigation graphics for patients, visitors, and staff in complex medical facilities.',
  },
  {
    icon: Eye,
    title: 'Privacy Window Films',
    description: 'Frosted glass treatments and partition graphics that maintain patient dignity and HIPAA compliance.',
  },
  {
    icon: Palette,
    title: 'Healing Environment Murals',
    description: 'Calming wall graphics, nature imagery, and artwork that support patient recovery and reduce anxiety.',
  },
  {
    icon: Heart,
    title: 'Donor Recognition Displays',
    description: 'Elegant recognition walls and displays that honor supporters and donors.',
  },
]

const features = [
  'ADA-compliant directional signage',
  'Department identification graphics',
  'Room numbering and naming systems',
  'Emergency and code signage',
  'Pediatric-friendly wall murals',
  'Staff appreciation displays',
  'History and mission graphics',
  'Digital directory integration',
  'Calming nature photography murals',
  'Exterior monument signage',
]

const projects = [
  {
    name: 'Regional Hospital Complex',
    scope: 'Complete wayfinding system and calming environment murals',
    image: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800&q=80',
  },
  {
    name: 'Children\'s Medical Center',
    scope: 'Pediatric-friendly graphics and interactive wall displays',
    image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800&q=80',
  },
  {
    name: 'Medical Office Building',
    scope: 'Privacy window films and lobby donor recognition wall',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80',
  },
]

export default function HealthcarePage() {
  return (
    <>
      <HeroCompact
        title="Healthcare & Hospitals"
        subtitle="Healing Environments"
        description="Creating calming, navigable healthcare spaces with wayfinding systems, wall murals, privacy graphics, and donor recognition displays."
        backgroundImage="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1920&q=80"
      />

      <Section>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block text-bullseye-red font-semibold text-sm tracking-wider uppercase mb-4">
              Healthcare Graphics Expertise
            </span>
            <h2 className="heading-md text-white mb-6">
              Where{' '}
              <span className="text-gradient-red">Compassion</span>{' '}
              Meets Design
            </h2>
            <p className="text-lg text-white/60 mb-6 leading-relaxed">
              Healthcare environments require a unique blend of functionality, 
              accessibility, and warmth. Our healthcare team understands the 
              critical importance of clear wayfinding combined with calming 
              visual elements that support healing.
            </p>
            <p className="text-white/60 mb-8">
              We work within infection control protocols and understand the 
              24/7 operational nature of medical facilities. From wall murals 
              that reduce patient anxiety to wayfinding that prevents confusion, 
              we create environments that support both patients and staff.
            </p>
            <Button href="/contact" rightIcon={<ArrowRight className="w-5 h-5" />}>
              Discuss Your Facility
            </Button>
          </div>
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800&q=80"
              alt="Healthcare facility with wayfinding graphics"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      <Section background="dark">
        <SectionHeader
          subtitle="Our Capabilities"
          title="Healthcare Graphics Solutions"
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
              Complete Healthcare Graphics Package
            </h2>
            <p className="text-white/60">
              We provide comprehensive signage and graphics solutions that meet healthcare 
              regulations while creating welcoming environments for patients, families, 
              and staff.
            </p>
          </div>
        </div>
      </Section>

      <Section background="dark">
        <SectionHeader
          subtitle="Featured Projects"
          title="Healthcare Graphics Installations"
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
        title="Planning a Healthcare Graphics Project?"
        description="Our healthcare team understands your unique requirements for compliance, durability, and patient experience."
      />
    </>
  )
}
