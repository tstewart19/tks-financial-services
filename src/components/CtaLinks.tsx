import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import { siteConfig, isPlaceholder } from '../data/site.config'
import { IconExternal } from './Icons'

type Variant = 'primary' | 'gold' | 'outline' | 'outline-light'

interface CtaProps {
  variant?: Variant
  className?: string
  children?: ReactNode
  size?: 'sm'
}

const cls = (variant: Variant, className?: string, size?: 'sm') =>
  ['btn', `btn--${variant}`, size ? `btn--${size}` : '', className ?? ''].join(' ').trim()

/**
 * Booking button. Opens BOOKING_URL in a new tab when set.
 * Until the real URL is added in site.config.ts it routes to the
 * Contact page, which explains how to book in the meantime.
 */
export function BookingLink({ variant = 'primary', className, children, size }: CtaProps) {
  const label = children ?? 'Book an Appointment'
  if (isPlaceholder(siteConfig.bookingUrl)) {
    return (
      <Link to="/contact#book" className={cls(variant, className, size)}>
        {label}
      </Link>
    )
  }
  return (
    <a
      href={siteConfig.bookingUrl}
      className={cls(variant, className, size)}
      target="_blank"
      rel="noopener noreferrer"
    >
      {label}
      <IconExternal />
      <span className="visually-hidden">(opens in a new tab)</span>
    </a>
  )
}

/**
 * Client portal link. Opens CLIENT_PORTAL_URL in a new tab when set.
 * Until then it routes to the Contact page portal notice.
 */
export function PortalLink({ variant = 'outline', className, children, size }: CtaProps) {
  const label = children ?? 'Client Portal'
  if (isPlaceholder(siteConfig.clientPortalUrl)) {
    return (
      <Link to="/contact#portal" className={cls(variant, className, size)}>
        {label}
      </Link>
    )
  }
  return (
    <a
      href={siteConfig.clientPortalUrl}
      className={cls(variant, className, size)}
      target="_blank"
      rel="noopener noreferrer"
    >
      {label}
      <IconExternal />
      <span className="visually-hidden">(opens in a new tab)</span>
    </a>
  )
}
