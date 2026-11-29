import { Fragment } from "react";
import { motion } from "motion/react";
import { ArrowRight, MapPin } from "lucide-react";
import { attractions, Attraction } from "../attractions";
import { useBooking } from "./BookingModal";

const base = import.meta.env.BASE_URL;

/** First two cards are large (3 of 6 columns), the other three are small (2 of 6). */
const span = (i: number) => (i < 2 ? "lg:col-span-3" : "lg:col-span-2");

function Card({ a, i }: { a: Attraction; i: number }) {
  const { openBooking } = useBooking();
  const large = i < 2;
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
      className={`group relative overflow-hidden rounded-3xl gold-card bg-black ${span(i)} ${
        large ? "aspect-[4/5] lg:aspect-[16/11]" : "aspect-[4/5] lg:aspect-square"
      }`}
    >
      <img
        src={`${base}attractions/${a.image}-800.webp`}
        srcSet={`${base}attractions/${a.image}-800.webp 800w, ${base}attractions/${a.image}-1600.webp 1600w`}
        sizes={large ? "(min-width:1024px) 560px, (min-width:640px) 50vw, 100vw" : "(min-width:1024px) 370px, (min-width:640px) 50vw, 100vw"}
        alt={a.alt}
        width={1600}
        height={1067}
        loading={i === 0 ? "eager" : "lazy"}
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

      <span
        className="absolute left-4 top-4 rounded-full bg-black/55 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] backdrop-blur"
        style={{ color: "#f5d36b" }}
      >
        {a.tag}
      </span>

      <div className="absolute inset-x-0 bottom-0 space-y-2 p-5 sm:p-6">
        <p className="flex items-center gap-1.5 text-[11px] font-medium" style={{ color: "#d1d5db" }}>
          <MapPin className="h-3.5 w-3.5" /> {a.location}
        </p>
        <h3 className={`font-serif font-black leading-tight ${large ? "text-2xl sm:text-3xl" : "text-xl"}`} style={{ color: "#fff" }}>
          {a.title}
        </h3>
        <p className={`font-light leading-relaxed ${large ? "max-w-xl text-sm" : "line-clamp-3 text-xs"}`} style={{ color: "#e5e7eb" }}>
          {a.blurb}
        </p>
        <div className="space-y-2 pt-1">
          <button
            type="button"
            onClick={() => openBooking(a.title)}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-brand-gold px-4 py-2 text-xs font-bold uppercase tracking-wider transition hover:brightness-110"
            style={{ color: "#0b120f" }}
          >
            Plan this trip <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <a
            href={a.credit.source}
            target="_blank"
            rel="noreferrer noopener"
            className="block text-[10px] leading-snug underline-offset-2 hover:underline"
            style={{ color: "#d1d5db" }}
          >
            Photo: {a.credit.author} · {a.credit.licence} · Wikimedia Commons
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function FeaturedAttractions({
  heading = "Featured Attractions",
  intro = "Five Uganda highlights our guests ask for most. Mix them into any itinerary and we will build the route around them.",
}: {
  heading?: string;
  intro?: string;
}) {
  return (
    <section id="attractions" className="bg-brand-cream py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl space-y-3 text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-brand-gold">Uganda highlights</p>
          <h2 className="text-3xl font-serif font-black tracking-tight text-white sm:text-4xl">{heading}</h2>
          <p className="text-sm font-light text-gray-400 sm:text-base">{intro}</p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
          {attractions.map((a, i) => (
            <Fragment key={a.id}>
              <Card a={a} i={i} />
            </Fragment>
          ))}
        </div>

        <details className="mx-auto mt-8 max-w-3xl rounded-2xl border border-white/10 px-5 py-3 text-xs text-gray-400">
          <summary className="cursor-pointer select-none font-semibold text-gray-300">Photo credits</summary>
          <p className="mt-3 leading-relaxed">
            Photos are from Wikimedia Commons, used under Creative Commons licences. They were resized and compressed for
            this site; no other changes were made.
          </p>
          <ul className="mt-3 space-y-1.5">
            {attractions.map((a) => (
              <li key={a.id}>
                <span className="font-medium text-gray-300">{a.title}:</span> photo by {a.credit.author},{" "}
                <a href={a.credit.licenceUrl} target="_blank" rel="noreferrer noopener" className="underline">
                  {a.credit.licence}
                </a>
                ,{" "}
                <a href={a.credit.source} target="_blank" rel="noreferrer noopener" className="underline">
                  original on Wikimedia Commons
                </a>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}
