import { pageMeta } from '@/lib/pageMeta'
import LanternRoom from '@/components/LanternRoom'

export const metadata = { ...pageMeta('/lantern-room', 'The Lantern Room', 'A hidden room in the khayali house. Find three sigils to open it.'), robots: { index: false, follow: true } }

export default function LanternRoomPage() {
  return <LanternRoom />
}
