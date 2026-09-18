import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import CtaBand from '../components/CtaBand'
import FaqList from '../components/FaqList'
import { faqs } from '../data/content'

export default function Faqs() {
  return (
    <>
      <Seo
        title="Tax Preparation FAQs — Documents, Pricing, Timing & Virtual Filing"
        description="Answers to common questions about working with TKS Financial Services: who we serve, virtual filing, documents needed, Schedule C returns, pricing, payment, timing, and how you know your return was filed."
        path="/faqs"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: { '@type': 'Answer', text: f.answer },
            })),
          },
        ]}
      />

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">FAQs</span>
          <h1>Questions people actually ask</h1>
          <p className="lead">
            Straight answers about the process, the paperwork, and the cost. If yours is not
            here, <Link to="/contact">just ask</Link>.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          <FaqList items={faqs} openFirst />
          <p className="muted mt-6">
            The answers above are general information, not individualized tax advice. Your
            results depend on your specific facts and circumstances. See our{' '}
            <Link to="/tax-disclaimer">tax disclaimer</Link>.
          </p>
        </div>
      </section>

      <CtaBand
        title="Still have a question?"
        text="Send a quick message or book an appointment. We would rather answer now than have you guess."
      />
    </>
  )
}
