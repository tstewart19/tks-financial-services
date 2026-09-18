import { Link } from 'react-router-dom'
import { siteConfig, isPlaceholder, displayValue } from '../data/site.config'
import { BookingLink, PortalLink } from './CtaLinks'
import { IconFacebook, IconInstagram, IconLinkedIn, IconTikTok } from './Icons'
import Logo from './Logo'
import './Footer.css'

const socials = [
  { key: 'instagram', label: 'Instagram', Icon: IconInstagram },
  { key: 'facebook', label: 'Facebook', Icon: IconFacebook },
  { key: 'tiktok', label: 'TikTok', Icon: IconTikTok },
  { key: 'linkedin', label: 'LinkedIn', Icon: IconLinkedIn },
] as const

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Logo light />
            <p className="footer__blurb">
              Convenient, judgment-free virtual tax preparation for busy individuals, working
              families, gig workers, and small Schedule C business owners.
            </p>
            <p className="footer__loc">
              {siteConfig.city}, {siteConfig.state} · Serving clients virtually nationwide
            </p>
            <ul className="footer__social" aria-label="Social media">
              {socials.map(({ key, label, Icon }) => {
                const url = siteConfig.social[key]
                if (!url) return null
                const pending = isPlaceholder(url)
                return (
                  <li key={key}>
                    <a
                      href={pending ? '/contact' : url}
                      target={pending ? undefined : '_blank'}
                      rel={pending ? undefined : 'noopener noreferrer'}
                      aria-label={pending ? `${label} (link coming soon)` : label}
                      title={pending ? `${label} link not set yet` : label}
                    >
                      <Icon />
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>

          <div>
            <h2 className="footer__heading">Explore</h2>
            <ul className="footer__links">
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/about">About Tikara</Link></li>
              <li><Link to="/how-it-works">How It Works</Link></li>
              <li><Link to="/faqs">FAQs</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="footer__heading">Contact</h2>
            <ul className="footer__links">
              <li><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
              <li><a href={siteConfig.phoneHref}>{siteConfig.phone}</a></li>
            </ul>
            <h2 className="footer__heading">Hours</h2>
            <ul className="footer__hours">
              {siteConfig.hours.map((h) => (
                <li key={h.days}>
                  <span>{h.days}</span>
                  <span>{displayValue(h.time)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__cta">
            <h2 className="footer__heading">Get started</h2>
            <BookingLink variant="gold" className="btn--block" />
            <PortalLink variant="outline-light" className="btn--block" />
            <p className="footer__note">
              Existing clients: upload documents only through the secure portal.
            </p>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {siteConfig.foundedYear === year ? year : `${siteConfig.foundedYear}–${year}`}{' '}
            {siteConfig.businessName}. All rights reserved.
          </p>
          <ul className="footer__legal">
            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
            <li><Link to="/terms">Website Terms</Link></li>
            <li><Link to="/tax-disclaimer">Tax Disclaimer</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
