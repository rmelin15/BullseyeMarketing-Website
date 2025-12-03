'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { HeroCompact } from '@/components/sections/Hero'
import { Section } from '@/components/ui/Section'
import { Input, Textarea, Select } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { contactInfo, portfolioCategories } from '@/lib/constants'
import { fadeInUp, staggerContainer } from '@/lib/animations'
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send,
  Building2,
  CheckCircle
} from 'lucide-react'

const projectTypes = [
  { value: '', label: 'Select project type' },
  ...portfolioCategories.map((cat) => ({
    value: cat.id,
    label: cat.title,
  })),
  { value: 'other', label: 'Other / Multiple' },
]

const budgetRanges = [
  { value: '', label: 'Select budget range' },
  { value: 'under-25k', label: 'Under $25,000' },
  { value: '25k-50k', label: '$25,000 - $50,000' },
  { value: '50k-100k', label: '$50,000 - $100,000' },
  { value: '100k-250k', label: '$100,000 - $250,000' },
  { value: '250k-500k', label: '$250,000 - $500,000' },
  { value: 'over-500k', label: '$500,000+' },
]

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  return (
    <>
      <HeroCompact
        title="Contact Us"
        subtitle="Get in Touch"
        description="Ready to start your project? Have questions? Our team is here to help you bring your vision to life."
        backgroundImage="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80"
      />

      <Section>
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="lg:col-span-2"
          >
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-12 rounded-2xl bg-white/5 border border-white/10 text-center"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-green-500/20 flex items-center justify-center mb-6">
                  <CheckCircle className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="heading-sm text-white mb-4">Message Sent!</h3>
                <p className="text-white/60 mb-8">
                  Thank you for reaching out. Our team will review your inquiry 
                  and get back to you within 24 business hours.
                </p>
                <Button onClick={() => setIsSubmitted(false)} variant="outline">
                  Send Another Message
                </Button>
              </motion.div>
            ) : (
              <motion.form
                variants={fadeInUp}
                onSubmit={handleSubmit}
                className="p-8 rounded-2xl bg-white/5 border border-white/10"
              >
                <h2 className="heading-sm text-white mb-8">
                  Request a Quote
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <Input
                    label="Full Name"
                    name="name"
                    placeholder="John Smith"
                    required
                  />
                  <Input
                    label="Email"
                    name="email"
                    type="email"
                    placeholder="john@company.com"
                    required
                  />
                  <Input
                    label="Company"
                    name="company"
                    placeholder="Company Name"
                  />
                  <Input
                    label="Role / Title"
                    name="role"
                    placeholder="Facilities Manager"
                  />
                  <Select
                    label="Project Type"
                    name="projectType"
                    options={projectTypes}
                    required
                  />
                  <Select
                    label="Budget Range"
                    name="budget"
                    options={budgetRanges}
                  />
                </div>
                <div className="mt-6">
                  <Textarea
                    label="Project Details"
                    name="message"
                    placeholder="Tell us about your project, timeline, and any specific requirements..."
                    rows={6}
                    required
                  />
                </div>
                <div className="mt-8 flex items-center gap-4">
                  <Button
                    type="submit"
                    isLoading={isSubmitting}
                    rightIcon={<Send className="w-4 h-4" />}
                  >
                    Send Message
                  </Button>
                  <p className="text-sm text-white/40">
                    We respond within 24 hours
                  </p>
                </div>
              </motion.form>
            )}
          </motion.div>

          {/* Contact Info Sidebar */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {/* Quick Contact */}
            <motion.div
              variants={fadeInUp}
              className="p-6 rounded-2xl bg-white/5 border border-white/10"
            >
              <h3 className="font-montserrat font-bold text-white mb-6">
                Contact Information
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-bullseye-red flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-white/80 text-sm">{contactInfo.address}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="w-5 h-5 text-bullseye-red flex-shrink-0" />
                  <a
                    href={`tel:${contactInfo.phone}`}
                    className="text-white/80 text-sm hover:text-white transition-colors"
                  >
                    {contactInfo.phone}
                  </a>
                </div>
                <div className="flex items-center gap-4">
                  <Mail className="w-5 h-5 text-bullseye-red flex-shrink-0" />
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="text-white/80 text-sm hover:text-white transition-colors"
                  >
                    {contactInfo.email}
                  </a>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-bullseye-red flex-shrink-0 mt-0.5" />
                  <p className="text-white/80 text-sm">{contactInfo.hours}</p>
                </div>
              </div>
            </motion.div>

            {/* Department Lines */}
            <motion.div
              variants={fadeInUp}
              className="p-6 rounded-2xl bg-white/5 border border-white/10"
            >
              <h3 className="font-montserrat font-bold text-white mb-6">
                Direct Lines
              </h3>
              <div className="space-y-4">
                {contactInfo.departments.map((dept) => (
                  <div key={dept.name} className="pb-4 border-b border-white/10 last:border-0 last:pb-0">
                    <div className="flex items-center gap-2 mb-2">
                      <Building2 className="w-4 h-4 text-bullseye-red" />
                      <span className="font-semibold text-white text-sm">
                        {dept.name}
                      </span>
                    </div>
                    <a
                      href={`tel:${dept.phone}`}
                      className="text-white/60 text-sm hover:text-white transition-colors block"
                    >
                      {dept.phone}
                    </a>
                    <a
                      href={`mailto:${dept.email}`}
                      className="text-white/60 text-sm hover:text-white transition-colors block"
                    >
                      {dept.email}
                    </a>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Map Placeholder */}
            <motion.div
              variants={fadeInUp}
              className="aspect-square rounded-2xl bg-white/5 border border-white/10 overflow-hidden"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2886.4876772635!2d-79.3871!3d43.6532!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDPCsDM5JzExLjUiTiA3OcKwMjMnMTMuNiJX!5e0!3m2!1sen!2sca!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(100%) invert(90%)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Bullseye Marketing Location"
              />
            </motion.div>
          </motion.div>
        </div>
      </Section>
    </>
  )
}

