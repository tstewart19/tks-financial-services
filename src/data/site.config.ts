/**
 * ============================================================
 *  TKS FINANCIAL SERVICES — SITE CONFIGURATION
 * ============================================================
 *
 *  This is the ONE file to edit for everyday business updates.
 *  Change a value here and it updates everywhere on the site.
 *
 *  Anything marked TODO_ is a placeholder that still needs the
 *  real value. Placeholders are shown on the site in an obvious
 *  way so nothing gets missed before launch.
 *
 *  After editing, commit the change to GitHub and Netlify will
 *  rebuild the site automatically.
 * ============================================================
 */

export const PLACEHOLDER = 'TODO_'

export const siteConfig = {
  /** Business identity */
  businessName: 'TKS Financial Services',
  shortName: 'TKS',
  founderName: 'Tikara',
  tagline: 'Tax preparation that fits your real life.',

  /** Location — city/state only. Never publish a home address. */
  city: 'Chicago',
  state: 'Illinois',
  stateAbbr: 'IL',
  serviceArea: 'Virtual tax preparation for clients in Chicago, across Illinois, and nationwide',

  /** Contact details */
  email: 'info.tksfinancialservicesllc@gmail.com',
  phone: '773-519-7692',
  phoneHref: 'tel:+17735197692',

  /** Business hours — edit freely. Shown in the footer and Contact page. */
  hours: [
    { days: 'Monday – Wednesday', time: '8:30 AM – 12:00 PM CT' },
    { days: 'Thursday – Friday', time: '8:30 AM – 6:00 PM CT' },
    { days: 'Saturday', time: 'By appointment only' },
    { days: 'Sunday', time: 'Closed' },
  ],

  /**
   * Booking + client portal links.
   * Replace the TODO_ values with the real URLs (for example a Calendly
   * or Acuity link, and the secure portal login page).
   * All tax-document uploads must go through the portal — never email.
   */
  bookingUrl: 'https://calendly.com/info-tksfinancialservicesllc/30min',
  clientPortalUrl: 'https://form.jotform.com/263468675656172',

  /** Public site URL (used for SEO, sitemap, and social sharing). */
  siteUrl: 'TODO_https://www.tksfinancialservices.com',

  /** Social media — leave a value blank ('') to hide that icon. */
  social: {
    instagram: 'TODO_https://instagram.com/',
    facebook: 'TODO_https://facebook.com/',
    tiktok: '',
    linkedin: '',
  },

  /**
   * Announcement bar (top of every page).
   * Set `enabled: false` to hide it entirely.
   */
  announcement: {
    enabled: true,
    text: 'Now accepting new individual and Schedule C tax clients for the upcoming season.',
    linkText: 'Book an appointment',
    linkTo: '/contact#book',
  },

  /**
   * Testimonials — the section stays hidden until at least one
   * VERIFIED client review is added here with the client's permission.
   * Do not invent reviews.
   */
  testimonials: [] as { quote: string; name: string; detail?: string }[],

  /** Copyright year auto-updates; the founding year is fixed. */
  foundedYear: 2026,
}

export type SiteConfig = typeof siteConfig

/** True when a config value is still an unfilled placeholder. */
export const isPlaceholder = (value: string) =>
  !value || value.startsWith(PLACEHOLDER)

/** Strip the TODO_ prefix for display, e.g. hours that are still tentative. */
export const displayValue = (value: string) =>
  value.startsWith(PLACEHOLDER) ? value.slice(PLACEHOLDER.length) : value
