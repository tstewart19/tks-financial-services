# TKS Financial Services — Website

Mobile-first marketing website for **TKS Financial Services**, a virtual tax-preparation
business in Houston, Texas. Built with React + Vite + TypeScript, hosted on Netlify.

- **Live site:** _add the Netlify URL here after the first deploy_
- **Stack:** React 19, React Router 7, Vite 8, TypeScript, plain CSS (no UI framework)
- **Forms:** Netlify Forms (contact form, honeypot spam protection, custom thank-you page)
- **No backend, no database, no environment variables required**

---

## Quick start (local development)

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install        # install dependencies (first time only)
npm run dev        # start the dev server → http://localhost:5173
```

Other commands:

```bash
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build locally → http://localhost:4173
npm run typecheck  # TypeScript check only
```

---

## Updating content (the everyday stuff)

### 1. Business info, links, hours, announcement bar → `src/data/site.config.ts`

This is the **one file** for day-to-day updates. It controls:

| Setting | What it changes |
|---|---|
| `email`, `phone`, `phoneHref` | Every email/phone link on the site |
| `hours` | Footer and Contact page hours |
| `bookingUrl` | Every "Book an Appointment" button |
| `clientPortalUrl` | Every "Client Portal" link |
| `siteUrl` | SEO canonical URLs and social-sharing links |
| `social` | Footer social icons (leave a value as `''` to hide it) |
| `announcement` | Top announcement bar text; set `enabled: false` to hide it |
| `testimonials` | Testimonial section (hidden until at least one verified review is added) |

Any value starting with `TODO_` is a placeholder. The site handles placeholders gracefully
(for example, the booking button routes to the Contact page until the real URL is set), but
they should all be replaced before launch.

### 2. Service descriptions, FAQs, process steps → `src/data/content.ts`

Plain-English copy for services, the "Who we help" cards, the six-step process, FAQs, and the
"Why choose TKS" benefits. Edit the text; no code knowledge needed.

### 3. Legal pages → `src/pages/PrivacyPolicy.tsx`, `Terms.tsx`, `TaxDisclaimer.tsx`

Starter language only. Each page shows a "draft notice" box at the top — remove it from
`src/components/LegalPage.tsx` once an attorney has reviewed the text.

### 4. Replacing the founder photo

1. Save the portrait as `public/images/tikara-portrait.jpg` (recommended 1200×1500 px,
   portrait orientation, under 300 KB). Optionally add `tikara-portrait.webp` too.
2. Open `src/components/FounderPortrait.tsx` and change `HAS_PORTRAIT = false` to `true`.

### 5. Social-sharing image

Replace `public/images/og-image.jpg` (1200×630 px) with a branded image whenever ready.

### 6. Logo

The wordmark is text-based (`src/components/Logo.tsx`). To use a logo file, drop it in
`public/images/` and swap the component contents for an `<img>` with the business name as alt.

After any change: commit and push to GitHub. Netlify rebuilds automatically.

---

## Project structure

```
├── index.html                 # HTML shell, font loading, favicon links
├── netlify.toml               # Build command, SPA redirect, security headers
├── public/
│   ├── forms.html             # Static form definition so Netlify detects the contact form
│   ├── robots.txt, sitemap.xml
│   ├── favicon.svg / .ico, apple-touch-icon.png, site.webmanifest
│   └── images/og-image.jpg    # Social-sharing image
└── src/
    ├── data/
    │   ├── site.config.ts     # ★ Business info + links (edit this)
    │   └── content.ts         # ★ Services, FAQs, steps, benefits (edit this)
    ├── components/            # Header, Footer, StickyCta, Seo, FaqList, Steps, etc.
    ├── pages/                 # One file per route
    └── styles/global.css      # Design tokens (colors, type, spacing) + base styles
```

Routes: `/`, `/services`, `/about`, `/how-it-works`, `/faqs`, `/contact`, `/thank-you`,
`/privacy-policy`, `/terms`, `/tax-disclaimer`, and a custom 404 for anything else.

---

## Deploying to Netlify

### First-time setup

1. Push this repository to GitHub.
2. In Netlify: **Add new site → Import an existing project → GitHub** → choose this repo.
3. Netlify reads `netlify.toml` automatically:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Node version: 22
4. Click **Deploy**. The first build takes about a minute.

### Contact form (Netlify Forms)

Netlify detects the form from `public/forms.html` during the build. After the first deploy:

1. In the Netlify dashboard go to **Forms** and confirm a form named **contact** appears.
2. Under **Forms → Form notifications**, add an email notification to
   `info.tksfinancialservicesllc@gmail.com` so submissions arrive by email.
3. Submit a test message from the live site and confirm it lands in Forms and in email.

Netlify's free tier includes 100 form submissions per month. Spam is filtered by the
honeypot field plus Netlify's built-in Akismet filtering. No paid tools are required.

### Custom domain + HTTPS

1. **Domain management → Add a domain** → enter the domain (for example `tksfinancialservices.com`).
2. Follow Netlify's DNS instructions at the registrar (Porkbun): either point nameservers to
   Netlify DNS, or add the A/CNAME records Netlify shows.
3. Once DNS propagates (minutes to a few hours), Netlify issues a free Let's Encrypt
   certificate automatically. Confirm **HTTPS → Certificate: Active** and that
   **Force HTTPS** is on.
4. Update `siteUrl` in `src/data/site.config.ts`, and the domain in `public/robots.txt`
   and `public/sitemap.xml`. Commit and push.

### Environment variables

None are needed. See `.env.example` if a public key is ever added later.

### Checking a deploy

- **Deploys** tab → the latest deploy should say **Published**.
- Open the site and click through every nav link, the booking button, the portal link,
  the footer legal links, and a bad URL (should show the custom 404).
- Send a test contact-form message and confirm the thank-you page appears.

---

## Accessibility & performance notes

- Semantic HTML, one `h1` per page, ordered headings, skip link, visible focus rings.
- Mobile menu is keyboard-operable (Escape closes it) and locks background scroll.
- FAQ accordions use native `<details>`, so they work without JavaScript.
- Reduced-motion preference disables transitions.
- Secondary pages are code-split and load on demand; framework code is cached separately.
- Fonts load with `display=swap`; images use explicit dimensions and lazy loading.

## Security notes

- The contact form rejects messages that look like they contain SSNs or account numbers,
  and the page tells visitors to use the secure client portal for anything sensitive.
- No taxpayer data is stored or processed by this site. Document uploads happen only
  through the external client portal.
- Never commit API keys, credentials, or client data to this repository.
