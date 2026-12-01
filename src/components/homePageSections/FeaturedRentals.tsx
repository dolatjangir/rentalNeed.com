"use client";

import { IMAGES } from "@/constants/images";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export type FeaturedRental = {
  id: string;
  title: string;
  locality: string;
  monthlyRent: number;
  image: string;
  href: string;
};

type FeaturedRentalsProps = {
  rentals?: readonly FeaturedRental[];
};

const sampleRentals: readonly FeaturedRental[] = [
  {
    id: "demo-mansarovar-apartment",
    title: "2 BHK apartment",
    locality: "Mansarovar",
    monthlyRent: 18000,
    image: IMAGES.FEATURED_RENTALS.MANSAROVAR_APARTMENT,
    href: "/rentals?type=Apartment&locality=Mansarovar",
  },
  {
    id: "demo-vaishali-villa",
    title: "Independent villa",
    locality: "Vaishali Nagar",
    monthlyRent: 35000,
    image: IMAGES.FEATURED_RENTALS.VAISHALI_VILLA,
    href: "/rentals?type=Villa&locality=Vaishali+Nagar",
  },
  {
    id: "demo-c-scheme-office",
    title: "Furnished office",
    locality: "C-Scheme",
    monthlyRent: 28000,
    image: IMAGES.FEATURED_RENTALS.C_SCHEME_OFFICE,
    href: "/rentals?type=Office+space&locality=C-Scheme",
  },
];

const savedKey = "rentalneed:saved-rental-ids";

const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function readSavedIds(): string[] {
  const value: unknown = JSON.parse(localStorage.getItem(savedKey) ?? "[]");

  return Array.isArray(value)
    ? value.filter((id): id is string => typeof id === "string")
    : [];
}

function LocationLabel({ locality }: { locality: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-sm leading-tight">
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="size-4 shrink-0"
      >
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
      {locality}
    </span>
  );
}

export default function FeaturedRentals({
  rentals = sampleRentals,
}: FeaturedRentalsProps) {
  const [savedIds, setSavedIds] = useState<string[]>([]);

  useEffect(() => {
    function syncSavedIds() {
      try {
        setSavedIds(readSavedIds());
      } catch {
        // The current browser may restrict storage.
      }
    }

    function onStorage(event: StorageEvent) {
      if (event.key === savedKey || event.key === null) syncSavedIds();
    }

    syncSavedIds();
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  function toggleSaved(id: string) {
    let current = savedIds;

    try {
      current = readSavedIds();
    } catch {
      // Use the current session when storage is unavailable.
    }

    const next = current.includes(id)
      ? current.filter((savedId) => savedId !== id)
      : [...current, id];

    setSavedIds(next);

    try {
      localStorage.setItem(savedKey, JSON.stringify(next));
    } catch {
      // The button still works for this session.
    }
  }

  const visibleRentals = rentals.slice(0, 3);
  if (visibleRentals.length === 0) return null;

  return (
    <section
      id="featured-rentals"
      aria-labelledby="featured-rentals-title"
      className="bg-canvas text-ink"
    >
      <div className="page-shell py-6 sm:py-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 lg:mb-6">
          <h2
            id="featured-rentals-title"
            className="font-display text-section font-bold"
          >
            Featured rentals
          </h2>

          <Link
            href="/rentals"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal underline-offset-4 hover:underline sm:text-base"
          >
            View all rentals
            <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div
          className={[
            "grid gap-3 sm:gap-4",
            visibleRentals.length > 1
              ? "md:grid-cols-[minmax(0,1.23fr)_minmax(0,1fr)]"
              : "",
          ].join(" ")}
        >
          {visibleRentals.map((rental, index) => {
            const featured = index === 0;
            const saved = savedIds.includes(rental.id);

            return (
              <article
                key={rental.id}
                className={[
                  "group relative isolate min-w-0 overflow-hidden rounded-card",
                  featured
                    ? "min-h-64 bg-teal sm:min-h-80 lg:min-h-[clamp(21rem,31vw,31rem)]"
                    : "grid min-h-32 grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)] border border-line bg-canvas shadow-card lg:grid-cols-[57%_43%]",
                  featured && visibleRentals.length === 3
                    ? "md:row-span-2"
                    : "",
                ].join(" ")}
              >
                <div
                  className={
                    featured
                      ? "absolute inset-0 -z-10"
                      : "relative min-h-full overflow-hidden bg-cream"
                  }
                >
                  <Image
                    src={rental.image}
                    alt=""
                    fill
                    sizes={
                      featured
                        ? "(min-width: 768px) 52vw, 96vw"
                        : "(min-width: 768px) 24vw, 46vw"
                    }
                    className="object-cover"
                  />

                  {featured && (
                    <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/5 to-transparent" />
                  )}
                </div>

                <div
                  className={
                    featured
                      ? "flex min-h-full flex-wrap items-end justify-between gap-3 px-4 pt-24 pb-4 text-white sm:p-6 sm:pt-24"
                      : "flex min-w-0 flex-col justify-center gap-2 p-3 pt-10 sm:p-4 sm:pt-10 lg:py-5"
                  }
                >
                  <div className="min-w-0">
                    <h3
                      className={
                        featured
                          ? "mb-1.5 font-display text-2xl leading-tight font-bold tracking-tight sm:text-3xl lg:text-4xl"
                          : "mb-2 font-display text-lg leading-tight font-bold tracking-tight lg:pr-8 xl:text-2xl"
                      }
                    >
                      <Link
                        href={rental.href}
                        className="after:absolute after:inset-0 focus-visible:after:rounded-card focus-visible:after:ring-2 focus-visible:after:ring-teal focus-visible:after:ring-inset"
                      >
                        {rental.title}
                      </Link>
                    </h3>

                    <LocationLabel locality={rental.locality} />
                  </div>

                  <p
                    className={[
                      "w-fit font-sans text-base leading-tight font-bold whitespace-nowrap text-terracotta xl:text-xl",
                      featured ? "rounded-full bg-canvas px-3 py-1.5" : "",
                    ].join(" ")}
                  >
                    {rupees.format(rental.monthlyRent)}
                    <span className="text-[0.88em]">/month</span>
                  </p>
                </div>

                <button
                  type="button"
                  aria-label={`Save ${rental.title} in ${rental.locality}`}
                  aria-pressed={saved}
                  onClick={() => toggleSaved(rental.id)}
                  className="absolute top-2 right-2 z-10 grid size-9 cursor-pointer place-items-center rounded-control bg-canvas text-teal shadow-sm hover:bg-cream sm:top-3 sm:right-3"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill={saved ? "currentColor" : "none"}
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                    className="size-5"
                  >
                    <path d="M6 3.5h12v17l-6-4-6 4z" />
                  </svg>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}