import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import CtaBand from '../components/CtaBand'
import { BookingLink, PortalLink } from '../components/CtaLinks'
import Steps from '../components/Steps'
import { processSteps } from '../data/content'
import { siteConfig } from '../data/site.config'

export default function HowItWorks() {
  return (
    <>
      <Seo
        title="How Virtual Tax Preparation Works — 6 Simple Steps"
        description="See exactly how virtual tax preparation works with TKS Financial Services: book, complete intake, upload documents securely, review your return, sign, and receive filing confirmation."
        path="/how-it-works"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'HowTo',
            name: 'How virtual tax preparation works with TKS Financial Services',
            description:
              'A six-step virtual tax preparation process for individuals and Schedule C filers.',
            step: processSteps.map((s, i) => ({
              '@type': 'HowToStep',
              position: i + 1,
              name: s.title,
              text: s.description,
            })),
            provider: { '@id': `${siteConfig.siteUrl}/#business` },
          },
        ]}
      />

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">How it works</span>
          <h1>Six steps, mostly from your phone</h1>
          <p className="lead">
            No office visit, no waiting room, no guessing where things stand. Here is the whole
            process from booking to confirmation.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Steps />
          <div className="notice mt-6">
            <strong>Important:</strong> submitting documents does not mean your return has been
            filed. Your return is transmitted only after you have reviewed it, signed the
            e-file authorization, and completed payment. You will receive a confirmation once
            the IRS (and your state, if applicable) accepts it.
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="prep-title">
        <div className="container container--narrow">
          <div className="section-head">
            <span className="eyebrow">Before your appointment</span>
            <h2 id="prep-title">A few things that make it go faster</h2>
          </div>
          <ul>
            <li>
              <strong>Gather what you have.</strong> W-2s, 1099s, last year&rsquo;s return,
              childcare records, and anything the IRS or your state mailed you. Not sure if
              something matters? Include it.
            </li>
            <li>
              <strong>Have ID details ready.</strong> Social Security numbers and dates of birth
              for everyone on the return, entered only in the secure portal.
            </li>
            <li>
              <strong>Know your bank info for direct deposit.</strong> Also entered only in the
              portal, never through the contact form or email.
            </li>
            <li>
              <strong>Write down your questions.</strong> This is your appointment. Ask about
              anything that has ever confused you.
            </li>
          </ul>
          <p className="muted">
            Each service page lists the documents typically needed.{' '}
            <Link to="/services">See the service checklists.</Link>
          </p>
        </div>
      </section>

      <section className="section section--beige" aria-labelledby="secure-title">
        <div className="container container--narrow text-center">
          <span className="eyebrow">Secure by design</span>
          <h2 id="secure-title">Your documents stay in the portal</h2>
          <p className="lead">
            All tax documents, ID details, and bank information are collected only through the
            secure client portal. Please do not send them by email, text, social media, or the
            website contact form.
          </p>
          <div className="btn-row btn-row--stack mt-5" style={{ justifyContent: 'center' }}>
            <BookingLink variant="primary" />
            <PortalLink variant="outline" />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
