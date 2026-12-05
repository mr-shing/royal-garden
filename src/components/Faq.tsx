import { faqs } from "../config/content";
import { site } from "../config/site";
import { IconArrowLeft } from "./Icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/** داده ساختاریافته سوالات متداول؛ از همان آرایه faqs ساخته می‌شود تا متن صفحه و اسکیما یکی بماند */
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://royal-garden.ir/#faq",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export function Faq() {
  return (
    <section
      id="faq"
      className="scroll-mt-20 bg-ivory py-20 sm:py-24 lg:scroll-mt-24 lg:py-32"
    >
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                eyebrow="پرسش‌های متداول"
                title="باغ تالار رویال گاردن در کرمان؛ پاسخ پرسش‌های پرتکرار"
                description="اگر درباره فضا، سالن‌ها، مسیر یا رزرو مراسم در باغ تالار کرمان سوالی دارید، پاسخ‌های زیر را بخوانید."
              />
              <a
                href={site.reservationHref}
                className="mt-8 inline-flex items-center gap-2 border-b border-gold/50 pb-1.5 text-[0.82rem] text-gold-ink transition-colors hover:border-gold-ink hover:text-navy"
              >
                پرسش دیگری دارید؟ تماس بگیرید
                <IconArrowLeft className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          {faqs.map((faq, index) => (
            <Reveal key={faq.question} delay={Math.min(index, 4) * 60}>
              <details className="group border-t border-navy/10 py-5" open={index === 0}>
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-[1rem] leading-7 text-navy [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <span
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-lg leading-7 text-gold transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-[0.88rem] leading-8 text-muted">{faq.answer}</p>
              </details>
            </Reveal>
          ))}

          <p className="border-t border-navy/10 pt-6 text-[0.72rem] leading-7 text-muted">
            رویال گاردن، باغ تالار در کرمان؛ دو سالن مجزا و محوطه باغ برای برگزاری
            عروسی، عقد و نامزدی، تولد و مراسم خانوادگی در جاده قدیم ماهان.
          </p>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </section>
  );
}
