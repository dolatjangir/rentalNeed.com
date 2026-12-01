import Link from "next/link";

const footerGroups = [
  {
    title: "Explore",
    links: [
      { label: "Rentals", href: "/rentals" },
      { label: "Localities", href: "/#locality-guide" },
      { label: "Property types", href: "/#property-types" },
      { label: "Event venues", href: "/rentals?category=Event+venues" },
    ],
  },
  {
    title: "For owners",
    links: [
      { label: "Post a property", href: "/post-property" },
      { label: "Owner resources", href: "/owner-resources" },
      { label: "Rental tips", href: "/rental-tips" },
      { label: "Why list with us", href: "/why-list-with-us" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "FAQs", href: "/#rental-questions" },
      { label: "Contact us", href: "/contact" },
      { label: "Support", href: "/support" },
      { label: "Terms & Privacy", href: "/terms-and-privacy" },
    ],
  },
] as const;

const socialPlatforms = [
  "Instagram",
  "YouTube",
  "LinkedIn",
  "Facebook",
] as const;

type SocialPlatform = (typeof socialPlatforms)[number];

type RentalFooterProps = {
  socialLinks?: Partial<Record<SocialPlatform, string>>;
  copyrightYear?: number;
};

function SocialIcon({ platform }: { platform: SocialPlatform }) {
  const icons = {
    Instagram: (
      <g fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle
          cx="17.5"
          cy="6.7"
          r="1.1"
          fill="currentColor"
          stroke="none"
        />
      </g>
    ),
    YouTube: (
      <path
        fillRule="evenodd"
        d="M21.6 6.4c-.3-1-1.1-1.8-2.1-2.1C17.7 3.8 12 3.8 12 3.8s-5.7 0-7.5.5c-1 .3-1.8 1.1-2.1 2.1C2 8.2 2 12 2 12s0 3.8.4 5.6c.3 1 1.1 1.8 2.1 2.1 1.8.5 7.5.5 7.5.5s5.7 0 7.5-.5c1-.3 1.8-1.1 2.1-2.1.4-1.8.4-5.6.4-5.6s0-3.8-.4-5.6ZM10 8.4v7.2l6-3.6-6-3.6Z"
      />
    ),
    LinkedIn: (
      <>
        <circle cx="4.5" cy="4.5" r="2.1" />
        <path d="M2.7 8h3.6v13H2.7zM9 8h3.5v1.8c.8-1.4 2.2-2.2 4-2.2 3.7 0 4.8 2.3 4.8 5.7V21h-3.7v-7.1c0-1.8-.3-3.1-2.3-3.1-1.9 0-2.6 1.4-2.6 3.1V21H9z" />
      </>
    ),
    Facebook: (
      <path d="M14.2 22v-9h3l.5-3.5h-3.5V7.3c0-1 .3-1.7 1.8-1.7h1.9V2.4c-.3 0-1.5-.2-2.8-.2-2.8 0-4.7 1.7-4.7 4.8v2.5H7.3V13h3.1v9z" />
    ),
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="size-5"
    >
      {icons[platform]}
    </svg>
  );
}

export default function RentalFooter({
  socialLinks = {},
  copyrightYear = 2026,
}: RentalFooterProps) {
  return (
    <footer className="bg-teal font-sans text-canvas">
      <div className="page-shell">
        <div className="sm:mx-2 lg:mx-5">
          <div className="grid grid-cols-2 gap-x-6 gap-y-6 py-6 sm:grid-cols-3 lg:grid-cols-[1.5fr_0.88fr_1.02fr_0.68fr] lg:gap-x-[5vw] lg:pt-7 lg:pb-4">
            {/* Brand and social profiles */}
            <div className="col-span-full border-b border-canvas/30 pb-5 lg:col-span-1 lg:border-r lg:border-b-0 lg:pr-6 lg:pb-0">
              <Link
                href="/"
                aria-label="RentalNeed.com home"
                className="inline-flex items-center gap-1.5"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 58 44"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-9 w-auto shrink-0 lg:h-10"
                >
                  <path d="M4 40V18L25 3l21 15v7M4 40h17" />
                  <circle cx="25" cy="32" r="5" />
                  <path d="M30 32h23m-6 0v4m-6-4v3" />
                </svg>

                <span className="font-display text-[clamp(1.55rem,2.4vw,2.25rem)] leading-none font-bold tracking-[-0.055em]">
                  RentalNeed.com
                </span>
              </Link>

              <p className="mt-2 max-w-[32ch] text-sm leading-snug sm:text-base">
                Find, rent and list homes, workspaces and event venues in Jaipur.
              </p>

              <div className="mt-2 flex items-center gap-2">
                {socialPlatforms.map((platform) => {
                  const href = socialLinks[platform];

                  return href ? (
                    <a
                      key={platform}
                      href={href}
                      aria-label={`RentalNeed on ${platform}`}
                      className="inline-flex size-8 items-center justify-center rounded-sm hover:text-cream"
                    >
                      <SocialIcon platform={platform} />
                    </a>
                  ) : (
                    <span
                      key={platform}
                      aria-hidden="true"
                      className="inline-flex size-8 items-center justify-center"
                    >
                      <SocialIcon platform={platform} />
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Navigation columns */}
            {footerGroups.map((group) => (
              <nav key={group.title} aria-label={`Footer ${group.title}`}>
                <h2 className="mb-2 font-sans text-base leading-tight font-bold">
                  {group.title}
                </h2>

                <ul className="space-y-1">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-block py-0.5 text-sm leading-tight text-canvas/95 underline-offset-4 hover:underline"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className="border-t border-canvas/55 py-3 text-xs leading-relaxed text-canvas/90">
            © {copyrightYear} RentalNeed.com. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}