'use client'

import { motion } from 'framer-motion'
import { Section, SectionHeader } from '@/components/ui/Section'
import { PortfolioCard } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { portfolioCategories } from '@/lib/constants'
import { staggerContainer, fadeInUp } from '@/lib/animations'
import { ArrowRight } from 'lucide-react'

interface PortfolioGridProps {
  showHeader?: boolean
  limit?: number
  showViewAll?: boolean
}

export function PortfolioGrid({
  showHeader = true,
  limit,
  showViewAll = true,
}: PortfolioGridProps) {
  const categories = limit
    ? portfolioCategories.slice(0, limit)
    : portfolioCategories

  return (
    <Section>
      {showHeader && (
        <SectionHeader
          subtitle="Our Portfolio"
          title="Industries We Transform"
          description="From intimate corporate offices to massive sports stadiums, we deliver precision graphics at any scale."
          align="center"
        />
      )}

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {categories.map((category, index) => (
          <PortfolioCard
            key={category.id}
            title={category.title}
            subtitle={category.subtitle}
            description={category.description}
            image={category.image}
            href={category.href}
            color={category.color}
            featured={index === 0}
          />
        ))}
      </motion.div>

      {showViewAll && (
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Button
            href="/portfolio"
            variant="outline"
            size="lg"
            rightIcon={<ArrowRight className="w-5 h-5" />}
          >
            View All Portfolio
          </Button>
        </motion.div>
      )}
    </Section>
  )
}

