import { Link } from 'react-router-dom'
import { BookingLink } from './CtaLinks'

interface Props {
  title?: string
  text?: string
}

export default function CtaBand({
  title = 'Ready to make tax filing feel more manageable?',
  text = 'Book a virtual appointment and let’s get your return done accurately, explained clearly, and off your plate.',
}: Props) {
  return (
    <section className="section section--dark cta-band" aria-labelledby="cta-band-title">
      <div className="container container--narrow text-center">
        <h2 id="cta-band-title">{title}</h2>
        <p className="lead">{text}</p>
        <div className="btn-row btn-row--stack cta-band__btns">
          <BookingLink variant="gold" />
          <Link to="/contact" className="btn btn--outline-light">
            Contact TKS
          </Link>
        </div>
      </div>
    </section>
  )
}
