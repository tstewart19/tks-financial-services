import { useEffect } from 'react'
import Seo from '../components/Seo'
import { BookingLink, PortalLink } from '../components/CtaLinks'
import { IconClock, IconMail, IconPhone, IconPin } from '../components/Icons'
import { siteConfig, isPlaceholder, displayValue } from '../data/site.config'
import './Contact.css'

/** Jotform intake form (uploads go to Google Drive, one folder per client). */
const INTAKE_FORM_ID = '263468675656172'
const INTAKE_FORM_URL = `https://form.jotform.com/${INTAKE_FORM_ID}`

export default function Contact() {
  // Jotform's embed helper resizes the iframe to fit the form.
  useEffect(() => {
    const script = document.createElement('script')
    script.src = 'https://cdn.jotfor.ms/s/umd/latest/for-form-embed-handler.js'
    script.async = true
    script.onload = () => {
      const w = window as unknown as {
        jotformEmbedHandler?: (selector: string, base: string) => void
      }
      w.jotformEmbedHandler?.(`iframe[id='JotFormIFrame-${INTAKE_FORM_ID}']`, 'https://form.jotform.com/')
    }
    document.body.appendChild(script)
    return () => {
      script.remove()
    }
  }, [])

  return (
    <>
      <Seo
        title="Contact & Book an Appointment — Virtual Tax Preparation Chicago"
        description="Book a virtual tax appointment or send a question to TKS Financial Services in Chicago, Illinois. Phone, email, business hours, and secure client portal access."
        path="/contact"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            name: 'Contact TKS Financial Services',
            url: `${siteConfig.siteUrl}/contact`,
          },
        ]}
      />

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Contact</span>
          <h1>Let&rsquo;s talk about your taxes</h1>
          <p className="lead">
            Based in {siteConfig.city}, {siteConfig.state}, and serving clients virtually
            across the country. Book a time, send a message, or call. Whatever is easiest.
          </p>
        </div>
      </section>

      {/* Booking + portal */}
      <section className="section section--tight" id="book" aria-labelledby="book-title">
        <div className="container">
          <div className="contact-actions">
            <div className="card contact-action">
              <h2 id="book-title">Book an appointment</h2>
              <p>
                Virtual appointments by phone or video. Pick a time that fits your schedule.
              </p>
              {isPlaceholder(siteConfig.bookingUrl) ? (
                <div className="notice">
                  <strong>Online booking is being set up.</strong> In the meantime, call or
                  text <a href={siteConfig.phoneHref}>{siteConfig.phone}</a> or email{' '}
                  <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> with a few
                  times that work for you.
                </div>
              ) : (
                <BookingLink variant="primary" className="btn--block" />
              )}
            </div>
            <div className="card contact-action" id="portal">
              <h2>Existing clients</h2>
              <p>
                Upload your tax documents securely through our intake form. Please never send
                tax documents by email or text.
              </p>
              {isPlaceholder(siteConfig.clientPortalUrl) ? (
                <div className="notice">
                  <strong>The client portal link is being set up.</strong> Current clients will
                  receive a direct portal invitation by email. If you have not received yours,
                  contact us.
                </div>
              ) : (
                <PortalLink variant="outline" className="btn--block">
                  Upload Documents
                </PortalLink>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Form + details */}
      <section className="section section--alt" aria-labelledby="form-title">
        <div className="container contact-grid">
          <div className="contact-form-wrap">
            <h2 id="form-title">Client intake form</h2>
            <p className="muted">
              New or returning client? Fill this out and upload your tax documents (W-2s,
              1099s, photo ID, last year&rsquo;s return). Your files go straight into a private
              folder only TKS can see.
            </p>

            <div className="intake-embed" id="intake">
              <iframe
                id={`JotFormIFrame-${INTAKE_FORM_ID}`}
                title="TKS Client Intake Form"
                src={INTAKE_FORM_URL}
                allow="fullscreen"
                style={{ width: '100%', minWidth: '100%', height: '2600px', border: 'none' }}
                scrolling="no"
              />
            </div>
            <p className="muted mt-4">
              Trouble seeing the form?{' '}
              <a href={INTAKE_FORM_URL} target="_blank" rel="noopener noreferrer">
                Open it in a new tab
              </a>
              .
            </p>
          </div>

          <aside className="contact-details" aria-label="Contact details">
            <ul className="contact-list">
              <li>
                <span className="contact-list__icon"><IconMail /></span>
                <div>
                  <strong>Email</strong>
                  <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                </div>
              </li>
              <li>
                <span className="contact-list__icon"><IconPhone /></span>
                <div>
                  <strong>Phone</strong>
                  <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>
                </div>
              </li>
              <li>
                <span className="contact-list__icon"><IconClock /></span>
                <div>
                  <strong>Hours</strong>
                  <ul className="hours">
                    {siteConfig.hours.map((h) => (
                      <li key={h.days}>
                        <span>{h.days}</span>
                        <span>{displayValue(h.time)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
              <li>
                <span className="contact-list__icon"><IconPin /></span>
                <div>
                  <strong>Location</strong>
                  <span>
                    {siteConfig.city}, {siteConfig.state}. {siteConfig.serviceArea}.
                  </span>
                </div>
              </li>
            </ul>
          </aside>
        </div>
      </section>
    </>
  )
}
