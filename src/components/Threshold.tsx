'use client'

import { usePathname } from 'next/navigation'
import { asks, thresholdFor } from '@/data/thresholds'
import RandomDoor from '@/components/RandomDoor'

/** The end of every room: one door onward, one way to keep the house open. */
export default function Threshold() {
  const path = usePathname() ?? '/'
  const threshold = thresholdFor(path)
  if (!threshold) return null
  const { next } = threshold
  const ask = asks[threshold.ask]
  const external = ask.external ? { target: '_blank', rel: 'noopener noreferrer' } : {}

  return <section className="threshold" aria-label="Where to go next">
    <div className="threshold-inner">
      <a href={next.href} className="threshold-door">
        <span className="threshold-eyebrow">The next door</span>
        <span className="threshold-title">{next.title} <span aria-hidden="true">→</span></span>
        <span className="threshold-line">{next.line}</span>
      </a>
      <div className="threshold-ask">
        <span className="threshold-eyebrow threshold-eyebrow-gold">{ask.eyebrow}</span>
        <h2 className="threshold-title">{ask.title}</h2>
        <p className="threshold-line">{ask.line}</p>
        <div className="threshold-actions">
          <a href={ask.href} className="house-button" {...external}>{ask.cta}{ask.external ? ' ↗' : ' →'}</a>
          <RandomDoor className="atlas-random" />
        </div>
      </div>
    </div>
  </section>
}
