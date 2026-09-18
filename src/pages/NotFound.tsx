import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { BookingLink } from '../components/CtaLinks'

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page Not Found"
        description="The page you are looking for does not exist."
        path="/404"
        noIndex
      />
      <section className="section">
        <div className="container container--narrow text-center">
          <span className="eyebrow">Error 404</span>
          <h1>That page went missing.</h1>
          <p className="lead">
            The link may be old or mistyped. Here are a few places that might help.
          </p>
          <div className="btn-row btn-row--stack mt-6" style={{ justifyContent: 'center' }}>
            <Link to="/" className="btn btn--primary">
              Go to the homepage
            </Link>
            <Link to="/services" className="btn btn--outline">
              See services
            </Link>
            <BookingLink variant="outline" />
          </div>
        </div>
      </section>
    </>
  )
}
