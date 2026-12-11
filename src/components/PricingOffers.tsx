import { ArrowRight, BadgePercent, Clock, MapPin } from "lucide-react";
import { useBooking } from "./BookingModal";

const offers = [
  {
    name: "Batwa Cultural Experience",
    location: "Buhoma, Bwindi",
    duration: "2–3 hours",
    originalPrice: 85,
    offerPrice: 79,
    note: "A community-led cultural visit with Batwa elders.",
  },
  {
    name: "Batwa Trail",
    location: "Mgahinga",
    duration: "Half day",
    originalPrice: 140,
    offerPrice: 129,
    note: "Forest heritage, storytelling and traditional skills.",
  },
  {
    name: "Plantation Expriencing",
    location: "Kampala",
    duration: "Half day",
    originalPrice: 45,
    offerPrice: 39,
    note: "A hands-on introduction to Uganda's staple food culture.",
  },
  {
    name: "3-Day Gorilla + Batwa Safari",
    location: "Bwindi",
    duration: "3 days",
    originalPrice: 1850,
    offerPrice: 1795,
    note: "A compact primate and community journey in southwestern Uganda.",
    featured: true,
  },
  {
    name: "Classic Uganda Safari",
    location: "Uganda",
    duration: "8 days",
    originalPrice: 3600,
    offerPrice: 3495,
    note: "An extended wildlife, primate and cultural itinerary.",
    featured: true,
  },
];

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export default function PricingOffers() {
  const { openBooking } = useBooking();

  return (
    <section className="bg-brand-cream pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-[2rem] border border-brand-gold/25 bg-brand-charcoal shadow-2xl">
          <div className="relative border-b border-white/10 bg-brand-green px-6 py-8 text-center sm:px-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.16),transparent_62%)]" />
            <div className="relative space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-gold/35 bg-brand-gold/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em] text-brand-gold">
                <BadgePercent className="h-4 w-4" /> Special offers
              </span>
              <h2 className="text-3xl font-serif font-black !text-white sm:text-4xl">Activity & Safari Pricing</h2>
              <p className="mx-auto max-w-2xl text-sm font-light leading-relaxed !text-gray-200">
                Straightforward promotional rates for cultural experiences and selected Uganda journeys.
              </p>
            </div>
          </div>

          <div className="grid gap-4 p-4 sm:p-6 lg:grid-cols-2">
            {offers.map((offer) => {
              const saving = offer.originalPrice - offer.offerPrice;
              return (
                <article
                  key={offer.name}
                  className={`flex flex-col rounded-3xl border p-5 transition-all hover:-translate-y-0.5 hover:border-brand-gold/55 sm:p-6 ${
                    offer.featured
                      ? "border-brand-gold/35 bg-brand-gold/[0.07]"
                      : "border-white/10 bg-white/[0.025]"
                  }`}
                >
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <h3 className="text-xl font-serif font-bold text-white">{offer.name}</h3>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-400">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-brand-gold" /> {offer.location}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-brand-gold" /> {offer.duration}
                        </span>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-brand-gold px-3 py-1 text-[10px] font-black uppercase tracking-wider text-[#080C0A]">
                      Save {usd.format(saving)}
                    </span>
                  </div>

                  <p className="mb-6 text-sm font-light leading-relaxed text-gray-400">{offer.note}</p>

                  <div className="mt-auto flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <div className="text-xs text-gray-500">
                        <span className="mr-2">Was</span>
                        <span className="line-through decoration-red-400/80 decoration-2">{usd.format(offer.originalPrice)}</span>
                      </div>
                      <div className="mt-1 flex items-baseline gap-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-brand-gold">From</span>
                        <span className="text-3xl font-black text-white">{usd.format(offer.offerPrice)}</span>
                        <span className="text-[10px] text-gray-500">per person</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => openBooking(offer.name)}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-gold px-5 py-3 text-[11px] font-black uppercase tracking-wider text-[#080C0A] transition-colors hover:bg-white"
                    >
                      Request offer <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="border-t border-white/10 px-6 py-5 text-center text-xs leading-relaxed text-gray-500 sm:px-10">
            Promotional rates are starting prices per person and depend on travel dates, group size and availability.
            Gorilla permits, accommodation level, transport and final inclusions are confirmed in your itemised quote.
          </div>
        </div>
      </div>
    </section>
  );
}
