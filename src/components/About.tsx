import { aboutFeatures } from "../config/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-ivory py-20 sm:py-24 lg:scroll-mt-24 lg:py-32">
      <div className="shell grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-5">
          <div className="relative">
            <div
              className="absolute -inset-3 border border-gold/25 sm:-inset-4"
              aria-hidden="true"
            />
            <img
              src="/images/about.jpg"
              alt="مسیر ورودی رویال گاردن با درخت‌های گل و سنگ‌فرش در نور عصر"
              width={880}
              height={1184}
              loading="lazy"
              decoding="async"
              className="relative aspect-[4/5] w-full object-cover"
            />
            <div className="absolute bottom-0 left-0 bg-navy/92 px-6 py-4">
              <p className="font-display text-[0.65rem] tracking-[0.28em] text-gold-soft">
                KERMAN · IRAN
              </p>
              <p className="mt-2 text-[0.78rem] text-ivory/85">باغ و تالار رویال گاردن</p>
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal>
            <SectionHeading
              eyebrow="درباره باغ"
              title="رویال گاردن؛ فراتر از یک مکان، تجربه‌ای ماندگار"
            />
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-7 space-y-5 text-sm leading-8 text-muted sm:text-[0.95rem]">
              <p>
                رویال گاردن در کرمان، با دو سالن مستقل و فضایی باغ‌مانند، برای میزبانی
                مراسم و مناسبت‌هایی ساخته شده است که برای شما اهمیت دارند؛ از عروسی و
                نامزدی تا مهمانی‌های خانوادگی و رویدادهای رسمی.
              </p>
              <p>
                ما بر این باوریم که یک مراسم خوب از جزئیات شروع می‌شود: از آرامش ورود
                مهمانان و چیدمانی که با حال‌وهوای شما هماهنگ است، تا توجهی که در تمام
                ساعات مراسم ادامه دارد. تیم رویال گاردن در کنار شماست تا برنامه‌ریزی و
                اجرای مراسم، ساده‌تر و مطمئن‌تر پیش برود.
              </p>
            </div>
          </Reveal>

          <Reveal delay={180}>
            <ul className="mt-10 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {aboutFeatures.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 border-t border-navy/10 pt-4 text-[0.88rem] leading-7 text-ink/85"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
