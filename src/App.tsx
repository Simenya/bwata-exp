/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import InterestGrid from "./components/InterestGrid";
import FeaturedAttractions from "./components/FeaturedAttractions";
import FieldMoments from "./components/FieldMoments";
import DestinationsList from "./components/DestinationsList";
import FeaturedPackages from "./components/FeaturedPackages";
import BatwaTeaser from "./components/BatwaTeaser";
import InteractivePlanner from "./components/InteractivePlanner";
import BirdChecklist from "./components/BirdChecklist";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import AboutPage from "./components/AboutPage";
import BatwaPage from "./components/BatwaPage";
import ContactPage from "./components/ContactPage";
import PageHeader from "./components/PageHeader";
import PricingOffers from "./components/PricingOffers";
import { BookingProvider } from "./components/BookingModal";
import WhatsAppFloat from "./components/WhatsAppFloat";
import MobileActionBar from "./components/MobileActionBar";
import { images } from "./content";
import { BRAND } from "./brand";
import { Page } from "./types";

const PAGES: Page[] = ["home", "about", "batwa", "destinations", "packages", "faq", "contact", "birding"];

const TITLES: Record<Page, string> = {
  home: `${BRAND.short} | East Africa Safaris: Kenya, Rwanda, Uganda & Tanzania`,
  about: `About Us | ${BRAND.short}`,
  batwa: `Batwa Cultural Experience, Bwindi | ${BRAND.short}`,
  destinations: `Safari Destinations: Kenya, Rwanda, Uganda, Tanzania | ${BRAND.short}`,
  packages: `Safari Packages & Itineraries | ${BRAND.short}`,
  faq: `FAQ | ${BRAND.short}`,
  contact: `Contact & Booking | ${BRAND.short}`,
  birding: `Top 100 Birds of Uganda Checklist | ${BRAND.short}`,
};

const routeFromHash = (): { page: Page; param?: string } => {
  const [raw, param] = window.location.hash.replace(/^#\/?/, "").split("/");
  return { page: (PAGES as string[]).includes(raw) ? (raw as Page) : "home", param: param || undefined };
};

export default function App() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    try {
      return localStorage.getItem("bwe-theme") === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  });
  const [route, setRoute] = useState(routeFromHash);
  const { page, param } = route;

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem("bwe-theme", theme);
    } catch {
      /* storage unavailable */
    }
  }, [theme]);

  useEffect(() => {
    const onHash = () => setRoute(routeFromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    document.title = TITLES[page];
    window.scrollTo({ top: 0 });
  }, [page]);

  const navigate = useCallback((p: Page, sub?: string) => {
    window.location.hash = p === "home" ? "" : `/${p}${sub ? `/${sub}` : ""}`;
    setRoute({ page: p, param: sub });
  }, []);

  const goHome = useCallback(() => navigate("home"), [navigate]);

  return (
    <BookingProvider>
    <div className="min-h-screen bg-brand-cream overflow-x-hidden selection:bg-brand-gold selection:text-brand-charcoal transition-colors duration-300">
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
        currentPage={page}
        onNavigate={navigate}
      />

      <main>
        {page === "home" && (
          <>
            <Hero onNavigate={navigate} />
            <FeaturedAttractions />
            <FieldMoments />
            <InterestGrid />
            <DestinationsList
              limit={6}
              heading="Where We Take You"
              onNavigate={navigate}
              onSeeAll={() => navigate("destinations")}
            />
            <BatwaTeaser onNavigate={navigate} />
            <PricingOffers />
            <Testimonials />
          </>
        )}

        {page === "about" && <AboutPage />}
        {page === "batwa" && <BatwaPage />}

        {page === "destinations" && (
          <>
            <PageHeader
              kicker="Safari Destinations"
              title="Kenya, Rwanda, Uganda & Tanzania"
              subtitle="The Masai Mara, Rwanda's volcanoes, Uganda's forests and Tanzania's Serengeti."
              image={images.savannahSunset}
            />
            <DestinationsList heading="All Destinations" initialCountry={param} onNavigate={navigate} />
            <InterestGrid />
          </>
        )}

        {page === "packages" && (
          <>
            <PageHeader
              kicker="Packages"
              title="Safari Packages"
              subtitle="From 3-day escapes to 10-day multi-country journeys across East Africa."
              image={images.savannahSunset}
            />
            <InteractivePlanner initialId={param} />
            <FeaturedPackages onNavigate={navigate} featuredOnly={false} />
          </>
        )}

        {page === "faq" && <FAQ onBackToHome={goHome} />}
        {page === "contact" && <ContactPage />}
        {page === "birding" && <BirdChecklist onBackToHome={goHome} />}
      </main>

      <Footer onNavigate={navigate} />
      <WhatsAppFloat />
      <MobileActionBar />
    </div>
    </BookingProvider>
  );
}
