import { Metadata } from 'next'
import Image from 'next/image'
import { HeroCompact } from '@/components/sections/Hero'
import { CTASection } from '@/components/sections/CTASection'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { 
  GraduationCap,
  Trophy,
  Presentation,
  BookOpen,
  ArrowRight,
  CheckCircle
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Educational Institution Graphics',
  description: 'Campus graphics including school spirit murals, gymnasium wall wraps, wayfinding systems, hall of fame displays, and inspirational environmental graphics.',
}

const services = [
  {
    icon: GraduationCap,
    title: 'Campus Branding',
    description: 'Unified visual identity with wall murals, dimensional logos, and branded graphics across buildings and facilities.',
  },
  {
    icon: Trophy,
    title: 'Athletic Graphics',
    description: 'Gymnasium murals, locker room graphics, championship displays, and athletic facility branding.',
  },
  {
    icon: Presentation,
    title: 'Educational Displays',
    description: 'Interactive timelines, achievement walls, learning-focused graphics, and inspirational messaging.',
  },
  {
    icon: BookOpen,
    title: 'Library & Commons',
    description: 'Inspiring graphics for study spaces, common areas, and community gathering places.',
  },
]

const features = [
  'School spirit wall murals',
  'Hall of fame and trophy displays',
  'Directional wayfinding signage',
  'Safety and emergency graphics',
  'Donor recognition installations',
  'Historical timeline displays',
  'Core values and mission graphics',
  'Mascot and logo installations',
  'Cafeteria and commons graphics',
  'Exterior monument signage',
]

const projects = [
  {
    name: 'University Athletic Center',
    scope: 'Gymnasium murals, locker room graphics, and championship displays',
    image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80',
  },
  {
    name: 'High School Campus',
    scope: 'Complete campus branding with wall murals and wayfinding',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80',
  },
  {
    name: 'Elementary School',
    scope: 'Colorful educational murals and inspirational graphics',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80',
  },
]

export default function EducationPage() {
  return (
    <>
      <HeroCompact
        title="Educational Institutions"
        subtitle="Inspiring Minds"
        description="Creating environments that inspire learning, celebrate achievement, and build school pride with wall murals, gymnasium graphics, and campus wayfinding."
        backgroundImage="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1920&q=80"
      />

      <Section>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block text-bullseye-red font-semibold text-sm tracking-wider uppercase mb-4">
              Educational Graphics Excellence
            </span>
            <h2 className="heading-md text-white mb-6">
              Building{' '}
              <span className="text-gradient-red">Pride</span>{' '}
              & Purpose
            </h2>
            <p className="text-lg text-white/60 mb-6 leading-relaxed">
              Schools are more than buildings—they&apos;re communities. Our 
              educational graphics reinforce values, celebrate achievement, 
              and create environments where students and staff thrive.
            </p>
            <p className="text-white/60 mb-8">
              From elementary schools to major universities, we understand 
              the unique needs of educational institutions. Wall murals, 
              gymnasium graphics, and wayfinding systems that build school 
              spirit and support learning.
            </p>
            <Button href="/contact" rightIcon={<ArrowRight className="w-5 h-5" />}>
              Start Your Campus Project
            </Button>
          </div>
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80"
              alt="School gymnasium with wall murals"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      <Section background="dark">
        <SectionHeader
          subtitle="Our Capabilities"
          title="Educational Graphics Solutions"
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
              Comprehensive Campus Graphics
            </h2>
            <p className="text-white/60">
              Create a cohesive visual identity that extends from the entrance 
              to the gymnasium, library, and every corridor in between. Graphics 
              that inspire students and build community.
            </p>
          </div>
        </div>
      </Section>

      <Section background="dark">
        <SectionHeader
          subtitle="Featured Projects"
          title="Educational Graphics Installations"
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
        title="Ready to Transform Your Campus?"
        description="Let's create graphics that inspire students and build lasting school pride."
      />
    </>
  )
}
