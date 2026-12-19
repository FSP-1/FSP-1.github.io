import type { ReactNode } from 'react'
import { useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'

export function Section({ id, title, subtitle, children }: { id: string; title: string; subtitle?: string; children: ReactNode }) {
  const reduced = useReducedMotion()
  return <section id={id} className="section shell" aria-labelledby={id + '-title'}>
    <m.div className="section-heading" initial={reduced ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.28 }}>
      <h2 id={id + '-title'}>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </m.div>
    {children}
  </section>
}

export function Tags({ tags }: { tags: string[] }) {
  return <ul className="tags">{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
}
