import { useEffect, useState } from "react";
import { useImmersion } from "@/components/Immersion";

const key = "khayali-visit-clock-v1";
const span = 90000;
const hours = ["noon", "dusk", "fire", "dawn"] as const;
type Hour = typeof hours[number];

export function useHouseClock() {
  const { paused } = useImmersion();
  const [start, setStart] = useState<number | null>(null);
  const [hour, setHour] = useState<Hour>("noon");
  const [held, hold] = useState(false);
  useEffect(() => {
    let origin = Date.now();
    try {
      const saved = Number(sessionStorage.getItem(key));
      if (Number.isSafeInteger(saved) && saved > 0 && saved <= origin) origin = saved;
    } catch {}
    if (["#late", "#fireside"].includes(location.hash)) origin = Date.now() - 2 * span;
    setStart(origin);
    setHour(hours[Math.floor(Math.max(0, Date.now() - origin) / span) % 4]);
  }, []);
  useEffect(() => {
    if (start === null) return;
    try { sessionStorage.setItem(key, String(start)); } catch {}
    if (paused || held) return;
    let timer: number;
    function tick() {
      clearTimeout(timer);
      const elapsed = Math.max(0, Date.now() - start!);
      setHour(hours[Math.floor(elapsed / span) % hours.length]);
      if (!document.hidden) timer = window.setTimeout(tick, span - elapsed % span);
    }
    tick();
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [start, paused, held]);
  function choose(h: Hour) {
    setHour(h);
    hold(true);
    setStart(Date.now() - hours.indexOf(h) * span);
  }
  return { hour, choose, control: paused ? null : (
    <button className="rounded-full border border-current px-4 py-2 text-sm hover:underline"
      onClick={() => {
        if (held) setStart(Date.now() - hours.indexOf(hour) * span);
        hold(!held);
      }}>
      {held ? "Let time pass" : "Stay a while"}
    </button>
  ) };
}
export type HouseClock = ReturnType<typeof useHouseClock>;
