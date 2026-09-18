import { Link } from 'react-router-dom'
import LegalPage from '../components/LegalPage'
import { siteConfig } from '../data/site.config'

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="How TKS Financial Services collects, uses, and protects information submitted through this website."
      path="/privacy-policy"
      updated="September 2026"
    >
      <h2>Who we are</h2>
      <p>
        {siteConfig.businessName} (&ldquo;TKS,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;) is a
        tax-preparation business based in {siteConfig.city}, {siteConfig.state}. This policy
        explains what information this website collects, how we use it, and the choices you
        have. It applies to this website only. Information you share with us as a client is
        also protected by the confidentiality rules that apply to tax-return preparers,
        including Internal Revenue Code section 7216 and applicable federal privacy
        requirements.
      </p>

      <h2>Information we collect through this website</h2>
      <h3>Information you give us</h3>
      <p>
        When you use the contact form, we collect your name, email address, phone number
        (optional), preferred contact method, the service you are interested in, whether you
        are a new or returning client, and the message you write. Please do not include Social
        Security numbers, tax documents, bank or card details, or other sensitive personal
        information in the contact form. That information is collected only through our secure
        client portal after you become a client.
      </p>
      <h3>Information collected automatically</h3>
      <p>
        Our hosting provider may collect standard technical information such as your IP
        address, browser type, device type, pages viewed, and the date and time of your visit,
        for security and to keep the website running. We do not currently use advertising
        trackers on this website. [TODO: If analytics or other tracking tools are added later,
        list them here.]
      </p>

      <h2>How we use your information</h2>
      <ul>
        <li>To respond to your questions and requests for quotes.</li>
        <li>To schedule appointments and communicate with you about our services.</li>
        <li>To operate, secure, and improve the website.</li>
        <li>To comply with legal obligations.</li>
      </ul>
      <p>We do not sell your personal information.</p>

      <h2>Who we share information with</h2>
      <p>
        We share information only with service providers that help us run the website and the
        business, such as our website host (Netlify, which processes contact-form submissions),
        our scheduling tool, our email provider, and our secure client-portal provider. These
        providers may only use your information to provide services to us. We may also share
        information when required by law or to protect our rights.
      </p>

      <h2>Third-party links</h2>
      <p>
        This website links to third-party services such as our online scheduling tool, the
        client portal, and social-media platforms. Those services have their own privacy
        policies, and we encourage you to read them.
      </p>

      <h2>How we protect information</h2>
      <p>
        The website is served over HTTPS. Client tax documents and sensitive identifiers are
        collected only through an encrypted client portal designed for that purpose. No method
        of transmission or storage is completely secure, so we cannot guarantee absolute
        security, but we take reasonable steps to protect the information we hold.
      </p>

      <h2>How long we keep information</h2>
      <p>
        Contact-form submissions are kept as long as needed to respond to you and for
        reasonable business record-keeping. Client records are kept for the periods required by
        federal and state law.
      </p>

      <h2>Your choices</h2>
      <p>
        You may ask us to correct or delete the personal information you submitted through the
        website by emailing <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>. We
        will honor your request unless we are required to keep the information by law.
      </p>

      <h2>Children</h2>
      <p>
        This website is not directed to children under 13, and we do not knowingly collect
        personal information from them.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this policy from time to time. The &ldquo;last updated&rdquo; date at the
        top of the page shows when it last changed.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy? Email{' '}
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or call{' '}
        <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>. See also our{' '}
        <Link to="/terms">Website Terms</Link> and <Link to="/tax-disclaimer">Tax Disclaimer</Link>.
      </p>
    </LegalPage>
  )
}
