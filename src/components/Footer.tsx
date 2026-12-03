import { site, telHrefFor } from "../config/site";
import { Logo } from "./Logo";

function persianYear(): string {
  try {
    return new Intl.DateTimeFormat("fa-IR-u-ca-persian", { year: "numeric" }).format(new Date());
  } catch {
    return "";
  }
}

export function Footer() {
  const year = persianYear();

  return (
    <footer className="bg-navy-deep pt-16 text-ivory/70 lg:pt-20">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div>
              <Logo onDark className="h-20 w-auto sm:h-24" />
              <p className="mt-3 text-[0.7rem] text-ivory/50">باغ و تالار رویال گاردن</p>
            </div>
            <p className="mt-6 max-w-sm text-[0.85rem] leading-8 text-ivory/55">
              باغ و تالار رویال گاردن؛ میزبان مراسم عروسی، نامزدی، تولد، مهمانی‌های
              خانوادگی و رویدادهای رسمی در کرمان. دو سالن مجزا، فضایی آرام و میزبانی‌ای
              که به یاد می‌ماند.
            </p>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="mt-6 inline-flex items-center gap-2 border-b border-gold/30 pb-1.5 text-[0.78rem] text-gold-soft transition-colors hover:border-gold-soft hover:text-ivory"
            >
              {site.instagramHandle}
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[0.72rem] text-gold">دسترسی سریع</p>
            <nav aria-label="ناوبری فوتر" className="mt-5 grid gap-3">
              {site.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="w-fit text-[0.85rem] text-ivory/60 transition-colors hover:text-ivory"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="lg:col-span-4">
            <p className="text-[0.72rem] text-gold">ارتباط با ما</p>
            <div className="mt-5 space-y-4 text-[0.85rem] leading-7">
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-ivory/60 transition-colors hover:text-ivory"
              >
                {site.address.line}
                <span className="mt-0.5 block text-[0.72rem] text-ivory/40">
                  {site.address.city}، {site.address.country}
                </span>
              </a>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-fit text-ivory/60 transition-colors hover:text-ivory"
              >
                اینستاگرام:{" "}
                <span dir="ltr" className="inline-block">
                  {site.instagramHandle}
                </span>
              </a>
              <div>
                <p className="text-[0.72rem] text-ivory/40">{site.management}</p>
                <div className="mt-2 flex flex-col gap-1.5">
                  {site.phones.map((phone) => (
                    <a
                      key={phone.number}
                      href={telHrefFor(phone.number)}
                      className="block w-fit text-ivory/60 transition-colors hover:text-ivory"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-ivory/10 py-7 text-[0.72rem] text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} رویال گاردن — تمامی حقوق محفوظ است.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>عکس‌های سالن‌ها و باغ واقعی‌اند؛ تصاویر بخش مراسم نمایشی است.</span>
            <a href="#home" className="transition-colors hover:text-gold-soft">
              بازگشت به بالا ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
