'use client'

import { ReactNode, forwardRef } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Loader2 } from 'lucide-react'

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'link'
type ButtonSize = 'sm' | 'md' | 'lg' | 'xl'

interface ButtonProps {
  variant?: ButtonVariant
  size?: ButtonSize
  isLoading?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  fullWidth?: boolean
  children: ReactNode
  className?: string
  disabled?: boolean
  href?: string
  target?: string
  rel?: string
  type?: 'button' | 'submit' | 'reset'
  onClick?: () => void
  'aria-label'?: string
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-bullseye-red text-white hover:bg-bullseye-red-dark hover:shadow-red-glow focus:ring-bullseye-red',
  secondary: 'bg-white/10 text-white border border-white/20 hover:bg-white/20 hover:border-white/30 focus:ring-white/50',
  outline: 'bg-transparent text-bullseye-red border-2 border-bullseye-red hover:bg-bullseye-red hover:text-white focus:ring-bullseye-red',
  ghost: 'bg-transparent text-white/80 hover:bg-white/10 hover:text-white focus:ring-white/30',
  link: 'bg-transparent text-bullseye-red hover:text-bullseye-red-light underline-offset-4 hover:underline p-0',
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-xs gap-1.5',
  md: 'px-6 py-3 text-sm gap-2',
  lg: 'px-8 py-4 text-sm gap-2',
  xl: 'px-10 py-5 text-base gap-3',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = 'primary',
      size = 'lg',
      isLoading = false,
      leftIcon,
      rightIcon,
      fullWidth = false,
      children,
      className,
      disabled,
      href,
      target,
      rel,
      type = 'button',
      onClick,
      'aria-label': ariaLabel,
    },
    ref
  ) {
    const baseStyles = cn(
      'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300',
      'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-jet',
      'active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100',
      variantStyles[variant],
      variant !== 'link' && sizeStyles[size],
      fullWidth && 'w-full',
      className
    )

    const content = (
      <>
        {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
        {!isLoading && leftIcon}
        <span>{children}</span>
        {!isLoading && rightIcon}
      </>
    )

    if (href) {
      if (href.startsWith('http') || href.startsWith('mailto') || href.startsWith('tel')) {
        return (
          <a
            href={href}
            target={target}
            rel={rel || (target === '_blank' ? 'noopener noreferrer' : undefined)}
            className={baseStyles}
            aria-label={ariaLabel}
          >
            {content}
          </a>
        )
      }

      return (
        <Link href={href} className={baseStyles} aria-label={ariaLabel}>
          {content}
        </Link>
      )
    }

    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: disabled || isLoading ? 1 : 0.95 }}
        className={baseStyles}
        disabled={disabled || isLoading}
        type={type}
        onClick={onClick}
        aria-label={ariaLabel}
      >
        {content}
      </motion.button>
    )
  }
)
