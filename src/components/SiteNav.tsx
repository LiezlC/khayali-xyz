'use client'

import { useState, useEffect } from 'react'
import { useImmersion } from './Immersion'
import SalonLink from './SalonLink'
import { Menu, X, Pause, Play } from 'lucide-react'

/**
 * Site navigation.
 *
 * Desktop (xl+): the inline link row. It needs ~795px of runway, so it only
 * switches on at 1280px — at the old `md` breakpoint the row overflowed the
 * viewport and pushed the whole document sideways on tablets.
 * Below xl: a hamburger button that opens a full-height drawer listing every
 * room — so the long tail (Creative, World Workshop, Soulspaces) that
 * never fit in the desktop bar is reachable in two taps.
 *
 * The header and writing tabs hold a fixed 9rem height, published as `--nav-h` in globals.css,
 * so full-bleed routes like the Observatory can size against it.
 *
 * Lives as a client component so the root layout can stay server-rendered;
 * only this interactive sliver ships JS.
 */

// Primary links — the ones that show in the desktop bar.
const primaryLinks = [
  { href: '/music', label: 'Tunes', hover: 'hover:text-pink-400', bold: true },
  { href: '/podcasts', label: 'Podcasts', hover: 'hover:text-teal-300', bold: true },
  { href: '/wander', label: 'Wander', hover: 'hover:text-amber-300', bold: true },
  { href: '/song-excavation', label: 'Song Excavation', hover: 'hover:text-pink-400', bold: true },
  { href: '/playspace', label: 'Playspace', hover: 'hover:text-amber-300', bold: true },
  { href: '/blogs', label: 'Blogs', hover: 'hover:text-purple-400' },
  { href: '/observatory', label: 'Observatory', hover: 'hover:text-blue-400' },
  { href: '/labs', label: 'Labs', hover: 'hover:text-amber-300' },
  { href: '/search', label: 'Search', hover: 'hover:text-purple-400' },
]

// The extra rooms — desktop has no space for these, but the mobile drawer does.
const moreRooms = [
  { href: '/utopai', label: 'UtopAI', hover: 'hover:text-teal-400' },
  { href: '/creative', label: 'Creative Nexus', hover: 'hover:text-amber-400' },
  { href: '/worldworkshop', label: 'World Workshop', hover: 'hover:text-teal-400' },
  { href: '/soulspaces', label: 'Soulspaces', hover: 'hover:text-indigo-400' },
]

export default function SiteNav() {
  const [open, setOpen] = useState(false)

  // Lock body scroll while the drawer is open, and close on Escape.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const { paused, reduced, toggle } = useImmersion()
  return (
    <header className="border-b border-gray-800 relative z-40">
      <nav className="container h-24 flex items-center" aria-label="Main navigation">
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center gap-1">
          <a
            href="/"
            className="font-serif text-2xl lowercase tracking-tight text-[var(--cream-bright)] hover:text-white transition-colors"
            aria-label="khayali — home"
          >
            khayali
          </a>

          {!reduced && <button type="button" onClick={toggle} className="grid h-10 w-9 place-items-center rounded-full text-amber-200 hover:bg-white/10" aria-label={paused?'Resume motion':'Pause motion'} title={paused?'Resume motion':'Pause motion'}>
            {paused ? <Play size={15}/> : <Pause size={15}/>}
          </button>}
          </div>
          {/* Desktop links — the full row only fits from xl up */}
          <div className="hidden xl:flex items-center space-x-5">
            {primaryLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`${l.hover} transition-colors ${l.bold ? 'font-semibold' : ''}`}
              >
                {l.label}
              </a>
            ))}
            <a href="/support" className="text-pink-300 hover:text-pink-200 transition-colors">Support</a>
            <a
              href="https://sociable.systems"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-400 hover:text-teal-400 transition-colors"
              aria-label="Sociable Systems (opens in new tab)"
            >
              Sociable Systems ↗
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="xl:hidden p-2 -mr-2 text-gray-200 hover:text-pink-400 transition-colors"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-drawer"
          >
            <Menu size={26} aria-hidden="true" />
          </button>
        </div>
      </nav>

      <nav className="h-12 border-t border-gray-800 bg-teal-950/20" aria-label="Books and writing">
        <div className="container mx-auto flex h-full items-center gap-1 min-[390px]:gap-3 sm:gap-6 px-2 sm:px-3 text-[10px] min-[370px]:text-xs sm:text-sm">
          <SalonLink className="flex min-h-11 items-center whitespace-nowrap text-amber-200" />
          <a href="/something-there-is" className="whitespace-nowrap font-semibold text-[var(--cream)] hover:text-amber-200 transition-colors">Something There Is</a>
          <a href="https://medium.com/@liezlc_48039" target="_blank" rel="noopener noreferrer" className="hidden sm:block whitespace-nowrap text-teal-200 hover:text-teal-100 transition-colors" aria-label="Medium (opens in new tab)">Medium ↗</a>
          <a href="/commission" className="ml-auto whitespace-nowrap font-semibold text-amber-300 hover:text-amber-200 transition-colors">Commission<span className="hidden sm:inline"> the house</span></a>
        </div>
      </nav>

      {/* Mobile drawer + backdrop */}
      {open && (
        <div className="xl:hidden fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div
            id="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="absolute right-0 top-0 h-full w-[82%] max-w-xs bg-gray-900 border-l border-gray-800 shadow-2xl flex flex-col overflow-y-auto"
          >
            <div className="flex items-center justify-between px-5 py-6 border-b border-gray-800">
              <span className="font-serif text-xl lowercase text-[var(--cream-bright)]">
                khayali
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-2 -mr-2 text-gray-300 hover:text-pink-400 transition-colors"
                aria-label="Close menu"
              >
                <X size={26} aria-hidden="true" />
              </button>
            </div>

            <nav className="flex flex-col px-2 py-4" aria-label="Mobile navigation">
              {primaryLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`px-4 py-3 rounded-lg text-lg ${l.hover} hover:bg-gray-800/60 transition-colors ${l.bold ? 'font-semibold' : ''}`}
                >
                  {l.label}
                </a>
              ))}

              <div className="mt-4 mb-1 px-4 text-xs uppercase tracking-[0.2em] text-gray-400">
                More rooms
              </div>
              {moreRooms.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`px-4 py-3 rounded-lg text-lg ${l.hover} hover:bg-gray-800/60 transition-colors`}
                >
                  {l.label}
                </a>
              ))}

              <a href="/support" onClick={() => setOpen(false)} className="mt-4 mx-2 px-4 py-3 rounded-lg text-base font-semibold text-pink-200 bg-pink-600/15 border border-pink-500/30 hover:bg-pink-600/25 transition-colors">Keep the lights on</a>

              <a
                href="https://sociable.systems"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="mt-4 mx-2 px-4 py-3 rounded-lg text-sm text-gray-400 hover:text-teal-400 border border-gray-800 hover:border-teal-500/40 transition-colors"
                aria-label="Sociable Systems (opens in new tab)"
              >
                Sociable Systems ↗
              </a>
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}
