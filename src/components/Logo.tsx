import { siteConfig } from '../data/site.config'

/**
 * Text-based wordmark. If a logo image is added later, replace the
 * contents of this component with an <img> pointing to /images/logo.svg
 * and keep the alt text equal to the business name.
 */
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`logo${light ? ' logo--light' : ''}`}>
      <span className="logo__mark" aria-hidden="true">
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <rect width="36" height="36" rx="10" fill="currentColor" />
          <path
            d="M10 13h16M18 13v11M14 24h8"
            stroke="#C6A15B"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="logo__text">
        <span className="logo__name">{siteConfig.shortName}</span>
        <span className="logo__sub">Financial Services</span>
      </span>
    </span>
  )
}
