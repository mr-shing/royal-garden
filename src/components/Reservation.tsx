import { contactHref, hasPhone, site, telHrefFor } from "../config/site";
import { IconPhone } from "./Icons";

export function Reservation() {
  return (
    <section
      id="reservation"
      className="relative scroll-mt-20 overflow-hidden bg-navy-deep py-20 sm:py-24 lg:scroll-mt-24 lg:py-32"
    >
      <img
        src="/images/event-wedding.jpg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover opacity-25"
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(to_bottom,#0b1a31f2,#0b1a31cc_45%,#0b1a31f2)]"
        aria-hidden="true"
      />

      <div className="shell relative">
        <div className="mx-auto max-w-3xl border border-gold/30 px-5 py-12 text-center sm:px-12 sm:py-16 lg:py-20">
          <p className="eyebrow justify-center">رزرو و مشاوره</p>
          <h2 className="mt-6 max-w-2xl text-pretty text-[1.6rem] leading-[1.7] text-ivory sm:text-4xl sm:leading-[1.6] lg:text-[2.6rem]">
            برای ثبت لحظه‌های خاصتان، با ما همراه شوید
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-[0.9rem] leading-8 text-ivory/65">
            برای آشنایی با فضای باغ، مشاهده سالن‌ها و دریافت مشاوره درباره برگزاری
            مراسم، با مجموعه رویال گاردن در ارتباط باشید.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
            <a href={contactHref} className="btn btn-gold">
              {hasPhone ? "تماس برای رزرو" : "درخواست مشاوره در اینستاگرام"}
            </a>
            <a
              href={hasPhone ? site.instagram : "#gallery"}
              {...(hasPhone ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="btn btn-outline-light"
            >
              {hasPhone ? "مشاهده اینستاگرام" : "مشاهده گالری تصاویر"}
            </a>
          </div>

          {hasPhone ? (
            <div className="mt-8 border-t border-ivory/15 pt-6">
              <p className="text-[0.72rem] text-gold-soft/90">{site.management}</p>
              <div className="mt-2 flex flex-col items-center justify-center gap-0.5 sm:flex-row sm:gap-10">
                {site.phones.map((phone) => (
                  <a
                    key={phone.number}
                    href={telHrefFor(phone.number)}
                    className="inline-flex items-center gap-2 py-2 text-ivory/80 transition-colors duration-300 hover:text-ivory"
                  >
                    <IconPhone className="h-4 w-4 shrink-0 text-gold-soft" />
                    <span dir="ltr" className="text-[0.95rem] tracking-[0.05em]">
                      {phone.display}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
