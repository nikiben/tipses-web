import Image from "next/image";
import Link from "next/link";

import type { footer as FooterContent } from "@/content/navigation";
import type { ImageAsset, Organization, SocialPlatform } from "@/content/types";
import { formatAddress } from "@/lib/format";

/** Icons are presentation, so they live in code; content only names the platform. */
const socialIcons: Record<SocialPlatform, string> = {
  x: "/icons/x.svg",
  youtube: "/icons/youtube.svg",
  instagram: "/icons/instagram.svg",
};

const colTitle = "mb-1.5 text-[12px] font-semibold tracking-[.14em] text-blush uppercase";
const footLink = "text-paper transition-colors hover:text-blush";

export function SiteFooter({
  content,
  organization,
  logo,
}: {
  content: typeof FooterContent;
  organization: Organization;
  logo: ImageAsset;
}) {
  return (
    <footer className="bg-ink text-paper">
      <div className="site-container flex flex-col gap-16 pt-[clamp(56px,7vw,96px)] pb-8">
        <div className="grid-fit-220 gap-10">
          <div className="flex min-w-0 flex-col gap-[18px]">
            <div className="self-start rounded-field bg-paper px-3.5 py-2.5">
              <Image
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                className="block h-[34px] w-auto"
              />
            </div>
            <p className="m-0 max-w-[380px] leading-[1.6] text-line">{content.blurb}</p>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-3">
            <span className={colTitle}>{content.exploreTitle}</span>
            {content.explore.map((l) => (
              <Link key={l.href} href={l.href} className={footLink}>
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            <span className={colTitle}>{content.contactTitle}</span>
            <span>{formatAddress(organization.address)}</span>
            <a href={`mailto:${organization.email}`} className={footLink}>
              {organization.email}
            </a>
            {organization.phone && (
              <a href={`tel:${organization.phone.tel}`} className={footLink}>
                {organization.phone.display}
              </a>
            )}
            {organization.socials.length > 0 && (
              <div className="mt-2 flex gap-2.5">
                {organization.socials.map((s) => (
                  <a
                    key={s.platform}
                    href={s.url}
                    aria-label={s.label}
                    className="flex size-10 items-center justify-center rounded-full border border-gray-700 transition-colors hover:border-rose hover:bg-rose"
                  >
                    <Image
                      src={socialIcons[s.platform]}
                      alt=""
                      width={16}
                      height={16}
                      unoptimized
                      className="block size-4"
                    />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-4 border-t border-gray-900 pt-6 text-[13px] text-gray-400">
          <span>{content.copyright}</span>
        </div>
      </div>
    </footer>
  );
}
