import { useLocation } from 'react-router-dom'
import { BookingLink, PortalLink } from './CtaLinks'
import './StickyCta.css'

/**
 * Sticky bottom bar on phones/tablets with the two actions that matter most.
 * Hidden on the Contact page (the booking section is already there) and on
 * desktop widths, where the header shows the same buttons.
 */
export default function StickyCta() {
  const { pathname } = useLocation()
  if (pathname.startsWith('/contact') || pathname === '/thank-you') return null
  return (
    <div className="sticky-cta" role="region" aria-label="Quick actions">
      <PortalLink variant="outline" />
      <BookingLink variant="primary" />
    </div>
  )
}
