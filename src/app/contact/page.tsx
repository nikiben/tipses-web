import type { Metadata } from "next";

import { InquiryForm } from "@/components/forms/inquiry-form";
import { Breadcrumb, MediaFrame } from "@/components/site/primitives";
import { RichText } from "@/components/site/rich-text";
import { getContactPage, getFormContent, getOrganization } from "@/lib/content";
import { formatAddress } from "@/lib/format";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getContactPage();
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: "/contact" },
  };
}

const rowLabel = "text-[13px] font-semibold tracking-[.1em] text-gray-500 uppercase";
const rowValue = "font-display text-[clamp(20px,2vw,26px)] font-semibold tracking-[-.01em]";

export default async function ContactPage() {
  const [page, forms, organization] = await Promise.all([
    getContactPage(),
    getFormContent(),
    getOrganization(),
  ]);
  const office = formatAddress(organization.address);

  const links = [
    { label: page.labels.email, value: organization.email, href: `mailto:${organization.email}` },
    ...(organization.phone
      ? [
          {
            label: page.labels.phone,
            value: organization.phone.display,
            href: `tel:${organization.phone.tel}`,
          },
        ]
      : []),
  ];

  return (
    <>
      <section
        aria-labelledby="contact-h1"
        className="site-container pt-[clamp(40px,6vw,88px)] pb-[clamp(64px,8vw,112px)]"
      >
        <div className="grid-fit-440 items-start gap-[clamp(40px,6vw,88px)]">
          <div className="flex flex-col gap-8">
            <Breadcrumb current={page.breadcrumb} />
            <h1
              id="contact-h1"
              className="m-0 font-display text-[clamp(46px,6.4vw,96px)] leading-[.94] font-semibold tracking-[-.035em] text-balance"
            >
              <RichText value={page.title} />
            </h1>
            <p className="m-0 max-w-[500px] text-lead text-gray-900">{page.intro}</p>
            <div className="flex flex-col border-t-[1.5px] border-ink">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="grid grid-cols-[120px_minmax(0,1fr)_auto] items-center gap-4 border-b border-line py-[22px] hover:text-rose"
                >
                  <span className={rowLabel}>{l.label}</span>
                  <span className={rowValue}>{l.value}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
              <div className="grid grid-cols-[120px_minmax(0,1fr)] items-center gap-4 border-b border-line py-[22px]">
                <span className={rowLabel}>{page.labels.office}</span>
                <span className={rowValue}>{office}</span>
              </div>
            </div>
          </div>

          <div
            id="inquire"
            className="scroll-mt-[90px] rounded-media bg-mist p-[clamp(24px,3.4vw,44px)]"
          >
            <InquiryForm variant="full" copy={forms.copy} interests={forms.interests} />
          </div>
        </div>
      </section>

      <section aria-labelledby="next-title" className="bg-ink text-paper">
        <div className="site-container flex flex-col gap-10 section-y-sm">
          <h2 id="next-title" className="m-0 text-h2 font-semibold">
            <RichText value={page.next.title} accentClassName="text-blush" />
          </h2>
          <ol className="m-0 grid-fit-260 list-none gap-3.5 p-0">
            {page.next.steps.map((s) => (
              <li key={s.n} className="flex flex-col gap-3 border-t border-gray-700 pt-6">
                <span className="font-display text-[14px] font-semibold text-blush">{s.n}</span>
                <h3 className="m-0 font-display text-[26px] font-semibold tracking-[-.015em]">
                  {s.title}
                </h3>
                <p className="m-0 leading-[1.55] text-line">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-label="Toronto" className="site-container section-y-sm">
        <MediaFrame
          image={page.office.image}
          sizes="(min-width: 1360px) 1264px, 100vw"
          className="min-h-[clamp(280px,32vw,440px)] rounded-media"
        >
          <div className="absolute bottom-[clamp(16px,2.4vw,32px)] left-[clamp(16px,2.4vw,32px)] flex flex-col gap-1 rounded-tile bg-paper px-[22px] py-[18px]">
            <span className="text-[12px] font-semibold tracking-[.12em] text-rose uppercase">
              {page.office.eyebrow}
            </span>
            <span className="font-display text-[20px] font-semibold">{office}</span>
          </div>
        </MediaFrame>
      </section>
    </>
  );
}
