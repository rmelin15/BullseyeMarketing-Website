import { Metadata } from 'next'
import { HeroCompact } from '@/components/sections/Hero'
import { CTASection } from '@/components/sections/CTASection'
import { Section, SectionHeader } from '@/components/ui/Section'
import { TeamCard } from '@/components/ui/Card'
import { teamMembers } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Our Team',
  description: 'Meet the leadership team behind Bullseye Marketing. Decades of combined experience in graphics, print management, and visual communications.',
}

export default function TeamPage() {
  return (
    <>
      <HeroCompact
        title="Our Team"
        subtitle="Meet the Experts"
        description="Industry veterans with decades of combined experience. These are the people who make the impossible happen."
        backgroundImage="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&q=80"
      />

      {/* Leadership */}
      <Section>
        <SectionHeader
          subtitle="Leadership"
          title="Executive Team"
          description="The strategic minds driving Bullseye's continued growth and innovation."
          align="center"
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member) => (
            <TeamCard
              key={member.id}
              name={member.name}
              role={member.role}
              bio={member.bio}
              image={member.image}
              linkedin={member.linkedin}
              email={member.email}
            />
          ))}
        </div>
      </Section>

      {/* Join the Team */}
      <Section background="dark">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block text-bullseye-red font-semibold text-sm tracking-wider uppercase mb-4">
            Join Us
          </span>
          <h2 className="heading-lg text-white mb-6">
            Build Your Career at Bullseye
          </h2>
          <p className="text-lg text-white/60 mb-8">
            We&apos;re always looking for talented individuals who share our 
            passion for excellence. From designers to installers, project 
            managers to production specialists—there&apos;s a place for you here.
          </p>
          <a
            href="/careers"
            className="btn-primary inline-flex items-center gap-2"
          >
            View Open Positions
          </a>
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

      <CTASection
        title="Want to Learn More?"
        description="Get in touch with our team to discuss your project or career opportunities."
        primaryButtonText="Contact Us"
        primaryButtonHref="/contact"
        secondaryButtonText="View Careers"
        secondaryButtonHref="/careers"
        showPhone={false}
      />
    </>
  )
}

