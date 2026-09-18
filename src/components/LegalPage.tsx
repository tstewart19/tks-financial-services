import type { ReactNode } from 'react'
import Seo from './Seo'

interface Props {
  title: string
  description: string
  path: string
  updated: string
  children: ReactNode
}

/** Shared shell for Privacy Policy, Website Terms, and Tax Disclaimer. */
export default function LegalPage({ title, description, path, updated, children }: Props) {
  return (
    <>
      <Seo title={title} description={description} path={path} />
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Legal</span>
          <h1>{title}</h1>
          <p className="lead">Last updated: {updated}</p>
        </div>
      </section>
      <section className="section">
        <div className="container container--prose prose">
          <div className="notice" style={{ marginBottom: '2rem' }}>
            <strong>Draft notice:</strong> this page contains general starter language prepared
            for TKS Financial Services. It must be reviewed by the business owner and a
            qualified attorney before it is treated as final. Remove this notice once approved.
          </div>
          {children}
        </div>
      </section>
    </>
  )
}
