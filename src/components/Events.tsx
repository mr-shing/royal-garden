import { events } from "../config/content";
import { toFa } from "../lib/format";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Events() {
  return (
    <section id="events" className="scroll-mt-20 bg-cream py-20 sm:py-24 lg:scroll-mt-24 lg:py-32">
      <div className="shell">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="مراسم‌ها"
              title="میزبان لحظه‌هایی که برای شما مهم‌اند"
              description="هر مراسم، حال‌وهوای خودش را دارد. در رویال گاردن، فضا و هماهنگی‌ها با نوع مراسم شما تنظیم می‌شود تا مهمانان در آرامش و راحتی میزبانی شوند."
            />
          </Reveal>
          <Reveal delay={120}>
            <p className="max-w-xs border-r border-gold/40 pr-5 text-[0.78rem] leading-7 text-muted lg:mb-2">
              از جشن‌های بزرگ تا دورهمی‌های صمیمی، فضای مناسب هر مناسبت را در کنار هم
              بررسی می‌کنیم.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {events.map((event, index) => (
            <Reveal key={event.title} delay={(index % 3) * 90}>
              <article className="group">
                <div className="relative overflow-hidden bg-navy/10">
                  <img
                    src={event.image}
                    alt={event.alt}
                    loading="lazy"
                    decoding="async"
                    className={`aspect-[4/3] w-full object-cover transition-transform duration-[1.2s] ease-lux group-hover:scale-[1.04] ${
                      event.quiet ? "saturate-[0.45] brightness-[1.03]" : ""
                    }`}
                  />
                  <span className="absolute right-0 top-0 bg-navy/85 px-3 py-1.5 font-display text-[0.68rem] tracking-[0.2em] text-cream">
                    {toFa(String(index + 1).padStart(2, "0"))}
                  </span>
                </div>
                <div className="mt-6 border-t border-navy/10 pt-5">
                  <h3 className="text-lg text-navy sm:text-xl">{event.title}</h3>
                  <p className="mt-3 text-[0.9rem] leading-7 text-muted sm:leading-8">
                    {event.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={80}>
          <p className="mt-14 max-w-3xl border-t border-gold/25 pt-5 text-[0.74rem] leading-7 text-muted">
            برای مراسم ختم و یادبود، فضای مراسم با آرامش و سادگی چیده می‌شود و
            هماهنگی‌ها با احترام به حال مهمانان انجام می‌گیرد.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
