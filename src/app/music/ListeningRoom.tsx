"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Search,
  X,
  ExternalLink,
} from "lucide-react";
import { sets, tracks } from "@/data/musicJourneys.json";
import s from "./room.module.css";

type Journey = (typeof sets)[number];
type Song = { id: string; title: string; duration?: number };
const tabs = [
  "Picks",
  "Occasions",
  "5Rhythms",
  "Genres",
  "Stories",
  "Themes",
  "Podcasts",
  "All tracks",
];
const byId = new Map(tracks.map((t) => [t.id, t]));
const featured = [3, 1, 13, 16, 17].map((n) => sets.find((j) => j.art === n)!);
const picks = [1, 16, 13, 17, 3, 8, 4, 12].map((n) =>
  sets.find((j) => j.art === n)!,
);
const clock = (n: number) =>
  [Math.floor(n / 3600) || null, Math.floor(n / 60) % 60, n % 60]
    .filter((x) => x !== null)
    .map((x, i) => String(x).padStart(i ? 2 : 1, "0"))
    .join(":");
const lengthOf = (j: Journey) =>
  clock(j.ids.reduce((n, id) => n + byId.get(id)!.duration, 0));
const cover = (j: Journey) =>
  j.art
    ? "/music/sleeves/" + j.art + ".webp"
    : "https://i.ytimg.com/vi/" + j.ids[0] + "/hqdefault.jpg";
const hash = (name: string) => name.toLowerCase().replaceAll(" ", "-");
const short = (t: string) =>
  t.startsWith("The Search |") ? t.split("|")[1].trim() : t.split(" | ")[0];
