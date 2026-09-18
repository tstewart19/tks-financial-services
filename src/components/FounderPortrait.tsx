import { siteConfig } from '../data/site.config'
import './FounderPortrait.css'

/**
 * Founder photo.
 *
 * TO REPLACE THE PLACEHOLDER:
 *   1. Save Tikara's portrait as  public/images/tikara-portrait.jpg
 *      (recommended: 1200 x 1500 px, portrait orientation, under 300 KB).
 *   2. Optionally add a WebP version at public/images/tikara-portrait.webp
 *      for faster loading — it is used automatically when present.
 *   3. Set HAS_PORTRAIT below to true.
 */
const HAS_PORTRAIT = false

export default function FounderPortrait({ compact = false }: { compact?: boolean }) {
  return (
    <figure className={`portrait${compact ? ' portrait--compact' : ''}`}>
      <div className="portrait__frame">
        {HAS_PORTRAIT ? (
          <picture>
            <source srcSet="/images/tikara-portrait.webp" type="image/webp" />
            <img
              src="/images/tikara-portrait.jpg"
              alt={`${siteConfig.founderName}, founder of ${siteConfig.businessName}, smiling in a bright, calm workspace`}
              width={1200}
              height={1500}
              loading={compact ? 'lazy' : 'eager'}
              decoding="async"
              fetchPriority={compact ? 'auto' : 'high'}
            />
          </picture>
        ) : (
          <div
            className="portrait__placeholder"
            role="img"
            aria-label={`Portrait placeholder for ${siteConfig.founderName}, founder of ${siteConfig.businessName}`}
          >
            <svg viewBox="0 0 400 500" className="portrait__art" aria-hidden="true">
              <defs>
                <linearGradient id="pgrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#174C3C" />
                  <stop offset="1" stopColor="#0E352A" />
                </linearGradient>
              </defs>
              <rect width="400" height="500" fill="url(#pgrad)" />
              <circle cx="330" cy="70" r="110" fill="#C6A15B" opacity="0.18" />
              <circle cx="60" cy="440" r="90" fill="#EADFCB" opacity="0.14" />
              <path
                d="M60 470c0-70 60-120 140-120s140 50 140 120"
                fill="#EADFCB"
                opacity="0.35"
              />
              <circle cx="200" cy="250" r="70" fill="#EADFCB" opacity="0.35" />
              <path
                d="M120 120c10-30 40-40 80-40s70 10 80 40"
                stroke="#C6A15B"
                strokeWidth="6"
                strokeLinecap="round"
                fill="none"
                opacity="0.6"
              />
            </svg>
            <span className="portrait__label">
              Founder photo
              <small>Replace with Tikara&rsquo;s portrait</small>
            </span>
          </div>
        )}
      </div>
      {!compact && (
        <figcaption className="portrait__caption">
          <strong>{siteConfig.founderName}</strong>
          <span>Founder, {siteConfig.businessName}</span>
        </figcaption>
      )}
    </figure>
  )
}
