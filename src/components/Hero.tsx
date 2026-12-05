import { site } from "../config/site";
import { IconArrowLeft } from "./Icons";

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-navy-deep"
    >
      <img
        src="/images/hero.jpg"
        alt="باغ رویال گاردن در نورپردازی غروب، با میزهای چیده‌شده و چراغ‌های رشته‌ای"
        width={1392}
        height={752}
        fetchPriority="high"
        className="hero-zoom absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,#0b1a31_8%,rgba(11,26,49,0.88)_38%,rgba(11,26,49,0.55)_68%,rgba(11,26,49,0.62)_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-5 hidden border border-ivory/15 sm:inset-7 lg:block"
        aria-hidden="true"
      />

      <div className="shell relative w-full pb-8 pt-28 sm:pb-16 sm:pt-32 lg:pb-20 lg:pt-40">
        <div className="max-w-3xl [text-shadow:0_1px_18px_rgba(11,26,49,0.5)]">
          <p className="hero-rise eyebrow text-gold-soft" style={{ animationDelay: "120ms" }}>
باغ تالار · جاده قدیم ماهان، کرمان
          </p>

          <h1
            className="hero-rise mt-4 text-[1.75rem] leading-[1.55] text-ivory sm:mt-6 sm:text-[2.9rem] sm:leading-[1.5] lg:text-[3.7rem] lg:leading-[1.45]"
            style={{ animationDelay: "240ms" }}
          >
            باغ تالار <span className="text-gold-soft">رویال گاردن</span>
            <span className="block">برگزاری مراسم در کرمان</span>
          </h1>

          <p
            className="hero-rise mt-4 max-w-xl text-[0.85rem] leading-7 text-ivory/75 sm:mt-6 sm:text-[0.95rem] sm:leading-9"
            style={{ animationDelay: "360ms" }}
          >
            لحظه‌های خاص شما، در فضایی به‌یادماندنی. رویال گاردن با دو سالن مجزا و
            محوطه باغ، میزبان عروسی، عقد و نامزدی، تولد و مراسم‌های خانوادگی و رسمی است.
          </p>

          <div
            className="hero-rise mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:gap-4"
            style={{ animationDelay: "480ms" }}
          >
            <a href={site.reservationHref} className="btn btn-gold">
              مشاوره و رزرو مراسم
              <IconArrowLeft className="h-4 w-4" />
            </a>
            <a href="#gallery" className="btn btn-outline-light">
              مشاهده گالری تصاویر
            </a>
          </div>

          <ul
            className="hero-rise mt-10 hidden flex-wrap items-center gap-x-8 gap-y-4 border-t border-ivory/15 pt-6 text-[0.72rem] text-ivory/60 sm:mt-14 sm:flex sm:text-xs"
            style={{ animationDelay: "600ms" }}
          >
            <li className="flex items-center gap-2.5">
              <span className="h-1 w-1 rotate-45 bg-gold" aria-hidden="true" />
              دو سالن مستقل
            </li>
            <li className="flex items-center gap-2.5">
              <span className="h-1 w-1 rotate-45 bg-gold" aria-hidden="true" />
              میزبانی انواع مراسم
            </li>
            <li className="flex items-center gap-2.5">
              <span className="h-1 w-1 rotate-45 bg-gold" aria-hidden="true" />
              مشاوره پیش از رزرو
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
