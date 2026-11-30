// Templates remount on every navigation, so each room fades in as you step through its door.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="room-arrive">{children}</div>
}
