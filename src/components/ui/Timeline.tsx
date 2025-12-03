'use client'

import { motion } from 'framer-motion'
import { fadeInUp, staggerContainer } from '@/lib/animations'
import { cn } from '@/lib/utils'

interface TimelineItem {
  year: string
  title: string
  description: string
}

interface TimelineProps {
  items: TimelineItem[]
  className?: string
}

export function Timeline({ items, className }: TimelineProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      className={cn('relative', className)}
    >
      {/* Vertical Line */}
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-bullseye-red via-white/20 to-transparent md:-translate-x-px" />

      {items.map((item, index) => (
        <motion.div
          key={item.year}
          variants={fadeInUp}
          className={cn(
            'relative flex items-start gap-8 mb-12 last:mb-0',
            index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
          )}
        >
          {/* Year Badge */}
          <div
            className={cn(
              'absolute left-0 md:left-1/2 md:-translate-x-1/2 z-10',
              'w-8 h-8 flex items-center justify-center',
              'bg-bullseye-red rounded-full',
              'ring-4 ring-jet'
            )}
          >
            <div className="w-2 h-2 bg-white rounded-full" />
          </div>

          {/* Content */}
          <div
            className={cn(
              'ml-16 md:ml-0 md:w-[calc(50%-2rem)]',
              index % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8 md:text-left'
            )}
          >
            <div className="inline-block px-4 py-1 bg-bullseye-red/20 rounded-full mb-3">
              <span className="text-bullseye-red font-bold text-sm">
                {item.year}
              </span>
            </div>
            <h3 className="font-montserrat font-bold text-xl text-white mb-2">
              {item.title}
            </h3>
            <p className="text-white/60 leading-relaxed">{item.description}</p>
          </div>
        </motion.div>
      ))}
    </motion.div>
  )
}

