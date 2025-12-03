'use client'

import { ReactNode } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { fadeInUp, cardHover } from '@/lib/animations'

interface CardProps {
  children: ReactNode
  className?: string
  href?: string
  animate?: boolean
  hover?: boolean
  glass?: boolean
}

export function Card({
  children,
  className,
  href,
  animate = true,
  hover = true,
  glass = false,
}: CardProps) {
  const Wrapper = animate ? motion.div : 'div'
  const animateProps = animate ? { variants: fadeInUp } : {}
  const hoverProps = hover
    ? { initial: 'rest', whileHover: 'hover', variants: cardHover }
    : {}

  const cardContent = (
    <Wrapper
      className={cn(
        'relative rounded-2xl overflow-hidden transition-all duration-500',
        glass && 'glass-card',
        !glass && 'bg-jet-50 border border-white/5',
        hover && 'hover:border-white/10 hover:shadow-2xl',
        className
      )}
      {...animateProps}
      {...hoverProps}
    >
      {children}
    </Wrapper>
  )

  if (href) {
    return (
      <Link href={href} className="block">
        {cardContent}
      </Link>
    )
  }

  return cardContent
}

interface PortfolioCardProps {
  title: string
  subtitle: string
  description: string
  image: string
  href: string
  color?: string
  className?: string
  featured?: boolean
}

export function PortfolioCard({
  title,
  subtitle,
  description,
  image,
  href,
  color = 'from-bullseye-red to-bullseye-red-dark',
  className,
  featured = false,
}: PortfolioCardProps) {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      className={cn(featured && 'md:col-span-2 md:row-span-2', className)}
    >
      <Link href={href} className="group block relative h-full">
        <div
          className={cn(
            'relative overflow-hidden rounded-2xl h-full',
            featured ? 'min-h-[500px]' : 'min-h-[300px]'
          )}
        >
          {/* Background Image */}
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />

          {/* Gradient Overlay */}
          <div
            className={cn(
              'absolute inset-0 bg-gradient-to-t opacity-90 group-hover:opacity-80 transition-opacity duration-500',
              color
            )}
          />

          {/* Content */}
          <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
            <span className="text-white/80 text-sm font-medium mb-2">
              {subtitle}
            </span>
            <h3
              className={cn(
                'font-montserrat font-bold text-white mb-3',
                featured ? 'text-3xl md:text-4xl' : 'text-xl md:text-2xl'
              )}
            >
              {title}
            </h3>
            <p
              className={cn(
                'text-white/70 mb-4',
                featured ? 'text-base md:text-lg' : 'text-sm',
                'line-clamp-2'
              )}
            >
              {description}
            </p>

            {/* Arrow */}
            <div className="flex items-center gap-2 text-white font-semibold text-sm">
              <span>Explore</span>
              <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
            </div>
          </div>

          {/* Border Glow on Hover */}
          <div className="absolute inset-0 rounded-2xl border border-white/0 group-hover:border-white/20 transition-colors duration-500" />
        </div>
      </Link>
    </motion.div>
  )
}

interface TeamCardProps {
  name: string
  role: string
  bio: string
  image: string
  linkedin?: string
  email?: string
}

export function TeamCard({ name, role, bio, image, linkedin, email }: TeamCardProps) {
  return (
    <motion.div
      variants={fadeInUp}
      className="group"
    >
      <div className="relative overflow-hidden rounded-2xl bg-jet-50 border border-white/5 hover:border-white/10 transition-all duration-500">
        {/* Image */}
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-jet via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="font-montserrat font-bold text-xl text-white mb-1">
            {name}
          </h3>
          <p className="text-bullseye-red font-medium text-sm mb-3">{role}</p>
          <p className="text-white/60 text-sm leading-relaxed mb-4">{bio}</p>

          {/* Links */}
          <div className="flex items-center gap-3">
            {linkedin && (
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/40 hover:text-white transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            )}
            {email && (
              <a
                href={`mailto:${email}`}
                className="text-white/40 hover:text-white transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

interface StatCardProps {
  value: string
  label: string
  suffix?: string
  className?: string
}

export function StatCard({ value, label, suffix = '', className }: StatCardProps) {
  return (
    <motion.div
      variants={fadeInUp}
      className={cn(
        'text-center p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-bullseye-red/30 transition-all duration-500',
        className
      )}
    >
      <div className="font-montserrat font-black text-5xl md:text-6xl text-white mb-2">
        {value}
        <span className="text-bullseye-red">{suffix}</span>
      </div>
      <div className="text-white/60 text-sm uppercase tracking-wider">
        {label}
      </div>
    </motion.div>
  )
}

