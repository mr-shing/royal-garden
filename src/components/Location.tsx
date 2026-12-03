import { contactHref, hasPhone, site, telHrefFor } from "../config/site";
import { IconInstagram, IconMapPin, IconPhone } from "./Icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Location() {
  return (
    <section id="contact" className="scroll-mt-20 bg-cream py-20 sm:py-24 lg:scroll-mt-24 lg:py-32">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="مسیر و نشانی"
            title="موقعیت رویال گاردن"
            description="رویال گاردن در جاده قدیم ماهان کرمان قرار دارد؛ برای دیدن فضا و انتخاب سالن مناسب، با ما در ارتباط باشید."
          />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between border border-navy/10 bg-ivory p-7 sm:p-9">
              <div className="space-y-7">
                <div className="flex gap-4">
                  <IconMapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <div>
                    <p className="text-[0.72rem] text-gold-ink">نشانی</p>
                    <p className="mt-2 text-sm leading-7 text-ink">{site.address.line}</p>
                    <p className="mt-1 text-xs text-muted">
                      {site.address.city}، {site.address.country}
                    </p>
                    <p className="mt-2 text-[0.72rem] text-muted">
                      مختصات:{" "}
                      <span dir="ltr" className="inline-block">
                        {site.coordinates.display}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 border-t border-navy/10 pt-6">
                  <IconInstagram className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <div>
                    <p className="text-[0.72rem] text-gold-ink">اینستاگرام</p>
                    <a
                      href={site.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 block text-sm text-ink transition-colors hover:text-gold"
                      dir="ltr"
                    >
                      {site.instagramHandle}
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 border-t border-navy/10 pt-6">
                  <IconPhone className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <div>
                    <p className="text-[0.72rem] text-gold-ink">تماس</p>
                    <p className="mt-1.5 text-[0.72rem] text-muted">{site.management}</p>
                    <div className="mt-2 flex flex-col gap-1">
                      {site.phones.map((phone) => (
                        <a
                          key={phone.number}
                          href={telHrefFor(phone.number)}
                          dir="ltr"
                          className="w-fit text-sm text-ink transition-colors hover:text-gold-ink"
                        >
                          {phone.display}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={site.mapLinks.google}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-navy flex-1"
                >
                  مسیریابی با گوگل مپ
                </a>
                <a
                  href={hasPhone ? contactHref : site.instagram}
                  {...(hasPhone ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                  className="btn btn-outline-dark flex-1"
                >
                  {hasPhone ? "تماس با ما" : "پیام در اینستاگرام"}
                </a>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.72rem] text-muted">
                <span>مسیریابی با:</span>
                {[
                  { label: "نشان", href: site.mapLinks.neshan },
                  { label: "بلد", href: site.mapLinks.balad },
                  { label: "ویز", href: site.mapLinks.waze },
                ].map((map) => (
                  <a
                    key={map.label}
                    href={map.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-b border-gold/40 pb-0.5 text-gold-ink transition-colors hover:border-gold-ink"
                  >
                    {map.label}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <div className="relative min-h-[20rem] overflow-hidden border border-gold/25 sm:min-h-[24rem] lg:min-h-full">
              <iframe
                title="نقشه موقعیت باغ و تالار رویال گاردن در کرمان"
                src={site.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0 grayscale-[0.15]"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
