import { halls } from "../config/content";
import { IconArrowLeft } from "./Icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Halls() {
  return (
    <section id="halls" className="scroll-mt-20 overflow-hidden bg-navy py-20 sm:py-24 lg:scroll-mt-24 lg:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="سالن‌ها"
            title="دو سالن مجزا، برای میزبانی شایسته‌تر"
            description="دو سالن مستقل رویال گاردن این امکان را فراهم می‌کنند که هر مراسم، فضای اختصاصی خود را داشته باشد و برنامه‌ها بدون تداخل با یکدیگر پیش بروند."
            align="center"
            tone="light"
          />
        </Reveal>
      </div>

      <div className="mt-12 grid gap-px bg-gold/20 lg:mt-16 lg:grid-cols-2">
        {halls.map((hall, index) => (
          <Reveal key={hall.title} delay={index * 120}>
            <article className="group relative isolate flex h-full min-h-[26rem] flex-col justify-end overflow-hidden bg-navy-deep sm:min-h-[30rem] lg:min-h-[36rem]">
              <img
                src={hall.image}
                alt={hall.alt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover opacity-70 transition-all duration-[1.4s] ease-lux group-hover:scale-[1.03] group-hover:opacity-80"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/45 to-navy-deep/10"
                aria-hidden="true"
              />
              <div className="relative p-8 sm:p-12">
                <p className="eyebrow">{hall.label}</p>
                <h3 className="mt-4 text-[1.8rem] text-ivory sm:text-4xl">{hall.title}</h3>
                <p className="mt-4 max-w-md text-[0.9rem] leading-8 text-ivory/70">
                  {hall.description}
                </p>
                <a
                  href="#gallery"
                  className="mt-7 inline-flex w-fit items-center gap-2 border-b border-gold/40 pb-1.5 text-[0.82rem] text-gold-soft transition-colors duration-300 hover:border-gold-soft hover:text-ivory"
                >
                  مشاهده در گالری
                  <IconArrowLeft className="h-4 w-4" />
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="shell">
        <Reveal delay={100}>
          <p className="mt-10 text-center text-[0.72rem] leading-7 text-ivory/45">
            دو سالن مجموعه به‌صورت مستقل رزرو می‌شوند؛ برای انتخاب سالن مناسب، با تیم
            رویال گاردن مشورت کنید.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
