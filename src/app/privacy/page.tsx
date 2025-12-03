import { Metadata } from 'next'
import { HeroCompact } from '@/components/sections/Hero'
import { Section } from '@/components/ui/Section'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Bullseye Marketing privacy policy. Learn how we collect, use, and protect your personal information.',
}

export default function PrivacyPage() {
  return (
    <>
      <HeroCompact
        title="Privacy Policy"
        subtitle="Legal"
        description="Last updated: December 2024"
      />

      <Section>
        <div className="max-w-4xl mx-auto prose prose-invert prose-lg">
          <h2>Introduction</h2>
          <p>
            Bullseye Marketing (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting 
            your privacy. This Privacy Policy explains how we collect, use, disclose, 
            and safeguard your information when you visit our website or use our services.
          </p>

          <h2>Information We Collect</h2>
          <h3>Personal Information</h3>
          <p>We may collect personal information that you voluntarily provide, including:</p>
          <ul>
            <li>Name and contact information (email, phone, address)</li>
            <li>Company name and job title</li>
            <li>Project details and requirements</li>
            <li>Payment and billing information</li>
            <li>Communication preferences</li>
          </ul>

          <h3>Automatically Collected Information</h3>
          <p>When you visit our website, we may automatically collect:</p>
          <ul>
            <li>IP address and browser type</li>
            <li>Device information</li>
            <li>Pages viewed and time spent on site</li>
            <li>Referring website information</li>
            <li>Cookies and similar tracking technologies</li>
          </ul>

          <h2>How We Use Your Information</h2>
          <p>We use collected information to:</p>
          <ul>
            <li>Provide and improve our services</li>
            <li>Process transactions and send related information</li>
            <li>Respond to inquiries and provide customer support</li>
            <li>Send marketing communications (with your consent)</li>
            <li>Analyze website usage to improve user experience</li>
            <li>Comply with legal obligations</li>
          </ul>

          <h2>Information Sharing</h2>
          <p>We may share your information with:</p>
          <ul>
            <li>Service providers who assist in our operations</li>
            <li>Installation partners and subcontractors (as needed for project delivery)</li>
            <li>Legal authorities when required by law</li>
            <li>Business partners with your consent</li>
          </ul>
          <p>We do not sell your personal information to third parties.</p>

          <h2>Data Security</h2>
          <p>
            We implement appropriate technical and organizational measures to protect 
            your personal information against unauthorized access, alteration, disclosure, 
            or destruction. However, no method of transmission over the Internet is 
            100% secure.
          </p>

          <h2>Your Rights</h2>
          <p>Depending on your location, you may have rights to:</p>
          <ul>
            <li>Access your personal information</li>
            <li>Correct inaccurate information</li>
            <li>Request deletion of your information</li>
            <li>Opt-out of marketing communications</li>
            <li>Data portability</li>
          </ul>

          <h2>Cookies</h2>
          <p>
            We use cookies and similar technologies to enhance your browsing experience, 
            analyze website traffic, and personalize content. You can control cookie 
            preferences through your browser settings.
          </p>

          <h2>Third-Party Links</h2>
          <p>
            Our website may contain links to third-party websites. We are not responsible 
            for the privacy practices of these external sites.
          </p>

          <h2>Children&apos;s Privacy</h2>
          <p>
            Our services are not intended for individuals under 18. We do not knowingly 
            collect information from children.
          </p>

          <h2>Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy periodically. We will notify you of 
            significant changes by posting the new policy on this page with an updated 
            effective date.
          </p>

          <h2>Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy or our data practices, 
            please contact us at:
          </p>
          <p>
            Bullseye Marketing<br />
            Toronto, Ontario, Canada<br />
            Email: privacy@bullseyemarketing.com<br />
            Phone: +1 (416) 555-0123
          </p>
        </div>
      </Section>
    </>
  )
}

