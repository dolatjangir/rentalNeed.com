"use client";

import { IMAGES } from "@/constants/images";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

type NavItem = {
  label: string;
  href: string;
};

function rentalUrl(filters: Record<string, string>) {
  return `/rentals?${new URLSearchParams(filters).toString()}`;
}

const navigation: { label: string; items: NavItem[] }[] = [
  {
    label: "Rentals",
    items: ["Residential", "Commercial", "PG & Hostels", "Event venues"].map(
      (category) => ({
        label: category,
        href: rentalUrl({ category }),
      }),
    ),
  },
  {
    label: "Localities",
    items: [
      "Mansarovar",
      "Vaishali Nagar",
      "Malviya Nagar",
      "Jagatpura",
      "C-Scheme",
      "Tonk Road",
    ].map((locality) => ({
      label: locality,
      href: rentalUrl({ locality }),
    })),
  },
  {
    label: "Property types",
    items: ["Apartment", "Independent house", "Villa", "Office space"].map(
      (type) => ({
        label: type,
        href: rentalUrl({ type }),
      }),
    ),
  },
  {
    label: "Resources",
    items: [
      { label: "Locality guide", href: "/#locality-guide" },
      { label: "Rental questions", href: "/#rental-questions" },
    ],
  },
];



type IconName = "chevron" | "pin" | "bookmark" | "menu" | "close";

function Icon({ name }: { name: IconName }) {
  const paths: Record<IconName, React.ReactNode> = {
    chevron: <path d="m6 9 6 6 6-6" />,
    pin: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    bookmark: <path d="M6 3h12v18l-6-4-6 4V3Z" />,
    menu: <path d="M3 6h18M3 12h18M3 18h18" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={name === "chevron" ? "size-3.5" : "size-[18px]"}
    >
      {paths[name]}
    </svg>
  );
}

export default function RentalHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const navId = useId();

  function closeAll() {
    setOpenGroup(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !headerRef.current?.contains(event.target)
      ) {
        closeAll();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, []);
useEffect(() => {
  const handleScroll = () => {
    setIsScrolled(window.scrollY > 10);
  };

  handleScroll();

  window.addEventListener("scroll", handleScroll, { passive: true });

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, []);
  const linkClass =
    "block rounded-control px-3 py-2.5 text-sm text-ink hover:bg-canvas hover:text-teal";

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 w-full bg-canvas text-ink transition-all duration-300 ${
  isScrolled
    ? "border-b border-line shadow-sm"
    : "border-b border-transparent shadow-none"
}`}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeAll();
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;

        if (openGroup) {
          setOpenGroup(null);
          lastTrigger.current?.focus();
        } else if (mobileOpen) {
          setMobileOpen(false);
          menuButtonRef.current?.focus();
        }
      }}
    >
      <div className="page-shell flex min-h-16 items-center gap-3 lg:min-h-[4.5rem] lg:gap-4 xl:gap-6">
  
<Link
  href="/"
  aria-label="RentalNeed.com home"
  onClick={closeAll}
  className="flex w-[150px] shrink-0 items-center sm:w-[180px] lg:w-[205px] xl:w-[215px]"
>
  <img
    src={IMAGES.LOGO.MAIN}
    alt="RentalNeed Logo"
    className="block h-auto w-full object-contain"
  />
</Link>

        <span aria-hidden="true" className="hidden h-6 w-px bg-line lg:block" />

        <nav
          id={navId}
          aria-label="Main navigation"
          className={[
            mobileOpen ? "flex" : "hidden",
            "absolute inset-x-0 top-full max-h-[75dvh] flex-col overflow-y-auto border-b border-line bg-surface p-4 shadow-panel",
            "lg:static lg:flex lg:max-h-none lg:flex-1 lg:flex-row lg:items-center lg:justify-between lg:gap-1 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none",
          ].join(" ")}
        >
          {navigation.map(({ label, items }, index) => {
            const expanded = openGroup === label;
            const panelId = `${navId}-group-${index}`;

            return (
              <div key={label} className="relative">
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={(event) => {
                    lastTrigger.current = event.currentTarget;
                    setOpenGroup(expanded ? null : label);
                  }}
                  className="flex w-full cursor-pointer items-center justify-between gap-1.5 rounded-control px-2 py-3 text-sm font-semibold whitespace-nowrap hover:text-teal lg:w-auto"
                >
                  {label}
                  <span className={expanded ? "rotate-180" : ""}>
                    <Icon name="chevron" />
                  </span>
                </button>

                <ul
                  id={panelId}
                  hidden={!expanded}
                  className="pl-3 lg:absolute lg:top-full lg:left-0 lg:min-w-48 lg:rounded-card lg:border lg:border-line lg:bg-surface lg:p-1.5 lg:shadow-panel"
                >
                  {items.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} onClick={closeAll} className={linkClass}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}

          <Link
            href="/saved"
            onClick={closeAll}
            className="mt-2 flex items-center gap-2 border-t border-line px-2 py-3 text-sm font-semibold lg:hidden"
          >
            <Icon name="bookmark" />
            Saved
          </Link>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2 lg:gap-3 xl:gap-5">
          <label className="relative hidden items-center text-teal sm:flex">
            <span className="sr-only">Rental city</span>
            <span className="pointer-events-none absolute left-2.5">
              <Icon name="pin" />
            </span>
            <select
              defaultValue="Jaipur"
              className="h-9 cursor-pointer appearance-none rounded-control border border-teal bg-transparent pr-7 pl-8 text-sm font-semibold text-ink"
            >
              <option value="Jaipur">Jaipur</option>
            </select>
            <span className="pointer-events-none absolute right-2">
              <Icon name="chevron" />
            </span>
          </label>

          <Link
            href="/saved"
            onClick={closeAll}
            className="hidden items-center gap-1.5 border-x border-line px-3 text-sm font-semibold hover:text-teal lg:inline-flex xl:px-5"
          >
            <Icon name="bookmark" />
            Saved
          </Link>

          <Link
            href="/post-property"
            onClick={closeAll}
            className="inline-flex min-h-9 items-center rounded-control bg-terracotta px-2.5 text-xs font-semibold whitespace-nowrap text-white hover:brightness-95 sm:px-4 sm:text-sm"
          >
            Post a property
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            aria-controls={navId}
            onClick={() => {
              setOpenGroup(null);
              setMobileOpen(!mobileOpen);
            }}
            className="grid size-9 cursor-pointer place-items-center rounded-control text-teal lg:hidden"
          >
            <Icon name={mobileOpen ? "close" : "menu"} />
          </button>
        </div>
      </div>
    </header>
  );
}