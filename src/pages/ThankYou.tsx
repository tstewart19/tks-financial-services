import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { BookingLink } from '../components/CtaLinks'
import { siteConfig } from '../data/site.config'

export default function ThankYou() {
  return (
    <>
      <Seo
        title="Thank You — Message Received"
        description="Thanks for reaching out to TKS Financial Services. We will be in touch soon."
        path="/thank-you"
        noIndex
      />
      <section className="section">
        <div className="container container--narrow text-center">
          <span className="eyebrow">Message received</span>
          <h1>Thank you. We&rsquo;ll be in touch soon.</h1>
          <p className="lead">
            Your message is on its way to Tikara. We will reply during business hours using
            the contact method you chose.
          </p>
          <div className="notice" style={{ textAlign: 'left', marginTop: '1.5rem' }}>
            <strong>Reminder:</strong> please do not email or text tax documents, Social
            Security numbers, or bank details. Once you are a client, you will receive a secure
            portal link for everything sensitive.
          </div>
          <div className="btn-row btn-row--stack mt-6" style={{ justifyContent: 'center' }}>
            <BookingLink variant="primary" />
            <Link to="/" className="btn btn--outline">
              Back to home
            </Link>
          </div>
          <p className="muted mt-6">
            Need something faster? Call <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>.
          </p>
        </div>
      </section>
    </>
  )
}
