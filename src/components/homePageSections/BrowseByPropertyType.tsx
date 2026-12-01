import { IMAGES } from "@/constants/images";
import Image from "next/image";
import Link from "next/link";

type PropertyTile = {
  label: string;
  type: string;
  category: "Residential" | "Commercial";
  image: string;
};

const propertyTypes: readonly PropertyTile[] = [
  {
    label: "Apartments",
    type: "Apartment",
    category: "Residential",
    image: IMAGES.PROPERTYTYPE.APARTMENT,
  },
  {
    label: "Independent houses",
    type: "Independent house",
    category: "Residential",
    image: IMAGES.PROPERTYTYPE.INDEPENDENT_HOUSE,
  },
  {
    label: "Villas",
    type: "Villa",
    category: "Residential",
    image: IMAGES.PROPERTYTYPE.VILLA,
  },
  {
    label: "Office spaces",
    type: "Office space",
    category: "Commercial",
    image: IMAGES.PROPERTYTYPE.OFFICE_SPACE,
  },
];

const popularLocalities = [
  "Mansarovar",
  "Vaishali Nagar",
  "Malviya Nagar",
  "Jagatpura",
  "C-Scheme",
  "Tonk Road",
] as const;

export default function BrowseByPropertyType() {
  const headingClass =
    "mb-4 font-display text-[clamp(1.5rem,2.5vw,2.375rem)] " +
    "leading-[1.12] font-bold tracking-[-0.035em]";

  return (
    <section
      id="property-types"
      aria-labelledby="property-types-title"
      className="scroll-mt-20 bg-canvas text-ink"
    >
      <div className="page-shell">
        <div className="grid gap-6 border-b border-line pt-7 pb-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,3fr)] lg:gap-5 lg:pt-9 lg:pb-10">
          {/* Property photos */}
          <div className="min-w-0">
            <h2 id="property-types-title" className={headingClass}>
              Browse by property type
            </h2>

            <ul className="grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-4">
              {propertyTypes.map((property) => (
                <li key={property.type} className="min-w-0">
                  <Link
                    href={{
                      pathname: "/rentals",
                      query: {
                        category: property.category,
                        type: property.type,
                      },
                    }}
                    className="group block rounded-control"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-control bg-cream">
                      <Image
                        src={property.image}
                        alt=""
                        fill
                        sizes="(min-width: 1600px) 255px, (min-width: 1024px) 17vw, (min-width: 640px) 24vw, 47vw"
                        className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.035]"
                      />
                    </div>

                    <span className="mt-2 block px-0.5 text-base leading-tight font-semibold group-hover:text-teal xl:text-lg">
                      {property.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locality shortcuts */}
          <nav
            aria-labelledby="popular-localities-title"
            className="min-w-0 border-t border-line pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-5"
          >
            <h2 id="popular-localities-title" className={headingClass}>
              Popular localities
            </h2>

            <ul className="grid grid-cols-2 gap-2.5">
              {popularLocalities.map((locality) => (
                <li key={locality} className="min-w-0">
                  <Link
                    href={{
                      pathname: "/rentals",
                      query: { locality },
                    }}
                    className="group flex h-full min-h-11 items-center justify-between gap-1.5 rounded-control border border-line px-3 py-2 text-sm leading-tight font-semibold transition-colors hover:border-teal hover:bg-surface hover:text-teal xl:min-h-12 xl:text-base"
                  >
                    <span>{locality}</span>

                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-4 shrink-0"
                    >
                      <path d="m8 5 5 5-5 5" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}