const normalize = (t: string) =>
  t.toLowerCase().replace(/[’']/g, "").replace(/[-—]/g, " ");
const triangle = <Play size={16} fill="currentColor" aria-hidden />;

export default function ListeningRoom({ latest }: { latest: Song[] }) {
  const songs: Song[] = [...latest.filter((t) => !byId.has(t.id)), ...tracks];
  const [slide, setSlide] = useState(0);
  const [tab, setTab] = useState("Picks");
  const [query, setQuery] = useState("");
  const [current, setCurrent] = useState<{ journey?: Journey; song?: Song }>(
    {},
  );
  const modal = useRef<HTMLDialogElement>(null);
  const library = useRef<HTMLElement>(null);
  const hero = featured[slide];
  const { journey, song } = current;
  function show(journey?: Journey, song?: Song) {
    setCurrent({ journey, song });
    modal.current?.showModal();
    modal.current?.scrollTo(0, 0);
  }
  useEffect(() => {
    function route() {
      const key = location.hash.slice(1);
      if (key === "house-party" || key === "saturday-afternoon") {
        const party = sets.find(j => hash(j.title) === key);
        if (party) {
          setTab(party.group);
          show(party);
          return;
        }
      }
      if (key === "something-there-is") {
        setTab("Stories");
        show(sets.find(j=>j.id==="PLP8Mh_hQ5ZTI"));
        return;
      }
      const next = tabs.find((t) => hash(t) === key);
      if (next) {
        setTab(next);
        setQuery("");
        library.current?.scrollIntoView({ block: "start" });
      }
    }
    route();
    window.addEventListener("hashchange", route);
    return () => window.removeEventListener("hashchange", route);
  }, []);
  const term = normalize(query.trim());
  const matches = (t: string) => normalize(t).includes(term);
  const grouped = term
    ? sets.filter(
        (j) =>
          matches([j.title, j.tag, j.description, j.group].join(" ")) ||
          j.ids.some((id) => matches(byId.get(id)!.title)),
      )
    : tab === "Picks"
      ? picks
      : sets.filter((j) =>
          tab === "Podcasts" ? j.tag === "Podcast" : j.group === tab,
        );
  const results = term
    ? songs.filter(
        (t) =>
          matches(t.title) ||
          grouped.some((j) => matches(j.title) && j.ids.includes(t.id)),
      )
    : tab === "All tracks"
      ? songs
      : [];
  const related = sets.filter(
    (j) =>
      j !== journey &&
      (song
        ? j.ids.includes(song.id)
        : journey?.ids.some((id) => j.ids.includes(id))),
  );
  function track(t: Song, j?: Journey) {
    return (
      <li key={t.id}>
        <button onClick={() => show(j, t)} aria-current={song?.id === t.id}>
          {triangle}
          <span>{j ? short(t.title) : t.title}</span>
          <small>{t.duration ? clock(t.duration) : "New"}</small>
        </button>
      </li>
    );
  }
  function phases(j: Journey) {
    return (
      j.phases && (
        <div className={s.phases}>
          {j.phases.map((p) => (
            <button key={p.id} onClick={() => show(j, byId.get(p.id))}>
              {p.name} <small>{p.duration}</small>
            </button>
          ))}
        </div>
      )
    );
  }
  return (
    <div className={s.room}>
      <div className={s.wrap}>
        <header className={s.hero}>
          <div>
            <span className={s.label}>The listening room</span>
            <h1>
              Khayali <i>Tunes</i>
            </h1>
            <div aria-live="polite">
              <p>{hero.description}</p>
            </div>
            <div className={s.actions}>
              <button
                className={s.primary}
                onClick={() => show(hero, byId.get(hero.ids[0]))}
              >
                {triangle} Play journey
              </button>
              <button onClick={() => show(hero)}>View tracklist</button>
              <a href="#listen">Spotify ↓</a>
            </div>
          </div>
          <div className={s.deck}>
            <button
              className={s.record}
              aria-label={"Explore " + hero.title}
              onClick={() => show(hero)}
            >
              <img
                src={cover(hero)}
                alt={hero.title}
                width="800"
                height="800"
              />
            </button>
            <div className={s.controls}>
              <button
                aria-label="Previous journey"
                onClick={() =>
                  setSlide((slide + featured.length - 1) % featured.length)
                }
              >
                <ChevronLeft />
              </button>
              {slide + 1} / {featured.length}
              <button
                aria-label="Next journey"
                onClick={() => setSlide((slide + 1) % featured.length)}
              >
                <ChevronRight />
              </button>
            </div>
          </div>
        </header>
        <section ref={library} className={s.library} aria-label="Music library">
          <div className={s.top}>
            <h2>Explore</h2>
            <label>
              <Search size={18} />
              <input
                type="search"
                placeholder="Search Khayali Tunes…"
                aria-label="Search music"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
          </div>
          <nav aria-label="Explore music">
            {tabs.map((t) => (
              <a
                key={t}
                aria-current={!term && t === tab ? "page" : undefined}
                href={"#" + hash(t)}
                onClick={() => {
                  setTab(t);
                  setQuery("");
                }}
              >
                {t}
              </a>
            ))}
          </nav>
          {term && (
            <p role="status">
              {grouped.length} journeys · {results.length} tracks{" "}
              <button className={s.clear} onClick={() => setQuery("")}>
                Clear search
              </button>
            </p>
          )}
          {!term && tab === "Podcasts" && (
            <p>
              For the songs that grew out of the newsletter, follow{" "}
              <a
                className={s.clear}
                href="https://www.youtube.com/playlist?list=PLx1_gH-7FR0-ow7Tk54UNWX9fQVJ8--eU"
              >
                Sociable Systems Interludes ↗
              </a>
            </p>
          )}
          {!term && tab === "5Rhythms" && (
            <p>
              Three waves inspired by Gabrielle Roth’s 5Rhythms®. Keep shuffle
              off for the full hour or choose a rhythm to start there.
            </p>
          )}
          {!term && tab === "All tracks" && (
            <p>
              {songs.length} tracks, newest first. Open a song to find the
              journeys it belongs to.
            </p>
          )}
          <div className={s.grid}>
            {grouped.map((j) => (
              <article key={j.id} className={j.phases ? s.wave : ""}>
                <button
                  className={s.sleeve}
                  onClick={() => show(j)}
                  aria-label={"View " + j.title}
                >
                  <img
                    loading="lazy"
                    src={cover(j)}
                    alt=""
                    className={j.art ? s.square : ""}
                  />
                </button>
                <div className={s.info}>
                  <button onClick={() => show(j)}>
                    <h3>{j.title}</h3>
                  </button>
                  <small>
                    {j.tag || j.group} · {j.ids.length} tracks · {lengthOf(j)}
                  </small>
                  <button
                    className={s.play}
                    aria-label={"Play " + j.title}
                    onClick={() => show(j, byId.get(j.ids[0]))}
                  >
                    {triangle}
                  </button>
                  {(!j.art || tab !== "Picks") && <p>{j.description}</p>}
                  {phases(j)}
                </div>
              </article>
            ))}
          </div>
          {results.length > 0 && (
            <ol className={s.list}>{results.map((t) => track(t))}</ol>
          )}
        </section>
        <aside className={s.notes}>
          <h2>Who turned my objection into a question?</h2>
          <div>
            <p>
              The company’s minutes say the community asked a question and got
              an answer. Someone in the room remembers saying no. I want to know
              how you get from one to the other without anybody having to lie.
            </p>
            <p>
              My AI coauthors are very good at writing tidy summaries. Which
              gives us something to argue about. What would you put in the
              minutes if the person objecting got to train you?
            </p>
            <p>
              In{" "}
              <button onClick={() => show(undefined, byId.get("LucEt9iteMo"))}>
                Many Witnesses
              </button>
              , the clerk’s stamp keeps time at 122 beats a minute.
            </p>
          </div>
        </aside>
        <footer className={s.foot}>
          <p>Music by Liezl Coetzee and her AI collaborators.</p>
          <a href="https://www.youtube.com/@khayali-tunes/playlists">YouTube</a>
          <a href="https://soundcloud.com/khayali">SoundCloud</a>
          <a href="#listen">Spotify</a>
          <a href="/your-song">Your song</a>
          <a href="/song-excavation">Song Excavation</a>
        </footer>
      </div>
      <dialog
        aria-label={journey?.title || song?.title || "Music player"}
        ref={modal}
        className={s.modal}
        onClose={() => setCurrent({})}
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
      >
        <div>
          <button
            className={s.close}
            aria-label="Close player"
            onClick={() => modal.current?.close()}
          >
            <X />
          </button>
          <h2>{journey?.title || song?.title}</h2>
          {song && (
            <iframe
              key={song.id + (journey?.id || "")}
              title={song.title}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              src={
                "https://www.youtube-nocookie.com/embed/" +
                song.id +
                "?autoplay=1&playsinline=1" +
                (journey
                  ? "&list=" +
                    journey.id +
                    "&index=" +
                    journey.ids.indexOf(song.id)
                  : "")
              }
            />
          )}
          {song && journey && <p>{song.title}</p>}
          {journey && <p>{journey.description}</p>}
          <div className={s.actions}>
            {journey && !song && (
              <button
                className={s.primary}
                onClick={() => show(journey, byId.get(journey.ids[0]))}
              >
                {triangle} Play {lengthOf(journey)}
              </button>
            )}
            <a
              target="_blank"
              rel="noreferrer"
              href={
                song
                  ? "https://www.youtube.com/watch?v=" +
                    song.id +
                    (journey ? "&list=" + journey.id : "")
                  : "https://www.youtube.com/playlist?list=" + journey?.id
              }
            >
              Open on YouTube <ExternalLink size={15} />
            </a>
          </div>
          {journey && ["House Party","Saturday Afternoon"].includes(journey.title) && <a href={journey.title==="House Party"?"/visit#late":"/visit"}>← Back to the stoep</a>}
          {journey?.id==="PLP8Mh_hQ5ZTI" && <a href="/something-there-is">← Back to Lania’s flat</a>}
          {journey && phases(journey)}
          {related.length > 0 && (
            <div className={s.related}>
              <h3>{song ? "Also on" : "Shared tracks"}</h3>
              {related.map((j) => (
                <button key={j.id} onClick={() => show(j)}>
                  {j.title} ↗
                </button>
              ))}
            </div>
          )}
          {journey && (
            <ol className={s.list}>
              {journey.ids.map((id) => track(byId.get(id)!, journey))}
            </ol>
          )}
        </div>
      </dialog>
    </div>
  );
}
