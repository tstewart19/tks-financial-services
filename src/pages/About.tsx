import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import CtaBand from '../components/CtaBand'
import FounderPortrait from '../components/FounderPortrait'
import { siteConfig } from '../data/site.config'
import './About.css'

const values = [
  {
    title: 'Accuracy first',
    text: 'Every return is prepared carefully and reviewed before it is filed. Getting it right matters more than getting it fast.',
  },
  {
    title: 'Plain English, always',
    text: 'You should understand what is on your return and why. Ask anything. Nothing is a dumb question.',
  },
  {
    title: 'Responsiveness',
    text: 'You will hear back. Clear communication and status updates are part of the service, not an extra.',
  },
  {
    title: 'Ongoing training',
    text: 'Tax rules change. Tikara continues her professional education and works under the mentorship of an experienced tax professional.',
  },
  {
    title: 'Secure handling',
    text: 'Your documents live in an encrypted client portal. Sensitive information never travels by email or text.',
  },
  {
    title: 'No judgment',
    text: 'Shoebox of receipts? Missed a year? Confused about a notice? You are welcome here exactly as you are.',
  },
]

export default function About() {
  return (
    <>
      <Seo
        title="About Tikara — Houston Tax Preparer for Working Families"
        description="Meet Tikara, founder of TKS Financial Services: a working mom, Chicago native, and Houston resident who makes tax filing feel manageable for busy individuals, families, gig workers, and small business owners."
        path="/about"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: siteConfig.founderName,
            jobTitle: 'Founder & Tax Preparer',
            worksFor: { '@id': `${siteConfig.siteUrl}/#business` },
            homeLocation: { '@type': 'City', name: 'Houston, Texas' },
          },
        ]}
      />

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">About</span>
          <h1>Meet Tikara</h1>
          <p className="lead">
            A working mom, a Chicago native, a Houston resident, and the person who will
            actually pick up when you call about your taxes.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container about-story">
          <div className="about-story__media">
            <FounderPortrait />
          </div>
          <div className="about-story__copy">
            <h2>The short version</h2>
            <p>
              Tikara knows what it is like to juggle. Work, kids, the house, personal goals,
              and the money that has to stretch across all of it. She grew up in Chicago, made
              Houston home, and built TKS Financial Services for people whose lives look a lot
              like hers: full.
            </p>
            <p>
              Taxes were never supposed to feel scary. But for a lot of hardworking people they
              do, partly because nobody ever explained the process, and partly because asking
              questions can feel embarrassing. Tikara started TKS to change that. Her goal is
              simple: prepare your return accurately, claim the credits and deductions you
              legally qualify for, and make sure you leave understanding your own numbers.
            </p>
            <h2>How she works</h2>
            <p>
              Tikara is a trained tax preparer who continues her professional education every
              season and works with the ongoing mentorship of an experienced tax professional.
              That structure means your return gets careful attention and a second set of
              standards behind it. She is organized, responsive, and honest about what TKS does
              and does not handle. If your situation needs a different kind of professional,
              she will tell you.
            </p>
            <h2>Outside of tax season</h2>
            <p>
              You will usually find Tikara cooking, working out, or talking about mental
              health, because taking care of your money and taking care of yourself go
              together. That balance is the whole point. Let&rsquo;s understand the money,
              protect the money, and start building toward something better.
            </p>
            <div className="btn-row btn-row--stack mt-5">
              <Link to="/contact#book" className="btn btn--primary">
                Book an Appointment
              </Link>
              <Link to="/how-it-works" className="btn btn--outline">
                See how it works
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--beige" aria-labelledby="values-title">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">What you can count on</span>
            <h2 id="values-title">The standards behind every return</h2>
          </div>
          <div className="grid grid--3">
            {values.map((v) => (
              <div key={v.title} className="card">
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Want a tax preparer who explains things?"
        text="Book a virtual appointment. Bring your questions. Bring your shoebox. We will sort it out together."
      />
    </>
  )
}
