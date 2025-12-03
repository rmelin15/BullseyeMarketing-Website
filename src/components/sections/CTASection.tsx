'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Phone } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { fadeInUp } from '@/lib/animations'

interface CTASectionProps {
  title?: string
  description?: string
  primaryButtonText?: string
  primaryButtonHref?: string
  secondaryButtonText?: string
  secondaryButtonHref?: string
  showPhone?: boolean
}

export function CTASection({
  title = "Ready to Transform Your Space?",
  description = "Let's discuss your project. Our team of experts is ready to bring your vision to life with precision and scale.",
  primaryButtonText = "Get a Quote",
  primaryButtonHref = "/contact",
  secondaryButtonText = "Call Us Now",
  secondaryButtonHref = "tel:+14165550123",
  showPhone = true,
}: CTASectionProps) {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-bullseye-red via-bullseye-red-dark to-jet-50" />
      
      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }} />

      <div className="container-wide relative">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <motion.h2
            variants={fadeInUp}
            className="heading-lg text-white mb-6"
          >
            {title}
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-xl text-white/80 mb-10"
          >
            {description}
          </motion.p>
          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button
              href={primaryButtonHref}
              variant="secondary"
              size="xl"
              rightIcon={<ArrowRight className="w-5 h-5" />}
              className="bg-white text-bullseye-red hover:bg-white/90 border-0"
            >
              {primaryButtonText}
            </Button>
            {showPhone && (
              <Button
                href={secondaryButtonHref}
                variant="outline"
                size="xl"
                leftIcon={<Phone className="w-5 h-5" />}
                className="border-white text-white hover:bg-white hover:text-bullseye-red"
              >
                {secondaryButtonText}
              </Button>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

