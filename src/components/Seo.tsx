import { useEffect } from 'react'
import { siteConfig, isPlaceholder } from '../data/site.config'

interface SeoProps {
  title: string
  description: string
  path: string
  /** Extra JSON-LD objects for this page */
  jsonLd?: object[]
  noIndex?: boolean
}

const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

const setLink = (rel: string, href: string) => {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/**
 * Per-page <head> management: title, description, canonical,
 * Open Graph / Twitter cards, robots, and JSON-LD structured data.
 */
export default function Seo({ title, description, path, jsonLd = [], noIndex }: SeoProps) {
  useEffect(() => {
    const base = isPlaceholder(siteConfig.siteUrl)
      ? window.location.origin
      : siteConfig.siteUrl.replace(/\/$/, '')
    const url = `${base}${path}`
    const fullTitle = `${title} | ${siteConfig.businessName}`
    const image = `${base}/images/og-image.jpg`

    document.title = fullTitle
    setMeta('name', 'description', description)
    setMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow')
    setLink('canonical', url)

    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:site_name', siteConfig.businessName)
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', image)
    setMeta('property', 'og:locale', 'en_US')

    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', image)

    // Structured data
    document.head.querySelectorAll('script[data-seo-jsonld]').forEach((n) => n.remove())
    const business = {
      '@context': 'https://schema.org',
      '@type': ['ProfessionalService', 'LocalBusiness'],
      '@id': `${base}/#business`,
      name: siteConfig.businessName,
      description:
        'Virtual, judgment-free individual and Schedule C tax preparation for busy individuals, working families, gig workers, and small business owners in Chicago, Illinois and nationwide.',
      url: base,
      image,
      email: siteConfig.email,
      telephone: `+1-${siteConfig.phone}`,
      founder: { '@type': 'Person', name: siteConfig.founderName },
      address: {
        '@type': 'PostalAddress',
        addressLocality: siteConfig.city,
        addressRegion: siteConfig.stateAbbr,
        addressCountry: 'US',
      },
      areaServed: [
        { '@type': 'City', name: 'Chicago' },
        { '@type': 'State', name: 'Illinois' },
        { '@type': 'Country', name: 'United States' },
      ],
      priceRange: '$$',
      knowsAbout: [
        'Individual income tax preparation',
        'Schedule C tax preparation',
        'Gig worker tax preparation',
        'Tax preparation for beauty professionals and barbers',
        'Senior tax preparation',
      ],
      sameAs: Object.values(siteConfig.social).filter((u) => u && !isPlaceholder(u)),
    }
    const all = [business, ...jsonLd]
    all.forEach((obj) => {
      const s = document.createElement('script')
      s.type = 'application/ld+json'
      s.setAttribute('data-seo-jsonld', '')
      s.text = JSON.stringify(obj)
      document.head.appendChild(s)
    })
  }, [title, description, path, jsonLd, noIndex])

  return null
}
