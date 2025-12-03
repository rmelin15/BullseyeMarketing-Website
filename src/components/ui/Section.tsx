'use client'

import { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { fadeInUp, staggerContainer, viewportSettings } from '@/lib/animations'

interface SectionProps {
  children: ReactNode
  className?: string
  containerClassName?: string
  id?: string
  as?: 'section' | 'div' | 'article'
  container?: 'default' | 'wide' | 'narrow' | 'full'
  animate?: boolean
  background?: 'default' | 'dark' | 'gradient' | 'transparent'
  padding?: 'default' | 'small' | 'large' | 'none'
}

export function Section({
  children,
  className,
  containerClassName,
  id,
  as: Component = 'section',
  container = 'default',
  animate = true,
  background = 'default',
  padding = 'default',
}: SectionProps) {
  const containerClasses = {
    default: 'container-custom',
    wide: 'container-wide',
    narrow: 'max-w-4xl mx-auto px-4 sm:px-6 lg:px-8',
    full: 'w-full',
  }

  const backgroundClasses = {
    default: 'bg-jet',
    dark: 'bg-jet-50',
    gradient: 'bg-gradient-to-b from-jet to-jet-50',
    transparent: 'bg-transparent',
  }

  const paddingClasses = {
    default: 'py-24 md:py-32 lg:py-40',
    small: 'py-16 md:py-20 lg:py-24',
    large: 'py-32 md:py-40 lg:py-52',
    none: '',
  }

  const Wrapper = animate ? motion.div : 'div'
  const wrapperProps = animate
    ? {
        variants: staggerContainer,
        initial: 'hidden',
        whileInView: 'visible',
        viewport: viewportSettings,
      }
    : {}

  return (
    <Component
      id={id}
      className={cn(
        backgroundClasses[background],
        paddingClasses[padding],
        className
      )}
    >
      <Wrapper
        className={cn(containerClasses[container], containerClassName)}
        {...wrapperProps}
      >
        {children}
      </Wrapper>
    </Component>
  )
}

interface SectionHeaderProps {
  title: string
  subtitle?: string
  description?: string
  align?: 'left' | 'center' | 'right'
  className?: string
  animate?: boolean
}

export function SectionHeader({
  title,
  subtitle,
  description,
  align = 'center',
  className,
  animate = true,
}: SectionHeaderProps) {
  const alignClasses = {
    left: 'text-left',
    center: 'text-center mx-auto',
    right: 'text-right ml-auto',
  }

  const Wrapper = animate ? motion.div : 'div'
  const wrapperProps = animate ? { variants: fadeInUp } : {}

  return (
    <Wrapper
      className={cn('max-w-3xl mb-16', alignClasses[align], className)}
      {...wrapperProps}
    >
      {subtitle && (
        <span className="inline-block text-bullseye-red font-semibold text-sm tracking-wider uppercase mb-4">
          {subtitle}
        </span>
      )}
      <h2 className="heading-lg text-white mb-4">{title}</h2>
      {description && (
        <p className="text-lg text-white/60 leading-relaxed">{description}</p>
      )}
    </Wrapper>
  )
}

