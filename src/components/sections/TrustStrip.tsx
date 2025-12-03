'use client'

import { motion } from 'framer-motion'
import { Marquee, PartnerLogo } from '@/components/ui/Marquee'
import { partners } from '@/lib/constants'

export function TrustStrip() {
  return (
    <section className="py-16 md:py-20 border-y border-white/5 bg-jet-50/50">
      <div className="container-wide mb-8">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-sm text-white/40 uppercase tracking-widest"
        >
          Trusted by Industry Leaders
        </motion.p>
      </div>

      <Marquee speed="slow" pauseOnHover>
        {partners.map((partner) => (
          <PartnerLogo 
            key={partner.name} 
            name={partner.name} 
            color={partner.color}
          />
        ))}
      </Marquee>
    </section>
  )
}
