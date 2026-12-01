"use client";

import { IMAGES } from "@/constants/images";
import { useState } from "react";

const categories = {
  Residential: ["Apartment", "Independent house", "Villa"],
  Commercial: ["Office space", "Shop", "Showroom"],
  "PG & Hostels": ["PG", "Hostel"],
  "Event venues": ["Banquet hall", "Farmhouse", "Resort"],
} as const;

type Category = keyof typeof categories;

type RentalHeroProps = {
  imageSrc?: string;
  imageAlt?: string;
  searchAction?: string;
};

const fieldClass =
  "h-12 w-full rounded-control border border-line bg-surface px-3 text-base font-normal text-ink";

export default function RentalHero({
  imageSrc = IMAGES.HOME.HERO_RIGHT_SIDE,
  imageAlt = "Sunlit modern home surrounded by greenery",
  searchAction = "/rentals",
}: RentalHeroProps) {
  const [category, setCategory] = useState<Category>("Residential");
  const isVenue = category === "Event venues";

  return (
    <section aria-label="Find rentals in Jaipur" className="bg-canvas text-ink">
      <div className="mx-auto grid max-w-[100rem] md:min-h-[clamp(20rem,31.5vw,31.5rem)] md:grid-cols-[37%_63%]">
        <div className="flex flex-col justify-center px-4 py-8 sm:px-6 md:pb-[6vw] md:pl-[clamp(1.5rem,2.8vw,2.8rem)] md:pr-2">
          <h1 className="font-display text-hero font-bold">
            Find your space
            <br />
            in <span className="text-terracotta">Jaipur.</span>
          </h1>
          <p className="mt-4 max-w-[32ch] text-[clamp(1.05rem,1.95vw,1.875rem)] leading-snug">
            Explore homes, workspaces and event venues by locality and budget.
          </p>
        </div>

        <div className="relative h-52 overflow-hidden rounded-tl-[5rem] sm:h-64 md:h-auto md:rounded-tl-[clamp(6rem,12vw,12rem)]">
          {/* A regular image allows the temporary external URL and local replacements. */}
          <img
            src={imageSrc}
            alt={imageAlt}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </div>
      </div>

      <div className="page-shell relative z-10 -mt-6 md:-mt-[clamp(3rem,5.2vw,5.2rem)]">
        <form action={searchAction} method="get" className="rounded-card bg-surface px-4 pb-4 pt-3 shadow-panel md:px-6">
          <input type="hidden" name="category" value={category} />
          <div role="group" aria-label="Rental category" className="grid grid-cols-2 gap-1 border-b border-line pb-3 sm:flex sm:flex-wrap sm:gap-2">
            {(Object.keys(categories) as Category[]).map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={item === category}
                onClick={() => setCategory(item)}
                className={`cursor-pointer rounded-control px-3 py-2 text-sm font-semibold sm:px-5 sm:text-base ${item === category ? "bg-teal text-white" : "hover:bg-canvas"}`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-2 md:grid-cols-[1.3fr_1fr_1fr_auto] md:items-end md:gap-5">
            <label className="grid gap-1.5 text-sm font-semibold">
              Locality
              <input name="locality" placeholder="Enter a Jaipur locality" className={fieldClass} />
            </label>
            <label className="grid gap-1.5 text-sm font-semibold">
              Property type
              <select key={category} name="type" className={fieldClass}>
                {categories[category].map((type) => <option key={type}>{type}</option>)}
              </select>
            </label>
            <label className="grid gap-1.5 text-sm font-semibold">
              {isVenue ? "Event budget" : "Monthly budget"}
              <select key={isVenue ? "event" : "monthly"} name="maxBudget" className={fieldClass}>
                <option value="">Any budget</option>
                {[10000, 20000, 35000, 50000, 100000].map((amount) => (
                  <option key={amount} value={amount}>
                    Up to ₹{amount.toLocaleString("en-IN")}
                  </option>
                ))}
              </select>
            </label>
            <button type="submit" className="flex h-12 cursor-pointer items-center justify-center gap-2 rounded-control bg-teal px-5 font-semibold text-white hover:bg-teal-hover">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5">
                <circle cx="10.5" cy="10.5" r="7.5" />
                <path strokeLinecap="round" d="m16 16 5 5" />
              </svg>
              Search rentals
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
