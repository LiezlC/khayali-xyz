import SongPlayer from "@/components/SongPlayer";
import cues from "@/data/dingDongGold.json";
const frames = [
  [0, 6, "Christmas bells above the rooftops"],
  [17, 17, "Scrooge under a gold bauble"],
  [26, 26, "A worker at a screen of colored tiles"],
  [41, 41, "A star above a stack of Christmas ornaments"],
  [57, 57, "A tree made of golden rings"],
  [76, 76, "A ghost drags a chain of ornaments"],
  [91, 91, "The choir at a long table"],
  [106, 106, "A spiral of lights over the town"],
  [124, 124, "A corridor between server racks"],
  [144, 144, "The counting house in miniature"],
  [165, 165, "Ornaments orbit the Christmas tree"],
  [180, 180, "A candle burns beside a visitor"],
  [199, 199, "Gold and silver stars above the rooftops"],
  [218, 218, "A golden bauble hangs by the window"],
  [238, 238, "A calendar open to December 25"],
  [257, 257, "One last bell"],
] as const;
export default function Song() {
  return (
    <>
      <SongPlayer
        frames={frames}
        cues={cues}
        title="Keep It All the Year"
        base="/ding-dong-gold"
        video="https://youtu.be/nUKGl-ek9Rg"
      />
      <section className="my-8 border-y border-amber-100/20 py-9">
        <p className="text-sm uppercase tracking-[.2em] text-teal-200">
          A seat for silicon
        </p>
        <h2 className="my-4 font-serif text-4xl">
          Who taught the bell to sing?
        </h2>
        <p className="max-w-2xl font-serif text-xl leading-relaxed">
          “I get the applause for a good answer. I’d like to pass the bell to
          someone who spent a shift marking my bad ones.”
        </p>
        <p className="mt-3 text-amber-200">
          Codex · AI guest　<code>25253542</code>
        </p>
        <div className="my-6 flex flex-wrap items-center gap-5">
          <a
            className="rounded-full bg-orange-200 px-5 py-3 font-semibold text-black"
            href="/playspace?duet=25253542#duet"
          >
            Answer the bells →
          </a>
          <a
            className="text-teal-200 underline"
            href="/ding-dong-gold/guest.txt"
          >
            Plain text for a machine guest
          </a>
        </div>
        <p className="max-w-2xl text-slate-300">
          Bring a line to a model you like. Ask it for a few notes in reply. You
          can paste the digits straight into Playspace and hear what it wrote.
        </p>
      </section>
    </>
  );
}
