import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import CtaBand from '../components/CtaBand'
import { BookingLink } from '../components/CtaLinks'
import { services } from '../data/content'
import { siteConfig } from '../data/site.config'
import './Services.css'

export default function Services() {
  return (
    <>
      <Seo
        title="Tax Preparation Services — Individual, Schedule C, Gig Worker & Senior Returns"
        description="Individual, Schedule C, gig-worker, beauty and barber professional, senior, and prior-year tax preparation in Chicago and virtually nationwide. Plain-English service from TKS Financial Services."
        path="/services"
        jsonLd={services.map((s) => ({
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: s.title,
          serviceType: s.title,
          description: s.short,
          provider: { '@id': `${siteConfig.siteUrl}/#business` },
          areaServed: 'United States',
          url: `${siteConfig.siteUrl}/services#${s.id}`,
        }))}
      />

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Services</span>
          <h1>Tax preparation for the way you actually earn</h1>
          <p className="lead">
            Whether you get a W-2, drive for an app, rent a chair, or run a small business from
            your kitchen table, we prepare your return accurately and explain it in plain
            English.
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <nav className="service-jump" aria-label="Jump to a service">
            <ul>
              {services.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.title}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="notice">
            <strong>Our focus:</strong> individual returns (Form 1040) and Schedule C businesses.
            We do not currently prepare corporate, S corporation, or partnership returns,
            highly complex business returns, high-net-worth returns, or advanced tax-planning
            engagements. Final pricing depends on the forms, schedules, states, and complexity
            involved. You will always receive a quote before work begins.
          </div>
        </div>
      </section>

      {services.map((s, i) => (
        <section
          key={s.id}
          id={s.id}
          className={`section service-detail${i % 2 ? ' section--alt' : ''}`}
          aria-labelledby={`${s.id}-title`}
        >
          <div className="container">
            <div className="service-detail__grid">
              <div className="service-detail__intro">
                <h2 id={`${s.id}-title`}>{s.title}</h2>
                <p className="lead">{s.short}</p>
                <div className="btn-row btn-row--stack">
                  <BookingLink variant="primary" />
                  <Link to="/contact" className="btn btn--outline">
                    Ask a question
                  </Link>
                </div>
                <p className="service-detail__price">
                  Final pricing depends on the complexity of your return. Request a quote and
                  we will spell it out before any work begins.
                </p>
              </div>
              <div className="service-detail__body">
                <div className="service-block">
                  <h3>Who it&rsquo;s for</h3>
                  <p>{s.whoFor}</p>
                </div>
                <div className="service-block">
                  <h3>Documents you&rsquo;ll typically need</h3>
                  <ul className="checklist">
                    {s.documents.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                  <p className="muted small">
                    Upload documents only through the secure client portal, never by email or
                    text.
                  </p>
                </div>
                <div className="service-block">
                  <h3>What to expect</h3>
                  <p>{s.expect}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      <CtaBand
        title="Not sure which service fits?"
        text="Book an appointment or send a quick message. We will tell you what you need, what it costs, and what to gather, before anything starts."
      />
    </>
  )
}
