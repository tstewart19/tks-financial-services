import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { BookingLink, PortalLink } from '../components/CtaLinks'
import CtaBand from '../components/CtaBand'
import FaqList from '../components/FaqList'
import Steps from '../components/Steps'
import FounderPortrait from '../components/FounderPortrait'
import {
  audienceIcon,
  IconCalendar,
  IconChat,
  IconCheck,
  IconClipboard,
  IconLock,
  IconVideo,
} from '../components/Icons'
import { audiences, benefits, faqs, services, whyChoose } from '../data/content'
import { siteConfig } from '../data/site.config'
import './Home.css'

const benefitIcons = [IconVideo, IconChat, IconLock, IconClipboard, IconCalendar, IconCheck]

export default function Home() {
  const homeFaqs = faqs.slice(0, 6)

  return (
    <>
      <Seo
        title="Virtual Tax Preparation in Houston for Individuals, Families & Gig Workers"
        description="TKS Financial Services provides convenient, judgment-free virtual tax preparation for busy individuals, working families, gig workers, beauty professionals, seniors, and small Schedule C business owners in Houston, Texas and nationwide."
        path="/"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: siteConfig.businessName,
            url: siteConfig.siteUrl,
          },
        ]}
      />

      {/* ---------- Hero ---------- */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__inner">
          <div className="hero__copy">
            <span className="eyebrow">Virtual tax preparation · Houston, Texas</span>
            <h1 id="hero-title">Tax preparation that fits your real life.</h1>
            <p className="lead">
              TKS Financial Services provides convenient, judgment-free tax preparation for busy
              individuals, working families, gig workers, and small business owners. Clear
              answers, a simple virtual process, and a return you actually understand.
            </p>
            <div className="btn-row btn-row--stack hero__btns">
              <BookingLink variant="primary" />
              <Link to="/services" className="btn btn--outline">
                Explore Our Services
              </Link>
            </div>
            <ul className="hero__trust" aria-label="Highlights">
              <li>Individual &amp; Schedule C returns</li>
              <li>Secure client portal</li>
              <li>Phone or video appointments</li>
            </ul>
          </div>
          <div className="hero__media">
            <FounderPortrait />
          </div>
        </div>
      </section>

      {/* ---------- Trust & Benefits ---------- */}
      <section className="section section--alt" aria-labelledby="benefits-title">
        <div className="container">
          <div className="section-head section-head--center">
            <span className="eyebrow">Why it feels easier here</span>
            <h2 id="benefits-title">Built for people with a lot going on</h2>
            <p className="lead">
              You work hard for your money. We help you file accurately, claim the credits and
              deductions you legally qualify for, and make informed money moves.
            </p>
          </div>
          <ul className="benefits">
            {benefits.map((b, i) => {
              const Icon = benefitIcons[i]
              return (
                <li key={b.title} className="benefit">
                  <span className="benefit__icon">
                    <Icon />
                  </span>
                  <div>
                    <h3>{b.title}</h3>
                    <p>{b.description}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* ---------- Who We Help ---------- */}
      <section className="section" aria-labelledby="who-title">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Who we help</span>
            <h2 id="who-title">Real people, real schedules, real returns</h2>
            <p className="lead">
              If taxes make you nervous, confused, or a little embarrassed about how organized
              you are, you are in the right place. No judgment here, just help.
            </p>
          </div>
          <div className="grid grid--3">
            {audiences.map((a) => {
              const Icon = audienceIcon[a.icon]
              return (
                <article key={a.title} className="card">
                  <span className="card__icon">
                    <Icon />
                  </span>
                  <h3>{a.title}</h3>
                  <p>{a.description}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section className="section section--beige" aria-labelledby="services-title">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Services</span>
            <h2 id="services-title">Tax preparation, explained in plain English</h2>
            <p className="lead">
              Accurate preparation focused on your complete financial picture, with pricing
              based on the forms, schedules, states, and complexity involved.
            </p>
          </div>
          <div className="grid grid--3">
            {services.map((s) => (
              <article key={s.id} className="card service-card">
                <h3>
                  <Link to={`/services#${s.id}`}>{s.title}</Link>
                </h3>
                <p>{s.short}</p>
              </article>
            ))}
          </div>
          <div className="notice mt-6">
            <strong>A quick note on what we do (and don&rsquo;t).</strong> TKS Financial
            Services currently focuses on individual returns and Schedule C businesses. We do
            not prepare corporate, S corporation, or partnership returns, or highly complex or
            high-net-worth returns. If your situation is outside our focus, we will tell you
            honestly.
          </div>
          <div className="btn-row mt-5">
            <Link to="/services" className="btn btn--primary">
              See all services
            </Link>
            <Link to="/contact" className="btn btn--outline">
              Request a quote
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- How It Works ---------- */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">How it works</span>
            <h2 id="how-title">A simple virtual process, start to finish</h2>
            <p className="lead">
              Most of it happens from your phone. Here is exactly what to expect.
            </p>
          </div>
          <Steps />
          <div className="notice mt-6">
            <strong>Please remember:</strong> uploading your documents does not mean your return
            has been filed. Your return is only transmitted after you review it, sign the e-file
            authorization, and payment is complete. You will receive a confirmation once it has
            been accepted.
          </div>
        </div>
      </section>

      {/* ---------- About ---------- */}
      <section className="section section--alt" aria-labelledby="about-title">
        <div className="container about-teaser">
          <div className="about-teaser__media">
            <FounderPortrait compact />
          </div>
          <div className="about-teaser__copy">
            <span className="eyebrow">Meet Tikara</span>
            <h2 id="about-title">A working mom who gets it</h2>
            <p>
              Tikara is a Chicago native now living in Houston, and a working mother who knows
              exactly how hard it is to keep work, kids, the household, personal goals, and
              money all moving in the same direction.
            </p>
            <p>
              She started TKS Financial Services to make taxes feel less intimidating for people
              like her clients: hardworking, busy, and tired of being talked down to. She is
              committed to ongoing professional training and mentorship, careful and accurate
              preparation, quick responses, and helping every client understand what is on their
              return and why.
            </p>
            <Link to="/about" className="btn btn--outline">
              Read Tikara&rsquo;s story
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Why Choose TKS ---------- */}
      <section className="section section--dark" aria-labelledby="why-title">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Why choose TKS</span>
            <h2 id="why-title">Let&rsquo;s understand the money, protect the money, and build toward something better.</h2>
          </div>
          <div className="grid grid--3">
            {whyChoose.map((w) => (
              <div key={w.title} className="card card--dark">
                <span className="card__icon">
                  <IconCheck />
                </span>
                <h3>{w.title}</h3>
                <p>{w.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Testimonials (hidden until verified reviews exist) ---------- */}
      {siteConfig.testimonials.length > 0 && (
        <section className="section" aria-labelledby="testimonials-title">
          <div className="container">
            <div className="section-head section-head--center">
              <span className="eyebrow">Client words</span>
              <h2 id="testimonials-title">What clients say</h2>
            </div>
            <div className="grid grid--3">
              {siteConfig.testimonials.map((t) => (
                <figure key={t.name} className="card testimonial">
                  <blockquote>
                    <p>&ldquo;{t.quote}&rdquo;</p>
                  </blockquote>
                  <figcaption>
                    <strong>{t.name}</strong>
                    {t.detail && <span className="muted"> · {t.detail}</span>}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- FAQ ---------- */}
      <section className="section section--beige" aria-labelledby="faq-title">
        <div className="container container--narrow">
          <div className="section-head section-head--center">
            <span className="eyebrow">Questions</span>
            <h2 id="faq-title">Frequently asked questions</h2>
          </div>
          <FaqList items={homeFaqs} />
          <p className="text-center mt-5">
            <Link to="/faqs" className="btn btn--outline">
              See all FAQs
            </Link>
          </p>
        </div>
      </section>

      {/* ---------- Portal reminder ---------- */}
      <section className="section section--tight section--alt" aria-labelledby="portal-title">
        <div className="container portal-strip">
          <div>
            <h2 id="portal-title" className="portal-strip__title">
              Already a client?
            </h2>
            <p className="muted mb-0">
              Upload documents, check status, and sign securely through the client portal.
            </p>
          </div>
          <PortalLink variant="primary">Go to the Client Portal</PortalLink>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
