'use client'

import { motion } from 'framer-motion'
import { 
  Palette, 
  Printer, 
  Wrench, 
  ClipboardList, 
  Monitor, 
  Box,
  ArrowRight
} from 'lucide-react'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { fadeInUp, staggerContainer } from '@/lib/animations'
import { services } from '@/lib/constants'
import { cn } from '@/lib/utils'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Palette,
  Printer,
  Wrench,
  ClipboardList,
  Monitor,
  Box,
}

export function ServicesPreview() {
  return (
    <Section background="default">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Column - Content */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.span
            variants={fadeInUp}
            className="inline-block text-bullseye-red font-semibold text-sm tracking-wider uppercase mb-4"
          >
            What We Do
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            className="heading-lg text-white mb-6"
          >
            Full-Service Graphics{' '}
            <span className="text-gradient-red">& Print Management</span>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-lg text-white/60 mb-8 leading-relaxed"
          >
            From concept to installation, we handle every aspect of your visual 
            program. Our integrated approach means single-point accountability 
            and flawless execution at any scale.
          </motion.p>
          <motion.div variants={fadeInUp}>
            <Button
              href="/services"
              variant="primary"
              rightIcon={<ArrowRight className="w-5 h-5" />}
            >
              Explore All Services
            </Button>
          </motion.div>
        </motion.div>

        {/* Right Column - Services Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 gap-4"
        >
          {services.map((service, index) => {
            const Icon = iconMap[service.icon]
            return (
              <motion.div
                key={service.id}
                variants={fadeInUp}
                className={cn(
                  'group p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/5 hover:border-white/10 transition-all duration-500',
                  index === 0 && 'col-span-2'
                )}
              >
                <div className="w-12 h-12 rounded-xl bg-bullseye-red/10 flex items-center justify-center mb-4 group-hover:bg-bullseye-red/20 transition-colors duration-300">
                  {Icon && <Icon className="w-6 h-6 text-bullseye-red" />}
                </div>
                <h3 className="font-montserrat font-bold text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-white/50">{service.description}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </Section>
  )
}

