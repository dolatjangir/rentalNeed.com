"use client";

import { IMAGES } from "@/constants/images";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const localities = [
  {
    name: "Malviya Nagar",
    description: "Shopping & cafés",
    image: IMAGES.EXPLORE_JAIPUR_BY_LOCALITY.MALVIYA_NAGAR,
  },
  {
    name: "Jagatpura",
    description: "Apartments & campuses",
    image: IMAGES.EXPLORE_JAIPUR_BY_LOCALITY.JAGATPURA,
  },
  {
    name: "Mansarovar",
    description: "Markets & metro",
    image: IMAGES.EXPLORE_JAIPUR_BY_LOCALITY.MANSAROVAR,
  },
] as const;

type Locality = (typeof localities)[number];

function rentalsHref(locality: string) {
  return {
    pathname: "/rentals",
    query: { locality },
  };
}

export default function ExploreJaipurByLocality() {
  const [selected, setSelected] = useState<Locality>(localities[0]);

  return (
    <section
      id="locality-guide"
      aria-labelledby="locality-guide-title"
      className="scroll-mt-20 bg-canvas text-ink"
    >
      <div className="page-shell pb-6 lg:pb-8">
        <div className="rounded-card bg-teal p-4 text-canvas sm:p-6 lg:p-7">
          <h2
            id="locality-guide-title"
            className="mb-4 font-display text-section font-bold sm:mb-5"
          >
            Explore Jaipur by locality
          </h2>

          <div className="grid gap-4 md:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] md:gap-6 lg:gap-8">
            {/* Selected neighborhood */}
            <Link
              href={rentalsHref(selected.name)}
              aria-label={`Explore rentals in ${selected.name}`}
              className="group relative isolate block aspect-[2.1/1] min-h-48 overflow-hidden rounded-card bg-black/15 md:min-h-64"
            >
              <Image
                src={selected.image}
                alt=""
                fill
                sizes="(min-width: 1600px) 890px, (min-width: 768px) 57vw, 92vw"
                className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-black/80 via-black/5 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-6">
                <p className="font-display text-2xl leading-tight font-bold tracking-tight sm:text-3xl lg:text-4xl">
                  {selected.name}
                </p>

                <p className="mt-0.5 font-display text-base leading-snug italic sm:text-lg lg:text-xl">
                  {selected.description}
                </p>
              </div>
            </Link>

            {/* Locality selector */}
            <ul className="grid divide-y divide-canvas/45 md:grid-rows-3">
              {localities.map((locality) => {
                const isSelected = selected.name === locality.name;

                return (
                  <li
                    key={locality.name}
                    className="flex min-w-0 items-stretch"
                  >
                    <button
                      type="button"
                      aria-label={`Preview ${locality.name}`}
                      aria-pressed={isSelected}
                      onClick={() => setSelected(locality)}
                      className="relative flex min-h-20 min-w-0 flex-1 cursor-pointer flex-col items-start justify-center rounded-sm py-3 pr-2 pl-5 text-left lg:pl-7"
                    >
                      {isSelected && (
                        <span
                          aria-hidden="true"
                          className="absolute top-1/2 left-0 h-11 w-1.5 -translate-y-1/2 rounded-full bg-terracotta lg:h-14 lg:w-2"
                        />
                      )}

                      <span
                        className={[
                          "font-display text-2xl leading-tight font-bold tracking-tight lg:text-3xl",
                          isSelected ? "text-coral" : "text-canvas",
                        ].join(" ")}
                      >
                        {locality.name}
                      </span>

                      <span className="mt-0.5 font-display text-base leading-snug text-canvas lg:text-xl">
                        {locality.description}
                      </span>
                    </button>

                    <Link
                      href={rentalsHref(locality.name)}
                      aria-label={`View rentals in ${locality.name}`}
                      className="group flex w-12 shrink-0 items-center justify-center rounded-sm text-cream hover:text-white"
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="size-6 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                      >
                        <path d="M4 12h15m-7-7 7 7-7 7" />
                      </svg>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}