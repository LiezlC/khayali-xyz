'use client'

import { useEffect, useState } from 'react'
import { hiddenRooms, sigils, SIGILS_TO_OPEN } from '@/data/sigils'
import { LANTERN_EVENT, readLanterns, type Lanterns } from '@/lib/lanterns'

export default function LanternRoom() {
  const [trail, setTrail] = useState<Lanterns | null>(null)
  useEffect(() => {
    const sync = () => setTrail(readLanterns())
    sync()
    window.addEventListener(LANTERN_EVENT, sync)
    return () => window.removeEventListener(LANTERN_EVENT, sync)
  }, [])
  if (!trail) return <div className="lantern-room" aria-busy="true" />

  const open = trail.sigils.length >= SIGILS_TO_OPEN

  return <div className={`lantern-room ${open ? 'is-open' : ''}`}>
    <section className="lantern-head">
      <p className="threshold-eyebrow threshold-eyebrow-gold">{open ? 'The Lantern Room' : 'A locked door'}</p>
      <h1>{open ? 'You found the room most people walk past.' : 'This door opens for three sigils.'}</h1>
      <p className="commission-lede">{open
        ? `You have lit ${trail.rooms.length} lanterns on your way here. Behind this door are rooms that no hallway leads to.`
        : `Seven sigils are hidden in the house. You have found ${trail.sigils.length}. They glow at the edge of a room, and you only have to touch one.`}</p>
      <ol className="sigil-row" aria-label="Sigils">
        {sigils.map(s => {
          const got = trail.sigils.includes(s.id)
          return <li key={s.id} className={got ? 'got' : ''}>
            <span className="sigil-row-glyph" aria-hidden="true">{got ? s.glyph : '?'}</span>
            <span className="sigil-row-name">{got ? s.name : s.hint}</span>
          </li>
        })}
      </ol>
    </section>

    {open && <>
      <section className="lantern-rooms" aria-label="Hidden rooms">
        {hiddenRooms.map((room, i) => <a key={room.href} href={room.href} className="lantern-door" style={{ animationDelay: `${i * 60}ms` }}>
          <span className="lantern-door-light" aria-hidden="true" />
          <span className="library-number">{room.note}</span>
          <h2>{room.title}</h2>
        </a>)}
      </section>
      <section className="lantern-thanks">
        <h2>Most people never get this far.</h2>
        <p>If the house has kept you company this long, help keep its lights on.</p>
        <div className="threshold-actions" style={{ justifyContent: 'center' }}>
          <a href="/support" className="house-button">Keep the lights on →</a>
          <a href="/commission" className="atlas-random">Commission a room of your own →</a>
        </div>
      </section>
    </>}
  </div>
}
