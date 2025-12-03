import { Metadata } from 'next'
import Image from 'next/image'
import { HeroCompact } from '@/components/sections/Hero'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { 
  Briefcase,
  MapPin,
  Clock,
  ArrowRight,
  Heart,
  Trophy,
  Users,
  Zap
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Careers',
  description: 'Join the Bullseye Marketing team. Build your career with North America\'s premier graphics and print management company.',
}

const openPositions = [
  {
    id: 1,
    title: 'Senior Project Manager',
    department: 'Operations',
    location: 'Toronto, ON',
    type: 'Full-time',
    description: 'Lead complex multi-location rollouts for enterprise clients.',
  },
  {
    id: 2,
    title: 'Large Format Print Operator',
    department: 'Production',
    location: 'Toronto, ON',
    type: 'Full-time',
    description: 'Operate and maintain state-of-the-art printing equipment.',
  },
  {
    id: 3,
    title: 'Installation Team Lead',
    department: 'Installation',
    location: 'GTA Region',
    type: 'Full-time',
    description: 'Lead installation crews on commercial and stadium projects.',
  },
  {
    id: 4,
    title: 'Graphic Designer',
    department: 'Creative',
    location: 'Toronto, ON (Hybrid)',
    type: 'Full-time',
    description: 'Create environmental graphics and wayfinding designs.',
  },
  {
    id: 5,
    title: 'Account Executive',
    department: 'Sales',
    location: 'Remote (Canada)',
    type: 'Full-time',
    description: 'Develop new business relationships with enterprise clients.',
  },
  {
    id: 6,
    title: 'Installer - Entry Level',
    department: 'Installation',
    location: 'Various Locations',
    type: 'Full-time',
    description: 'Join our installation team. Training provided.',
  },
]

const benefits = [
  {
    icon: Heart,
    title: 'Comprehensive Benefits',
    description: 'Health, dental, vision, and life insurance for you and your family.',
  },
  {
    icon: Trophy,
    title: 'Performance Bonuses',
    description: 'Quarterly and annual bonuses tied to individual and company success.',
  },
  {
    icon: Users,
    title: 'Team Environment',
    description: 'Collaborative culture where every voice matters.',
  },
  {
    icon: Zap,
    title: 'Growth Opportunities',
    description: 'Clear career paths and investment in professional development.',
  },
]

export default function CareersPage() {
  return (
    <>
      <HeroCompact
        title="Join Our Team"
        subtitle="Careers at Bullseye"
        description="Build your career with the industry leader. We're always looking for talented individuals who share our passion for excellence."
        backgroundImage="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&q=80"
      />

      {/* Why Bullseye */}
      <Section>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block text-bullseye-red font-semibold text-sm tracking-wider uppercase mb-4">
              Why Bullseye?
            </span>
            <h2 className="heading-md text-white mb-6">
              More Than a Job.{' '}
              <span className="text-gradient-red">A Career.</span>
            </h2>
            <p className="text-lg text-white/60 mb-6 leading-relaxed">
              At Bullseye, you&apos;ll work on projects that matter—stadium rebrands, 
              corporate headquarters, national retail rollouts. The work is 
              challenging, the standards are high, and the results are visible.
            </p>
            <p className="text-white/60 mb-8">
              We invest in our people because we know that our success depends 
              on their growth. If you&apos;re ready to push boundaries and deliver 
              excellence, we want to hear from you.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="p-6 rounded-2xl bg-white/5 border border-white/10"
              >
                <benefit.icon className="w-8 h-8 text-bullseye-red mb-4" />
                <h3 className="font-montserrat font-bold text-white mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-white/60">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Open Positions */}
      <Section background="dark">
        <SectionHeader
          subtitle="Open Positions"
          title="Current Opportunities"
          description="Find your next role at Bullseye. We're hiring across multiple departments."
          align="center"
        />
        <div className="space-y-4">
          {openPositions.map((position) => (
            <div
              key={position.id}
              className="p-6 rounded-2xl bg-jet border border-white/10 hover:border-white/20 transition-all duration-300 group"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="font-montserrat font-bold text-xl text-white mb-2 group-hover:text-bullseye-red transition-colors">
                    {position.title}
                  </h3>
                  <p className="text-white/60 text-sm mb-3">{position.description}</p>
                  <div className="flex flex-wrap items-center gap-4 text-sm">
                    <span className="flex items-center gap-1.5 text-white/50">
                      <Briefcase className="w-4 h-4" />
                      {position.department}
                    </span>
                    <span className="flex items-center gap-1.5 text-white/50">
                      <MapPin className="w-4 h-4" />
                      {position.location}
                    </span>
                    <span className="flex items-center gap-1.5 text-white/50">
                      <Clock className="w-4 h-4" />
                      {position.type}
                    </span>
                  </div>
                </div>
                <Button
                  href={`/careers/${position.id}`}
                  variant="outline"
                  size="md"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Apply Now
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Culture */}
      <Section>
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="p-8 rounded-2xl bg-white/5 border border-white/10">
            <div className="text-5xl font-montserrat font-black text-bullseye-red mb-4">
              01
            </div>
            <h3 className="font-montserrat font-bold text-xl text-white mb-3">
              Excellence is Non-Negotiable
            </h3>
            <p className="text-white/60">
              We hire people who can&apos;t sleep knowing something could have 
              been done better. Good enough isn&apos;t good enough.
            </p>
          </div>
          <div className="p-8 rounded-2xl bg-white/5 border border-white/10">
            <div className="text-5xl font-montserrat font-black text-bullseye-red mb-4">
              02
            </div>
            <h3 className="font-montserrat font-bold text-xl text-white mb-3">
              Ownership Mentality
            </h3>
            <p className="text-white/60">
              Every project is your project. Take responsibility, solve problems, 
              and deliver results as if your name is on the building.
            </p>
          </div>
          <div className="p-8 rounded-2xl bg-white/5 border border-white/10">
            <div className="text-5xl font-montserrat font-black text-bullseye-red mb-4">
              03
            </div>
            <h3 className="font-montserrat font-bold text-xl text-white mb-3">
              Continuous Growth
            </h3>
            <p className="text-white/60">
              The industry evolves. So do we. We invest in our team&apos;s 
              development and celebrate those who push boundaries.
            </p>
          </div>
        </div>
      </Section>

      {/* General Application */}
      <Section background="dark">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="heading-lg text-white mb-6">
            Don&apos;t See Your Role?
          </h2>
          <p className="text-lg text-white/60 mb-8">
            We&apos;re always looking for talented people. Send us your resume 
            and tell us how you can contribute to the Bullseye team.
          </p>
          <Button
            href="mailto:careers@bullseyemarketing.com"
            size="xl"
            rightIcon={<ArrowRight className="w-5 h-5" />}
          >
            Submit General Application
          </Button>
        </div>
      </Section>
    </>
  )
}

