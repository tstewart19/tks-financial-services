import { Link } from 'react-router-dom'
import LegalPage from '../components/LegalPage'
import { siteConfig } from '../data/site.config'

export default function TaxDisclaimer() {
  return (
    <LegalPage
      title="Tax Disclaimer"
      description="Important information about the general nature of tax content on the TKS Financial Services website."
      path="/tax-disclaimer"
      updated="September 2026"
    >
      <h2>General educational information</h2>
      <p>
        The information on this website, including service descriptions, document checklists,
        and answers to frequently asked questions, is provided for general educational purposes
        only. It is meant to help you understand how tax preparation works, not to tell you what
        to do in your specific situation.
      </p>

      <h2>Not individualized advice</h2>
      <p>
        Nothing on this website is individualized tax, legal, accounting, or financial advice.
        Tax rules are detailed, change often, and apply differently depending on your facts. Do
        not act on anything you read here without speaking with a qualified professional who
        knows your complete situation.
      </p>

      <h2>Results depend on your facts and circumstances</h2>
      <p>
        Every return is different. Whether you receive a refund, owe a balance, or qualify for a
        particular credit or deduction depends on your income, withholding, filing status,
        dependents, records, and many other factors. Examples on this website are illustrative
        only.
      </p>

      <h2>No guaranteed outcome</h2>
      <p>
        {siteConfig.businessName} does not guarantee any specific refund amount, tax outcome,
        processing time, or result. We commit to preparing your return accurately based on the
        information you provide and to identifying the credits and deductions for which you
        legally qualify. You are responsible for providing complete and accurate information.
      </p>

      <h2>No client relationship created by this website</h2>
      <p>
        Visiting this website, reading its content, submitting the contact form, or sending us
        an email does not create a client or preparer relationship. That relationship begins
        only after we mutually agree to an engagement and you complete our intake process.
      </p>

      <h2>About our credentials</h2>
      <p>
        {siteConfig.founderName} is a trained tax preparer who continues professional
        education and works with the mentorship of an experienced tax professional. Nothing on
        this website should be read as a claim that {siteConfig.founderName} is a Certified
        Public Accountant, Enrolled Agent, or attorney, unless such a credential is expressly
        stated here in the future. [TODO: Add PTIN or other registration details if the
        business chooses to publish them.]
      </p>

      <h2>Scope of services</h2>
      <p>
        We currently prepare individual and Schedule C returns only. We do not prepare
        corporate, S corporation, or partnership returns, highly complex business returns,
        high-net-worth returns, or advanced tax-planning engagements. If your needs fall
        outside our scope, we will tell you and, where possible, suggest where to look.
      </p>

      <h2>Sensitive information</h2>
      <p>
        Please do not send Social Security numbers, tax documents, or banking information
        through the website, email, text, or social media. Clients receive access to a secure
        portal for that purpose.
      </p>

      <h2>Questions</h2>
      <p>
        If anything here is unclear, email{' '}
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>. See also our{' '}
        <Link to="/privacy-policy">Privacy Policy</Link> and{' '}
        <Link to="/terms">Website Terms</Link>.
      </p>
    </LegalPage>
  )
}
