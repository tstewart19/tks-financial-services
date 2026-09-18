import { processSteps } from '../data/content'
import './Steps.css'

export default function Steps() {
  return (
    <ol className="steps">
      {processSteps.map((step, i) => (
        <li key={step.title} className="steps__item">
          <span className="steps__num" aria-hidden="true">
            {i + 1}
          </span>
          <div>
            <h3 className="steps__title">{step.title}</h3>
            <p>{step.description}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
