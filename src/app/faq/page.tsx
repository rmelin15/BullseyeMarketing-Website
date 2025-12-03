import { Metadata } from 'next'
import { HeroCompact } from '@/components/sections/Hero'
import { CTASection } from '@/components/sections/CTASection'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/Accordion'
import { faqItems } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Frequently asked questions about Bullseye Marketing\'s services, processes, and capabilities.',
}

const additionalFaqs = [
  {
    question: 'What is your minimum project size?',
    answer: 'We work on projects of all sizes, from single-location installations to enterprise-wide rollouts. While we have no strict minimum, our sweet spot is projects starting at $10,000 where we can demonstrate the full value of our capabilities.',
  },
  {
    question: 'How do you handle rush projects?',
    answer: 'We maintain 24/7 production capabilities for urgent projects. Rush fees apply based on timeline compression, but we\'ve never missed a deadline—even with 48-hour turnarounds on stadium projects.',
  },
  {
    question: 'Do you provide design services or just production?',
    answer: 'We offer full-service capabilities from initial concept through installation. Our in-house design team specializes in environmental graphics, wayfinding systems, and brand applications. We also work seamlessly with your existing design agency if you prefer.',
  },
  {
    question: 'What warranty do you offer on installations?',
    answer: 'Installation workmanship is warranted for one year. Material warranties vary by product—indoor vinyl typically carries 3-5 year warranties, outdoor materials 5-7 years, and premium materials up to 10 years. All warranties are backed by our commitment to make it right.',
  },
  {
    question: 'Can you manage multi-location rollouts?',
    answer: 'Absolutely—this is where we excel. We\'ve managed rollouts across hundreds of locations simultaneously. Our project management platform provides real-time visibility into every site, and our nationwide installation network ensures consistent quality everywhere.',
  },
  {
    question: 'How do you ensure brand consistency across locations?',
    answer: 'We implement strict quality control processes including color matching protocols, material specifications, and installation standards. Every project uses the same approved materials and follows documented procedures, regardless of location.',
  },
]

const allFaqs = [...faqItems, ...additionalFaqs]

export default function FAQPage() {
  return (
    <>
      <HeroCompact
        title="FAQ"
        subtitle="Frequently Asked Questions"
        description="Everything you need to know about working with Bullseye Marketing. Can't find your answer? Contact us directly."
      />

      <Section>
        <div className="max-w-4xl mx-auto">
          <Accordion allowMultiple>
            {allFaqs.map((faq, index) => (
              <AccordionItem key={index} id={`faq-${index}`}>
                <AccordionTrigger id={`faq-${index}`}>
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent id={`faq-${index}`}>
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Section>

      <CTASection
        title="Still Have Questions?"
        description="Our team is ready to answer any questions about your specific project needs."
        primaryButtonText="Contact Us"
        primaryButtonHref="/contact"
      />
    </>
  )
}

