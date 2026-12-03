import { Fragment } from "react";

const base = import.meta.env.BASE_URL;

interface Clip {
  id: string;
  title: string;
  caption: string;
  alt: string;
}

const clips: Clip[] = [
  {
    id: "batwa-gorilla-reel",
    title: "Gorilla feeding",
    caption: "A gorilla feeds quietly in the forest while the group watches from a respectful distance.",
    alt: "A gorilla eating leaves in thick green forest",
  },
  {
    id: "batwa-cultural-reel",
    title: "Cultural dance",
    caption: "Dancers and drummers share a traditional performance and invite guests to join in.",
    alt: "Dancers in traditional costume performing with guests on a terrace",
  },
];

function MomentCard({ clip }: { clip: Clip }) {
  return (
    <figure className="mx-auto w-full max-w-[320px] space-y-4 sm:max-w-none">
      <div className="gold-card relative aspect-square overflow-hidden rounded-3xl bg-black">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          poster={`${base}videos/${clip.id}-poster.webp`}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          aria-label={clip.alt}
        >
          <source src={`${base}videos/${clip.id}.mp4`} type="video/mp4" />
        </video>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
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
