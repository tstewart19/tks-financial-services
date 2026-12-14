import { Link } from 'react-router-dom'
import LegalPage from '../components/LegalPage'
import { siteConfig } from '../data/site.config'

export default function Terms() {
  return (
    <LegalPage
      title="Website Terms"
      description="Terms of use for the TKS Financial Services website."
      path="/terms"
      updated="September 2026"
    >
      <h2>Acceptance of these terms</h2>
      <p>
        By using this website you agree to these Website Terms and to our{' '}
        <Link to="/privacy-policy">Privacy Policy</Link>. If you do not agree, please do not use
        the site.
      </p>

      <h2>Information only, not advice</h2>
      <p>
        Content on this website is general educational information about tax preparation. It
        is not individualized tax, legal, accounting, or financial advice, and it does not take
        your specific facts into account. Please read our{' '}
        <Link to="/tax-disclaimer">Tax Disclaimer</Link>.
      </p>

      <h2>No client relationship through the website</h2>
      <p>
        Visiting this website, sending a contact-form message, emailing us, or booking an
        appointment does not by itself make you a client of {siteConfig.businessName}. A client
        relationship begins only when we both agree to the engagement, typically through a
        written engagement letter, and you have completed our intake process.
      </p>

      <h2>Services we offer</h2>
      <p>
        {siteConfig.businessName} currently prepares individual income-tax returns and Schedule
        C returns. We do not prepare corporate, S corporation, or partnership returns, or highly
        complex or high-net-worth returns. We may decline any engagement at our discretion.
        Pricing depends on the forms, schedules, states, and complexity involved and is
        confirmed before work begins.
      </p>

      <h2>Sensitive information</h2>
      <p>
        Do not submit Social Security numbers, tax documents, bank or card information, or
        other sensitive personal information through the website contact form, email, text,
        or social media. Sensitive information should be shared only through the secure client
        portal we provide to clients. We are not responsible for sensitive information sent
        through channels we have asked you not to use.
      </p>

      <h2>Acceptable use</h2>
      <p>
        You agree not to misuse the website, including by attempting to gain unauthorized
        access, submitting spam or malicious content, scraping content, or interfering with the
        site&rsquo;s operation.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The text, design, and graphics on this website belong to {siteConfig.businessName}{' '}
        unless otherwise noted. You may view and print pages for personal, non-commercial use.
        Any other use requires our written permission.
      </p>

      <h2>Third-party links and services</h2>
      <p>
        The website links to third-party services (for example, scheduling, the client portal,
        and social-media platforms). We do not control those services and are not responsible
        for their content, availability, or privacy practices.
      </p>

      <h2>Disclaimer of warranties</h2>
      <p>
        The website is provided &ldquo;as is&rdquo; and &ldquo;as available.&rdquo; We try to
        keep the content accurate and current, but we make no warranties about its
        completeness, accuracy, or reliability, or that the website will be uninterrupted or
        error-free.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, {siteConfig.businessName} will not be liable for
        any indirect, incidental, or consequential damages arising from your use of, or inability
        to use, this website or its content. [TODO: Attorney to confirm limitation language
        appropriate under Illinois law.]
      </p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of the State of Illinois, without regard to its
        conflict-of-laws rules. [TODO: Attorney to confirm venue and dispute-resolution
        provisions.]
      </p>

      <h2>Changes</h2>
      <p>
        We may update these terms at any time. Continued use of the website after changes are
        posted means you accept the updated terms.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms? Email{' '}
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
      </p>
    </LegalPage>
  )
}
