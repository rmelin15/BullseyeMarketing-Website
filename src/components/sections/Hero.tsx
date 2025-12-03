'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Play, Target } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80"
          alt="Modern corporate office"
          fill
          priority
          className="object-cover"
        />
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-jet/95 via-jet/80 to-jet" />
        <div className="absolute inset-0 bg-gradient-to-r from-jet/90 via-transparent to-jet/90" />
      </motion.div>

      {/* Decorative Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Large Bullseye Background */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.03 }}
          transition={{ duration: 2, ease: 'easeOut' }}
          className="absolute -right-40 top-1/2 -translate-y-1/2 w-[1000px] h-[1000px]"
        >
          <div className="relative w-full h-full">
            <div className="absolute inset-0 rounded-full border-[80px] border-white" />
            <div className="absolute inset-[160px] rounded-full border-[60px] border-white" />
            <div className="absolute inset-[280px] rounded-full border-[40px] border-white" />
            <div className="absolute inset-[360px] rounded-full bg-white" />
          </div>
        </motion.div>

        {/* Floating Grid */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '100px 100px'
        }} />
      </div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 container-wide text-center pt-24 md:pt-32"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-3 px-5 py-2 bg-white/5 backdrop-blur-sm rounded-full border border-white/10 mb-8"
        >
          <div className="w-2 h-2 bg-bullseye-red rounded-full animate-pulse" />
          <span className="text-sm font-medium text-white/70">
            30 Years of Visual Excellence
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="heading-xl text-white mb-6"
        >
          <span className="block">30 Years of Vision.</span>
          <span className="block mt-2">
            A Future of{' '}
            <span className="text-gradient-red">Innovation</span>.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl text-white/60 max-w-3xl mx-auto mb-12 leading-relaxed"
        >
          From parking garages to stadiums, we build the visual infrastructure 
          of the world&apos;s biggest brands.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            href="/contact"
            size="xl"
            rightIcon={<ArrowRight className="w-5 h-5" />}
          >
            Start Your Project
          </Button>
          <Button
            href="/portfolio"
            variant="secondary"
            size="xl"
            leftIcon={<Play className="w-5 h-5" />}
          >
            View Our Work
          </Button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-white/40"
          >
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <div className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Corner Accent */}
      <div className="absolute top-0 right-0 w-64 h-64 opacity-20">
        <div className="absolute top-8 right-8 w-full h-full border-t-2 border-r-2 border-bullseye-red" />
      </div>
      <div className="absolute bottom-0 left-0 w-64 h-64 opacity-20">
        <div className="absolute bottom-8 left-8 w-full h-full border-b-2 border-l-2 border-bullseye-red" />
      </div>
    </div>
  )
}

export function HeroCompact({
  title,
  subtitle,
  description,
  backgroundImage,
}: {
  title: string
  subtitle?: string
  description?: string
  backgroundImage?: string
}) {
  return (
    <section className="relative py-32 md:py-40 overflow-hidden">
      {/* Background */}
      {backgroundImage && (
        <div className="absolute inset-0">
          <Image
            src={backgroundImage}
            alt=""
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-jet/95 via-jet/90 to-jet" />
        </div>
      )}

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }} />

      <div className="container-wide relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl"
        >
          {subtitle && (
            <span className="inline-block text-bullseye-red font-semibold text-sm tracking-wider uppercase mb-4">
              {subtitle}
            </span>
          )}
          <h1 className="heading-xl text-white mb-6">{title}</h1>
          {description && (
            <p className="text-xl text-white/60 leading-relaxed max-w-2xl">
              {description}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  )
}

