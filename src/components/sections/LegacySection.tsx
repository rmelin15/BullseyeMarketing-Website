'use client'

import { motion } from 'framer-motion'
import { Section, SectionHeader } from '@/components/ui/Section'
import { StatsGrid } from '@/components/ui/AnimatedCounter'
import { fadeInUp } from '@/lib/animations'

const stats = [
  { value: 30, label: 'Years of Excellence', suffix: '+' },
  { value: 10000, label: 'Projects Completed', suffix: '+' },
  { value: 500, label: 'Enterprise Clients', suffix: '+' },
  { value: 100, label: 'Client Satisfaction', suffix: '%' },
]

export function LegacySection() {
  return (
    <Section background="dark">
      <SectionHeader
        subtitle="Our Legacy"
        title="3 Decades of Mastery"
        description="Since 1994, we've been transforming spaces and building visual identities for the world's most demanding brands."
        align="center"
      />

      <StatsGrid stats={stats} />

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mt-16 text-center"
      >
        <p className="text-lg text-white/40 italic">
          &ldquo;We don&apos;t babysit. We execute.&rdquo;
        </p>
      </motion.div>
    </Section>
  )
}

