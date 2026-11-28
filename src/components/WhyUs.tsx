import type { ComponentType } from "react";
import { advantages, type Advantage } from "../config/content";
import { toFa } from "../lib/format";
import {
  IconArches,
  IconArrowLeft,
  IconCalendar,
  IconChat,
  IconLeaf,
  IconSparkle,
} from "./Icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { site } from "../config/site";

const iconMap: Record<Advantage["icon"], ComponentType<{ className?: string }>> = {
  arches: IconArches,
  calendar: IconCalendar,
  leaf: IconLeaf,
  sparkle: IconSparkle,
  chat: IconChat,
};

export function WhyUs() {
  return (
    <section id="why" className="scroll-mt-20 bg-ivory py-20 sm:py-24 lg:scroll-mt-24 lg:py-32">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                eyebrow="تجربه میزبانی"
                title="چرا رویال گاردن؟"
                description="ما تلاش می‌کنیم هر مراسم، ساده‌تر و مطمئن‌تر از آنچه تصور می‌کنید برگزار شود؛ از اولین مشاوره تا پایان مراسم."
              />
              <a
                href={site.reservationHref}
                className="mt-8 inline-flex items-center gap-2 border-b border-gold/50 pb-1.5 text-[0.82rem] text-gold-ink transition-colors hover:border-gold-ink hover:text-navy"
              >
                درخواست مشاوره
                <IconArrowLeft className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          <div className="grid gap-x-10 sm:grid-cols-2">
            {advantages.map((advantage, index) => {
              const Icon = iconMap[advantage.icon];
              return (
                <Reveal key={advantage.title} delay={(index % 2) * 90}>
                  <article className="flex gap-4 border-t border-navy/10 py-7">
                    <span className="mt-1 text-gold">
                      <Icon className="h-7 w-7" />
                    </span>
                    <div>
                      <p className="font-display text-[0.65rem] tracking-[0.2em] text-gold-ink/70">
                        {toFa(String(index + 1).padStart(2, "0"))}
                      </p>
                      <h3 className="mt-2 text-[1rem] leading-7 text-navy">
                        {advantage.title}
                      </h3>
                      <p className="mt-2 text-[0.88rem] leading-7 text-muted">
                        {advantage.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}

            <Reveal delay={120}>
              <blockquote className="flex h-full flex-col justify-center border-t border-gold/30 py-7">
                <p className="text-[1.05rem] leading-9 text-navy/80">
                  «هر مراسم، داستان خودش را دارد؛ ما فضای روایت آن را فراهم می‌کنیم.»
                </p>
                <footer className="mt-4 text-[0.7rem] text-gold-ink">
                  رویال گاردن
                </footer>
              </blockquote>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
