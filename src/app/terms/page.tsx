import { Metadata } from 'next'
import { HeroCompact } from '@/components/sections/Hero'
import { Section } from '@/components/ui/Section'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Bullseye Marketing terms of service. Read our terms and conditions for using our services.',
}

export default function TermsPage() {
  return (
    <>
      <HeroCompact
        title="Terms of Service"
        subtitle="Legal"
        description="Last updated: December 2024"
      />

      <Section>
        <div className="max-w-4xl mx-auto prose prose-invert prose-lg">
          <h2>Agreement to Terms</h2>
          <p>
            By accessing or using the services of Bullseye Marketing (&quot;Company,&quot; 
            &quot;we,&quot; &quot;our,&quot; or &quot;us&quot;), you agree to be bound by these Terms of 
            Service. If you disagree with any part of these terms, you may not 
            access our services.
          </p>

          <h2>Services</h2>
          <p>
            Bullseye Marketing provides graphics, print management, and installation 
            services. Specific services are detailed in individual project agreements 
            and proposals.
          </p>

          <h2>Project Agreements</h2>
          <p>
            All projects are governed by written proposals or contracts that specify:
          </p>
          <ul>
            <li>Scope of work and deliverables</li>
            <li>Timeline and milestones</li>
            <li>Pricing and payment terms</li>
            <li>Material specifications</li>
            <li>Installation requirements</li>
          </ul>
          <p>
            These project-specific agreements supplement these Terms of Service.
          </p>

          <h2>Pricing and Payment</h2>
          <p>
            All prices are quoted in Canadian dollars unless otherwise specified. 
            Payment terms are established in individual project agreements. Standard 
            terms include:
          </p>
          <ul>
            <li>50% deposit upon project approval</li>
            <li>Remaining balance due upon completion</li>
            <li>Net 30 terms available for established accounts</li>
          </ul>
          <p>
            Late payments may incur interest charges of 1.5% per month on outstanding 
            balances.
          </p>

          <h2>Intellectual Property</h2>
          <h3>Client Materials</h3>
          <p>
            You retain ownership of logos, brand assets, and content you provide. 
            By submitting materials, you grant us license to use them for project 
            completion.
          </p>
          <h3>Our Work</h3>
          <p>
            Design concepts and proposals remain our property until final payment. 
            Upon full payment, you receive rights to use completed work for its 
            intended purpose.
          </p>

          <h2>Warranties</h2>
          <h3>Workmanship</h3>
          <p>
            We warrant our installation work for one (1) year from completion date 
            against defects in workmanship under normal use conditions.
          </p>
          <h3>Materials</h3>
          <p>
            Material warranties are provided by manufacturers and vary by product 
            type. We will assist in warranty claims for materials we supply.
          </p>
          <h3>Limitations</h3>
          <p>
            Warranties do not cover damage from:
          </p>
          <ul>
            <li>Improper use or maintenance</li>
            <li>Unauthorized modifications</li>
            <li>Acts of nature or vandalism</li>
            <li>Normal wear and tear</li>
          </ul>

          <h2>Limitation of Liability</h2>
          <p>
            Our liability is limited to the value of the specific project in question. 
            We are not liable for indirect, consequential, or punitive damages, lost 
            profits, or business interruption.
          </p>

          <h2>Indemnification</h2>
          <p>
            You agree to indemnify and hold harmless Bullseye Marketing from claims 
            arising from your use of our services, violation of these terms, or 
            infringement of third-party rights.
          </p>

          <h2>Cancellation</h2>
          <p>
            Project cancellation terms are specified in individual agreements. 
            Generally:
          </p>
          <ul>
            <li>Deposits are non-refundable</li>
            <li>Materials ordered or custom produced are billable</li>
            <li>Work completed to date is billable at agreed rates</li>
          </ul>

          <h2>Force Majeure</h2>
          <p>
            Neither party is liable for delays or failures due to circumstances 
            beyond reasonable control, including natural disasters, labor disputes, 
            or supply chain disruptions.
          </p>

          <h2>Dispute Resolution</h2>
          <p>
            Disputes shall be resolved through negotiation. If unresolved, disputes 
            will be submitted to binding arbitration in Toronto, Ontario, under 
            Canadian arbitration rules.
          </p>

          <h2>Governing Law</h2>
          <p>
            These Terms are governed by the laws of Ontario, Canada, without regard 
            to conflict of law principles.
          </p>

          <h2>Modifications</h2>
          <p>
            We reserve the right to modify these Terms at any time. Continued use 
            of our services constitutes acceptance of modified terms.
          </p>

          <h2>Severability</h2>
          <p>
            If any provision of these Terms is found unenforceable, remaining 
            provisions continue in full effect.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about these Terms should be directed to:
          </p>
          <p>
            Bullseye Marketing<br />
            Legal Department<br />
            Toronto, Ontario, Canada<br />
            Email: legal@bullseyemarketing.com
          </p>
        </div>
      </Section>
    </>
  )
}

