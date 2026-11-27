import { InquiryForm } from "@/components/forms/inquiry-form";
import { RichText } from "@/components/site/rich-text";
import { Badge } from "@/components/ui/badge";
import type { formCopy as FormCopy } from "@/content/pages/contact";
import type { homePage } from "@/content/pages/home";
import type { talentCta as TalentCta } from "@/content/pages/shared";
import type { InterestOption } from "@/content/types";

export function HomeContact({
  content,
  cta,
  form,
  interests,
}: {
  content: (typeof homePage)["contact"];
  cta: typeof TalentCta;
  form: typeof FormCopy;
  interests: InterestOption[];
}) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="site-container section-y">
      <div className="grid-fit-400 gap-[clamp(36px,5vw,72px)] rounded-band bg-rose p-[clamp(32px,5vw,72px)] text-paper">
        <div className="flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-6">
            <div className="eyebrow">{content.eyebrow}</div>
            <h2
              id="contact-title"
              className="m-0 font-display text-[clamp(38px,5vw,76px)] leading-[.96] font-semibold tracking-[-.035em]"
            >
              <RichText value={cta.title} accentClassName="" />
            </h2>
            <p className="m-0 max-w-[480px] text-[18px] leading-[1.55]">{content.intro}</p>
          </div>
          <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0">
            {content.tags.map((t) => (
              <li key={t}>
                <Badge variant="outline-light">{t}</Badge>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-panel bg-paper p-[clamp(24px,3vw,36px)] text-ink">
          <InquiryForm variant="compact" copy={form} interests={interests} />
        </div>
      </div>
    </section>
  );
}
