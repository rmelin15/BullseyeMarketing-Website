import { Metadata } from 'next'
import Image from 'next/image'
import { HeroCompact } from '@/components/sections/Hero'
import { CTASection } from '@/components/sections/CTASection'
import { Section, SectionHeader } from '@/components/ui/Section'
import { BeforeAfterSlider } from '@/components/ui/BeforeAfterSlider'
import { Button } from '@/components/ui/Button'
import { 
  PaintBucket, 
  Signpost, 
  Monitor, 
  Shield, 
  CheckCircle,
  ArrowRight,
  Download
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Parking & Transit Infrastructure Graphics',
  description: 'Complete parking garage graphics including wayfinding systems, pillar wraps, directional signage, safety zoning, and full environment transformations.',
}

const services = [
  {
    icon: PaintBucket,
    title: 'Complete Environment Graphics',
    description: 'Transform dark, uninviting parking structures with vibrant wall murals, pillar wraps, and branded color schemes.',
  },
  {
    icon: Signpost,
    title: 'Wayfinding & Directional Signage',
    description: 'Intuitive directional graphics, level markers, color-coded zones, and clear navigation systems that guide drivers effortlessly.',
  },
  {
    icon: Shield,
    title: 'Safety & Zoning Graphics',
    description: 'High-visibility floor graphics, pedestrian walkway markings, clearance indicators, and hazard zone identification.',
  },
  {
    icon: Monitor,
    title: 'Digital Signage Integration',
    description: 'Dynamic digital displays for real-time parking availability, directions, and emergency communications.',
  },
]

const features = [
  'Elevator bay wall murals and dimensional lettering',
  'Column and pillar wrap graphics',
  'Ceiling-mounted directional signage',
  'Anti-slip floor graphics and decals',
  'Emergency exit and fire lane markings',
  'ADA-compliant signage packages',
  'Vehicle clearance height indicators',
  'Speed limit and traffic flow graphics',
  'Stairwell and entrance branding',
  'Payment kiosk surrounds and graphics',
]

const projects = [
  {
    title: 'Downtown Commercial Parking Complex',
    location: 'Toronto, ON',
    scope: 'Complete wayfinding system and pillar wraps across 8 levels',
    image: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=800&q=80',
  },
  {
    title: 'Airport Long-Term Parking Facility',
    location: 'Major International Airport',
    scope: 'Color-coded zone system with large-format directional graphics',
    image: 'https://images.unsplash.com/photo-1545179605-1296651e9d43?w=800&q=80',
  },
  {
    title: 'Hospital Campus Parking Structure',
    location: 'Healthcare Campus',
    scope: 'Calming graphics with clear wayfinding to building entrances',
    image: 'https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?w=800&q=80',
  },
]

export default function ParkingPage() {
  return (
    <>
      <HeroCompact
        title="Parking & Transit Infrastructure"
        subtitle="More Than Just Signs"
        description="Complete parking environment transformations. We turn dark, confusing structures into bright, intuitive, and fully branded spaces with professional graphics and wayfinding systems."
        backgroundImage="https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=1920&q=80"
      />

      {/* Overview Section */}
      <Section>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block text-bullseye-red font-semibold text-sm tracking-wider uppercase mb-4">
              The Full Garage Graphics Package
            </span>
            <h2 className="heading-md text-white mb-6">
              Transform Any Parking Facility Into a{' '}
              <span className="text-gradient-red">Branded Asset</span>
            </h2>
            <p className="text-lg text-white/60 mb-6 leading-relaxed">
              We don&apos;t just install signs—we reimagine entire parking experiences. 
              Our comprehensive approach includes wall murals, pillar wraps, floor graphics, 
              wayfinding systems, and safety zoning that transforms dark concrete structures 
              into welcoming, easy-to-navigate environments.
            </p>
            <p className="text-white/60 mb-8">
              Whether you&apos;re managing a hospital campus, commercial property, airport, 
              or municipal parking authority, we have the scale and expertise to deliver 
              large-format graphics that make an impact.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button href="/contact" rightIcon={<ArrowRight className="w-5 h-5" />}>
                Request a Consultation
              </Button>
              <Button variant="outline" leftIcon={<Download className="w-5 h-5" />}>
                View Capabilities
              </Button>
            </div>
          </div>
          <div className="relative">
            <BeforeAfterSlider
              beforeImage="https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?w=800&q=80"
              afterImage="https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=800&q=80"
              beforeLabel="Before"
              afterLabel="After"
            />
          </div>
        </div>
      </Section>

      {/* Services Grid */}
      <Section background="dark">
        <SectionHeader
          subtitle="Our Capabilities"
          title="Complete Parking Graphics Solutions"
          description="Every element working together to create a seamless parking experience through strategic visual communication."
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

      {/* Features List */}
      <Section>
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="heading-md text-white mb-8">
              What&apos;s Included in Our Parking Graphics
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature) => (
                <div key={feature} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-bullseye-red flex-shrink-0 mt-0.5" />
                  <span className="text-white/80">{feature}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-video rounded-2xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1545179605-1296651e9d43?w=800&q=80"
              alt="Parking garage graphics and wayfinding"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      {/* Featured Projects */}
      <Section background="dark">
        <SectionHeader
          subtitle="Featured Projects"
          title="Recent Parking Graphics Installations"
          align="center"
        />
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group rounded-2xl overflow-hidden bg-jet border border-white/10 hover:border-white/20 transition-all duration-500"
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
                <p className="text-sm text-white/60 mb-2">{project.location}</p>
                <p className="text-sm text-bullseye-red">{project.scope}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <CTASection
        title="Ready to Transform Your Parking Facility?"
        description="Get a custom proposal for your parking infrastructure graphics project. We'll assess your space and provide detailed recommendations."
      />
    </>
  )
}
