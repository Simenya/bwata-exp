import { Fragment, useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

const base = import.meta.env.BASE_URL;

interface Clip {
  id: string;
  title: string;
  caption: string;
  alt: string;
}

const clips: Clip[] = [
  {
    id: "gorilla-feeding",
    title: "Gorilla feeding",
    caption: "A gorilla feeds quietly in the forest while the group watches from a respectful distance.",
    alt: "A gorilla eating leaves in thick green forest",
  },
  {
    id: "cultural-dance",
    title: "Cultural dance",
    caption: "Dancers and drummers share a traditional performance and invite guests to join in.",
    alt: "Dancers in traditional costume performing with guests on a terrace",
  },
];

/** Skip autoloading video for people who asked for less motion or less data. */
const prefersLess = () => {
  try {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches || !!conn?.saveData;
  } catch {
    return false;
  }
};

function MomentCard({ clip }: { clip: Clip }) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false); // start downloading shortly before it scrolls into view
  const [playing, setPlaying] = useState(false);
  const [reduced] = useState(prefersLess);
  const userPaused = useRef(false);

  // Begin loading ~400px before the card is visible; the page itself never waits on the video.
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  // Play while on screen, pause when scrolled away (saves battery and data).
  useEffect(() => {
    const el = box.current;
    const v = video.current;
    if (!el || !v || !load) return;
    v.load(); // the <source> was just added; preload="none" won't fetch it on its own
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !userPaused.current) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [load]);

  const toggle = () => {
    const v = video.current;
    if (!v) {
      setLoad(true);
      return;
    }
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  return (
    <figure className="mx-auto w-full max-w-[320px] space-y-4 sm:max-w-none">
      <div ref={box} className="gold-card group relative aspect-[9/16] overflow-hidden rounded-3xl bg-black">
        <video
          ref={video}
          className="absolute inset-0 h-full w-full object-cover"
          poster={`${base}videos/${clip.id}-poster.webp`}
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          aria-label={clip.alt}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          {load && <source src={`${base}videos/${clip.id}.mp4`} type="video/mp4" />}
        </video>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? `Pause ${clip.title} video` : `Play ${clip.title} video`}
          className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/55 backdrop-blur transition hover:bg-black/75"
          style={{ color: "#fff" }}
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
      </div>
      <figcaption className="space-y-1 text-center">
        <h3 className="font-serif text-xl font-black text-white">{clip.title}</h3>
        <p className="mx-auto max-w-xs text-sm font-light text-gray-400">{clip.caption}</p>
      </figcaption>
    </figure>
  );
}

export default function FieldMoments() {
  return (
    <section id="moments" className="bg-brand-cream py-16 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl space-y-3 text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-brand-gold">From the field</p>
          <h2 className="text-3xl font-serif font-black tracking-tight text-white sm:text-4xl">See It for Yourself</h2>
          <p className="text-sm font-light text-gray-400 sm:text-base">
            Real moments from the trips we run, filmed on the ground.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-8 lg:gap-12">
          {clips.map((c) => (
            <Fragment key={c.id}>
              <MomentCard clip={c} />
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
