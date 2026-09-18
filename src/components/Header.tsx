import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { siteConfig } from '../data/site.config'
import { BookingLink, PortalLink } from './CtaLinks'
import { IconClose, IconMenu } from './Icons'
import Logo from './Logo'
import './Header.css'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/faqs', label: 'FAQs' },
  { to: '/contact', label: 'Contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const panelRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  // Close the menu on navigation
  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  // Lock scroll + Escape to close + focus management
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    panelRef.current?.querySelector<HTMLElement>('a, button')?.focus()
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      {siteConfig.announcement.enabled && (
        <div className="announce" role="region" aria-label="Announcement">
          <div className="container announce__inner">
            <span>{siteConfig.announcement.text}</span>
            {siteConfig.announcement.linkText && (
              <Link to={siteConfig.announcement.linkTo} className="announce__link">
                {siteConfig.announcement.linkText} →
              </Link>
            )}
          </div>
        </div>
      )}

      <header className="header">
        <div className="container header__inner">
          <Link to="/" className="header__brand" aria-label={`${siteConfig.businessName} home`}>
            <Logo />
          </Link>

          <nav className="header__nav" aria-label="Main">
            <ul>
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) => (isActive ? 'is-active' : undefined)}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header__actions">
            <PortalLink variant="outline" size="sm" className="header__portal" />
            <BookingLink variant="primary" size="sm" className="header__book" />
            <button
              ref={toggleRef}
              type="button"
              className="header__toggle"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <IconClose /> : <IconMenu />}
              <span className="visually-hidden">{open ? 'Close menu' : 'Open menu'}</span>
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          ref={panelRef}
          className={`mobile-menu${open ? ' is-open' : ''}`}
          hidden={!open}
        >
          <nav aria-label="Mobile">
            <ul>
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) => (isActive ? 'is-active' : undefined)}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mobile-menu__actions">
            <BookingLink variant="primary" className="btn--block" />
            <PortalLink variant="outline" className="btn--block" />
          </div>
          <p className="mobile-menu__contact">
            <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>
            <span aria-hidden="true"> · </span>
            <a href={`mailto:${siteConfig.email}`}>Email us</a>
          </p>
        </div>
      </header>
    </>
  )
}
