import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Seo from '../components/Seo'
import { BookingLink, PortalLink } from '../components/CtaLinks'
import { IconClock, IconMail, IconPhone, IconPin } from '../components/Icons'
import { siteConfig, isPlaceholder, displayValue } from '../data/site.config'
import './Contact.css'

/** Field names must match public/forms.html exactly (Netlify form detection). */
export const CONTACT_FORM_NAME = 'contact'

const serviceOptions = [
  'Individual tax return',
  'Schedule C / self-employed',
  'Gig work (Uber, Lyft, DoorDash, etc.)',
  'Beauty or barber professional',
  'Senior tax return',
  'Prior-year return',
  'Not sure yet',
]

type Errors = Partial<Record<string, string>>

// Patterns that look like an SSN, EIN, or long account/card number
const SENSITIVE_PATTERN = /\b\d{3}[- ]?\d{2}[- ]?\d{4}\b|\b\d{2}[- ]\d{7}\b|\b\d{12,19}\b/

const encode = (data: Record<string, string>) =>
  Object.keys(data)
    .map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(data[k])}`)
    .join('&')

export default function Contact() {
  const navigate = useNavigate()
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'error'>('idle')

  const validate = (data: Record<string, string>): Errors => {
    const e: Errors = {}
    if (!data['first-name']?.trim()) e['first-name'] = 'Please enter your first name.'
    if (!data['last-name']?.trim()) e['last-name'] = 'Please enter your last name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email ?? ''))
      e.email = 'Please enter a valid email address.'
    if (data.phone && data.phone.replace(/\D/g, '').length < 10)
      e.phone = 'Please enter a 10-digit phone number.'
    if (!data['contact-method']) e['contact-method'] = 'Choose how you would like us to reach you.'
    if (!data.service) e.service = 'Please choose the service you need.'
    if (!data['client-type']) e['client-type'] = 'Let us know if you are new or returning.'
    if (!data.message?.trim()) e.message = 'Please add a short message.'
    else if (data.message.length > 1500) e.message = 'Please keep your message under 1,500 characters.'
    else if (SENSITIVE_PATTERN.test(data.message))
      e.message =
        'It looks like your message may contain a Social Security, account, or card number. Please remove it. Sensitive information is only accepted in the secure client portal.'
    if (data.consent !== 'yes') e.consent = 'Please confirm the consent statement to continue.'
    return e
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const fd = new FormData(form)
    const data: Record<string, string> = {}
    fd.forEach((v, k) => {
      data[k] = String(v)
    })

    // Honeypot: silently succeed for bots
    if (data['bot-field']) {
      navigate('/thank-you')
      return
    }

    const e = validate(data)
    setErrors(e)
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0]
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }

    setStatus('sending')
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': CONTACT_FORM_NAME, ...data }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      navigate('/thank-you')
    } catch {
      setStatus('error')
    }
  }

  const err = (name: string) =>
    errors[name] ? (
      <p className="field__error" id={`${name}-error`} role="alert">
        {errors[name]}
      </p>
    ) : null

  const aria = (name: string) => ({
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  })

  return (
    <>
      <Seo
        title="Contact & Book an Appointment — Virtual Tax Preparation Houston"
        description="Book a virtual tax appointment or send a question to TKS Financial Services in Houston, Texas. Phone, email, business hours, and secure client portal access."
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
                Upload documents, check your status, and sign securely through the client
                portal. Please never send tax documents by email or text.
              </p>
              {isPlaceholder(siteConfig.clientPortalUrl) ? (
                <div className="notice">
                  <strong>The client portal link is being set up.</strong> Current clients will
                  receive a direct portal invitation by email. If you have not received yours,
                  contact us.
                </div>
              ) : (
                <PortalLink variant="outline" className="btn--block">
                  Open the Client Portal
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
            <h2 id="form-title">Send a message</h2>
            <p className="muted">
              Questions, quotes, or just want to know if we are a fit? Fill this out and we
              will get back to you.
            </p>

            <div className="notice notice--warn contact-warning">
              Please do not send Social Security numbers, tax documents, banking information,
              or other sensitive information through this form. Existing clients should use the
              secure client portal.
            </div>

            <form
              name={CONTACT_FORM_NAME}
              method="POST"
              action="/thank-you"
              data-netlify="true"
              data-netlify-honeypot="bot-field"
              onSubmit={onSubmit}
              noValidate
              className="contact-form"
            >
              <input type="hidden" name="form-name" value={CONTACT_FORM_NAME} />
              {/* Honeypot — hidden from humans, tempting to bots */}
              <p className="hp" aria-hidden="true">
                <label>
                  Leave this field empty <input name="bot-field" tabIndex={-1} autoComplete="off" />
                </label>
              </p>

              <div className="field-row">
                <div className="field">
                  <label htmlFor="first-name">First name</label>
                  <input
                    id="first-name"
                    name="first-name"
                    type="text"
                    autoComplete="given-name"
                    required
                    {...aria('first-name')}
                  />
                  {err('first-name')}
                </div>
                <div className="field">
                  <label htmlFor="last-name">Last name</label>
                  <input
                    id="last-name"
                    name="last-name"
                    type="text"
                    autoComplete="family-name"
                    required
                    {...aria('last-name')}
                  />
                  {err('last-name')}
                </div>
              </div>

              <div className="field-row">
                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    required
                    {...aria('email')}
                  />
                  {err('email')}
                </div>
                <div className="field">
                  <label htmlFor="phone">
                    Phone number <span className="optional">(optional)</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    {...aria('phone')}
                  />
                  {err('phone')}
                </div>
              </div>

              <fieldset className="field" {...aria('contact-method')}>
                <legend>Preferred contact method</legend>
                <div className="choices">
                  {['Email', 'Phone call', 'Text message'].map((m) => (
                    <label key={m} className="choice">
                      <input type="radio" name="contact-method" value={m} /> {m}
                    </label>
                  ))}
                </div>
                {err('contact-method')}
              </fieldset>

              <div className="field">
                <label htmlFor="service">Service needed</label>
                <select id="service" name="service" required defaultValue="" {...aria('service')}>
                  <option value="" disabled>
                    Choose one…
                  </option>
                  {serviceOptions.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                {err('service')}
              </div>

              <fieldset className="field" {...aria('client-type')}>
                <legend>Are you a new or returning client?</legend>
                <div className="choices">
                  {['New client', 'Returning client'].map((c) => (
                    <label key={c} className="choice">
                      <input type="radio" name="client-type" value={c} /> {c}
                    </label>
                  ))}
                </div>
                {err('client-type')}
              </fieldset>

              <div className="field">
                <label htmlFor="message">Short message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  maxLength={1500}
                  required
                  placeholder="Tell us a little about your situation. No sensitive details, please."
                  {...aria('message')}
                />
                {err('message')}
              </div>

              <div className="field">
                <label className="choice choice--consent">
                  <input type="checkbox" name="consent" value="yes" {...aria('consent')} />
                  <span>
                    I understand this form is for general questions only, that I should not
                    include Social Security numbers, tax documents, or banking details, and that
                    submitting it does not create a client relationship. I agree to be contacted
                    about my inquiry and have read the{' '}
                    <Link to="/privacy-policy">Privacy Policy</Link>.
                  </span>
                </label>
                {err('consent')}
              </div>

              {status === 'error' && (
                <div className="notice notice--warn" role="alert">
                  Something went wrong sending your message. Please try again, or email us
                  directly at <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
                </div>
              )}

              <button type="submit" className="btn btn--primary btn--block" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
            </form>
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
