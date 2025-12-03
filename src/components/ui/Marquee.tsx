'use client'

import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface MarqueeProps {
  children: ReactNode
  className?: string
  speed?: 'slow' | 'normal' | 'fast'
  direction?: 'left' | 'right'
  pauseOnHover?: boolean
}

export function Marquee({
  children,
  className,
  speed = 'normal',
  direction = 'left',
  pauseOnHover = true,
}: MarqueeProps) {
  const speedClass = {
    slow: 'animate-[marquee_60s_linear_infinite]',
    normal: 'animate-[marquee_30s_linear_infinite]',
    fast: 'animate-[marquee_15s_linear_infinite]',
  }

  return (
    <div
      className={cn(
        'relative flex overflow-hidden',
        pauseOnHover && 'group',
        className
      )}
    >
      <div
        className={cn(
          'flex shrink-0 gap-8 md:gap-16',
          speedClass[speed],
          direction === 'right' && 'animate-direction-reverse',
          pauseOnHover && 'group-hover:[animation-play-state:paused]'
        )}
      >
        {children}
      </div>
      <div
        className={cn(
          'flex shrink-0 gap-8 md:gap-16',
          speedClass[speed],
          direction === 'right' && 'animate-direction-reverse',
          pauseOnHover && 'group-hover:[animation-play-state:paused]'
        )}
        aria-hidden="true"
      >
        {children}
      </div>
    </div>
  )
}

interface PartnerLogoProps {
  name: string
  color?: string
  className?: string
}

export function PartnerLogo({ name, color = '#ffffff', className }: PartnerLogoProps) {
  return (
    <div
      className={cn(
        'flex items-center justify-center px-8 py-4 min-w-[180px] bg-white/5 rounded-xl border border-white/5 hover:border-white/10 transition-colors duration-300',
        className
      )}
    >
      <div className="flex items-center gap-3">
        {/* Logo Icon Placeholder */}
        <div 
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: `${color}20` }}
        >
          <span 
            className="font-bold text-sm"
            style={{ color: color }}
          >
            {name.charAt(0)}
          </span>
        </div>
        <span className="text-white/70 font-semibold text-sm whitespace-nowrap">
          {name}
        </span>
      </div>
    </div>
  )
}
