// The visitor's trail through the house, kept only in their own browser.
// public/house-return.js reads and writes the same key from the standalone rooms.

export const LANTERN_KEY = 'khayali-lanterns-v1'
export const LANTERN_EVENT = 'khayali-lanterns'

export type Lanterns = { rooms: string[]; sigils: string[] }

export function readLanterns(): Lanterns {
  try {
    const saved = JSON.parse(localStorage.getItem(LANTERN_KEY) || '{}')
    return {
      rooms: Array.isArray(saved.rooms) ? saved.rooms.filter((r: unknown) => typeof r === 'string') : [],
      sigils: Array.isArray(saved.sigils) ? saved.sigils.filter((s: unknown) => typeof s === 'string') : [],
    }
  } catch {
    return { rooms: [], sigils: [] }
  }
}

function save(next: Lanterns) {
  try { localStorage.setItem(LANTERN_KEY, JSON.stringify(next)) } catch {}
  window.dispatchEvent(new CustomEvent(LANTERN_EVENT))
  return next
}

export function lightRoom(path: string) {
  const now = readLanterns()
  return now.rooms.includes(path) ? now : save({ ...now, rooms: [...now.rooms, path] })
}

export function collectSigil(id: string) {
  const now = readLanterns()
  return now.sigils.includes(id) ? now : save({ ...now, sigils: [...now.sigils, id] })
}
