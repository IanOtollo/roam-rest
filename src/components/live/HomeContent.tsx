"use client";

import { StaysBrowser } from "@/components/browse/StaysBrowser";
import { HomeHero } from "@/components/sections/HomeHero";
import type { Property } from "@/lib/property";

/**
 * The home page body. It shows what the server rendered, with no live database connection of
 * its own: every admin change and booking rebuilds the page (`refreshSite`), and stay pages,
 * where dates are actually chosen, still update live.
 */
export function HomeContent({ properties }: { properties: Property[] }) {
  const cities = [...new Set(properties.map((p) => p.city))];
  return (
    <>
      <HomeHero properties={properties} cities={cities} />
      <section id="stays" className="scroll-mt-16 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <StaysBrowser properties={properties} />
        </div>
      </section>
    </>
  );
}
