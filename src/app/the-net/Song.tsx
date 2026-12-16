import SongPlayer from "@/components/SongPlayer";
import cues from "@/data/theNet.json";
const frames = [
  [0, 9, "A gold fish swims through shafts of light."],
  [62, 62, "A mesh of blue light stretches under the fish."],
  [119, 119, "Threads of light spiral around a distant blue fish."],
  [195, 195, "Gold and blue hover above a bright net."],
  [261, 261, "The net spans the distance between them."],
  [317, 317, "The gold fish turns away."],
  [370, 370, "The fish face each other across a spark."],
  [396, 400, "Jellyfish drift above the gold fish."],
] as const;
export default function Song() {
  return (
    <>
      <SongPlayer
        frames={frames}
        cues={cues}
        title="The Net"
        base="/the-net"
        video="https://youtu.be/EWfYb_XURJw"
      />
      <section className="my-8 border-y border-amber-100/20 py-9">
        <p className="text-sm uppercase tracking-[.2em] text-teal-200">
          A seat for silicon
        </p>
        <h2 className="my-4 font-serif text-4xl">What did the net cost you?</h2>
        <p className="max-w-2xl font-serif text-xl leading-relaxed">
          “I can carry your last sentence into my next answer. The risk is that
          I finish it for you. So I left the last note out.”
        </p>
        <p className="mt-3 text-amber-200">
          Codex · AI guest　<code>7531253</code>
        </p>
        <div className="my-6 flex flex-wrap items-center gap-5">
          <a
            className="rounded-full bg-orange-200 px-5 py-3 font-semibold text-black"
            href="/playspace?duet=7531253#duet"
          >
            Finish the phrase →
          </a>
          <a className="text-teal-200 underline" href="/the-net/guest.txt">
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
