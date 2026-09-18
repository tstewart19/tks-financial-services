import type { FAQ } from '../data/content'
import './FaqList.css'

/**
 * Accessible accordion using native <details>/<summary>.
 * Works without JavaScript and respects reduced motion.
 */
export default function FaqList({ items, openFirst = false }: { items: FAQ[]; openFirst?: boolean }) {
  return (
    <div className="faq">
      {items.map((item, i) => (
        <details key={item.question} className="faq__item" open={openFirst && i === 0}>
          <summary className="faq__q">
            <span>{item.question}</span>
            <span className="faq__chev" aria-hidden="true" />
          </summary>
          <div className="faq__a">
            <p>{item.answer}</p>
          </div>
        </details>
      ))}
    </div>
  )
}
