'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { sigils, SIGILS_TO_OPEN } from '@/data/sigils'
import { collectSigil, lightRoom, readLanterns } from '@/lib/lanterns'

/** Lights a lantern for each room visited, and shows a sigil where one is hidden. */
export default function SigilSpot() {
  const path = usePathname() ?? '/'
  const sigil = sigils.find(s => s.path === path)
  const [found, setFound] = useState(true)
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    lightRoom(path)
    setFound(sigil ? readLanterns().sigils.includes(sigil.id) : true)
    setToast(null)
  }, [path, sigil])

  if (!sigil || (found && !toast)) return null

  const take = () => {
    const now = collectSigil(sigil.id)
    setFound(true)
    const count = now.sigils.length
    setToast(count >= SIGILS_TO_OPEN
      ? `You found ${sigil.name}. ${count} of ${sigils.length}. A hidden door has opened.`
      : `You found ${sigil.name}. ${count} of ${sigils.length}. ${SIGILS_TO_OPEN - count} more and a hidden door opens.`)
  }

  return <>
    {!found && <button type="button" className="sigil" onClick={take} aria-label={`A glowing sigil: collect ${sigil.name}`}>{sigil.glyph}</button>}
    {toast && <div className="sigil-toast" role="status">
      <span className="sigil-toast-glyph" aria-hidden="true">{sigil.glyph}</span>
      <p>{toast}</p>
      {readLanterns().sigils.length >= SIGILS_TO_OPEN
        ? <a href="/lantern-room">Enter the Lantern Room →</a>
        : <a href="/lantern-room">See the clues →</a>}
      <button type="button" onClick={() => setToast(null)} aria-label="Close">×</button>
    </div>}
  </>
}
