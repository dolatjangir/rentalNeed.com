import { IMAGES } from "@/constants/images";
import Image from "next/image";
import Link from "next/link";

type PropertyOwnerBannerProps = {
  imageSrc?: string;
  postHref?: string;
};

export default function PropertyOwnerBanner({
  imageSrc = IMAGES.PROPERTY_OWNER_BANNER.JAIPUR_VILLA,
  postHref = "/post-property",
}: PropertyOwnerBannerProps) {
  return (
    <section
      aria-labelledby="property-owner-title"
      className="bg-canvas text-ink"
    >
      <div className="page-shell pb-6 lg:pb-8">
        <div className="grid overflow-hidden rounded-card bg-cream md:grid-cols-[44%_56%]">
          <div className="flex flex-col items-start justify-center px-5 py-6 sm:px-7 md:py-7 lg:px-10 lg:py-8">
            <h2
              id="property-owner-title"
              className="font-display text-section font-bold"
            >
              Have a property to rent?
            </h2>

            <p className="mt-2 max-w-[35ch] text-base leading-snug lg:text-xl">
              List it on RentalNeed.com and connect with tenants in Jaipur.
            </p>

            <Link
              href={postHref}
              className="group mt-4 inline-flex min-h-11 items-center justify-center gap-3 rounded-control bg-terracotta px-5 py-2.5 text-base font-semibold text-white transition-[filter] hover:brightness-95"
            >
              Post a property
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
              >
                <path d="m7.5 4.5 5.5 5.5-5.5 5.5" />
              </svg>
            </Link>
          </div>

          <div className="relative aspect-[2.4/1] overflow-hidden rounded-tl-[4rem] md:aspect-auto md:rounded-tl-[22%_100%]">
            <Image
              src={imageSrc}
              alt=""
              fill
              sizes="(min-width: 1600px) 860px, (min-width: 768px) 54vw, 94vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}