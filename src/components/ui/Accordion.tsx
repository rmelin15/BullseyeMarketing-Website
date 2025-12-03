'use client'

import { ReactNode, createContext, useContext, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

interface AccordionContextType {
  openItems: string[]
  toggle: (id: string) => void
  allowMultiple: boolean
}

const AccordionContext = createContext<AccordionContextType | null>(null)

interface AccordionProps {
  children: ReactNode
  className?: string
  allowMultiple?: boolean
  defaultOpen?: string[]
}

export function Accordion({
  children,
  className,
  allowMultiple = false,
  defaultOpen = [],
}: AccordionProps) {
  const [openItems, setOpenItems] = useState<string[]>(defaultOpen)

  const toggle = (id: string) => {
    setOpenItems((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id)
      }
      if (allowMultiple) {
        return [...prev, id]
      }
      return [id]
    })
  }

  return (
    <AccordionContext.Provider value={{ openItems, toggle, allowMultiple }}>
      <div className={cn('space-y-3', className)}>{children}</div>
    </AccordionContext.Provider>
  )
}

interface AccordionItemProps {
  id: string
  children: ReactNode
  className?: string
}

export function AccordionItem({ id, children, className }: AccordionItemProps) {
  const context = useContext(AccordionContext)
  if (!context) throw new Error('AccordionItem must be used within Accordion')

  const isOpen = context.openItems.includes(id)

  return (
    <div
      className={cn(
        'rounded-xl border transition-colors duration-300',
        isOpen ? 'border-white/20 bg-white/5' : 'border-white/10 bg-transparent',
        className
      )}
    >
      {children}
    </div>
  )
}

interface AccordionTriggerProps {
  id: string
  children: ReactNode
  className?: string
}

export function AccordionTrigger({
  id,
  children,
  className,
}: AccordionTriggerProps) {
  const context = useContext(AccordionContext)
  if (!context) throw new Error('AccordionTrigger must be used within Accordion')

  const isOpen = context.openItems.includes(id)

  return (
    <button
      onClick={() => context.toggle(id)}
      className={cn(
        'flex items-center justify-between w-full px-6 py-5 text-left font-semibold text-white transition-colors duration-200',
        'hover:text-white/90',
        className
      )}
    >
      <span>{children}</span>
      <ChevronDown
        className={cn(
          'w-5 h-5 text-white/60 transition-transform duration-300',
          isOpen && 'rotate-180'
        )}
      />
    </button>
  )
}

interface AccordionContentProps {
  id: string
  children: ReactNode
  className?: string
}

export function AccordionContent({
  id,
  children,
  className,
}: AccordionContentProps) {
  const context = useContext(AccordionContext)
  if (!context) throw new Error('AccordionContent must be used within Accordion')

  const isOpen = context.openItems.includes(id)

  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <div className={cn('px-6 pb-5 text-white/60', className)}>
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

