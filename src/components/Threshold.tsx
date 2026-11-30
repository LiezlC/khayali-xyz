'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { asks, thresholdFor } from '@/data/thresholds'
import { sigils, SIGILS_TO_OPEN } from '@/data/sigils'
import { LANTERN_EVENT, readLanterns, type Lanterns } from '@/lib/lanterns'
import RandomDoor from '@/components/RandomDoor'

/** The end of every room: one door onward, one way to keep the house open. */
export default function Threshold() {
  const path = usePathname() ?? '/'
  const threshold = thresholdFor(path)
  const [trail, setTrail] = useState<Lanterns | null>(null)
  useEffect(() => {
    const sync = () => setTrail(readLanterns())
    sync()
    window.addEventListener(LANTERN_EVENT, sync)
    return () => window.removeEventListener(LANTERN_EVENT, sync)
  }, [path])
  if (!threshold) return null
  const open = (trail?.sigils.length ?? 0) >= SIGILS_TO_OPEN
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
    {trail && trail.rooms.length > 1 && <p className="threshold-trail">
      <span aria-hidden="true">✦</span> {trail.rooms.length} lanterns lit · {trail.sigils.length} of {sigils.length} sigils found
      {open
        ? <a href="/lantern-room">A hidden door is open →</a>
        : <a href="/lantern-room">Something is hidden in this house →</a>}
    </p>}
  </section>
}
