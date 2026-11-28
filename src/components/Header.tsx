import { useEffect, useState } from "react";
import { site, telHrefFor } from "../config/site";
import { toFa } from "../lib/format";
import { IconClose, IconInstagram, IconMenu, IconPhone } from "./Icons";
import { Logo } from "./Logo";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
          scrolled
            ? "bg-ivory/95 shadow-[0_1px_0_rgba(184,137,58,0.25)] backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div
          className={`shell flex items-center justify-between transition-[height] duration-500 ${
            scrolled ? "h-16 lg:h-20" : "h-20 lg:h-24"
          }`}
        >
          <a
            href="#home"
            className="flex items-center gap-3"
            aria-label="رویال گاردن، بازگشت به ابتدای صفحه"
          >
            <Logo
              onDark={!scrolled}
              className="h-12 w-auto lg:h-16"
            />
            <span
              className={`hidden border-r pr-3 text-[0.66rem] leading-5 transition-colors duration-500 sm:block ${
                scrolled ? "border-navy/15 text-muted" : "border-ivory/20 text-ivory/65"
              }`}
            >
              باغ و تالار رویال گاردن
            </span>
          </a>

          <nav aria-label="ناوبری اصلی" className="hidden items-center gap-7 lg:flex">
            {site.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`link-underline text-[0.85rem] transition-colors duration-300 ${
                  scrolled ? "text-ink/75 hover:text-navy" : "text-ivory/85 hover:text-ivory"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a href={site.reservationHref} className="btn btn-gold hidden !px-6 !py-3 text-[0.8rem] lg:inline-flex">
            رزرو و مشاوره مراسم
          </a>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="باز کردن منوی ناوبری"
            aria-expanded={open}
            aria-controls="mobile-menu"
            className={`flex h-11 w-11 items-center justify-center border transition-colors duration-300 lg:hidden ${
              scrolled
                ? "border-navy/20 text-navy hover:border-gold"
                : "border-ivory/30 text-ivory hover:border-gold"
            }`}
          >
            <IconMenu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {open ? (
        <div className="fixed inset-0 z-60 lg:hidden">
          <div
            aria-hidden="true"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-navy-deep/60 backdrop-blur-sm"
          />
          <div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="منوی اصلی موبایل"
            className="menu-panel absolute inset-y-0 right-0 flex w-[88%] max-w-sm flex-col overflow-y-auto bg-navy-deep px-7 pb-10 pt-6"
          >
            <div className="flex items-center justify-between">
              <Logo onDark className="h-14 w-auto" />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="بستن منو"
                autoFocus
                className="flex h-11 w-11 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-gold hover:text-gold"
              >
                <IconClose className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="ناوبری موبایل" className="mt-10 flex flex-col">
              {site.nav.map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-baseline justify-between border-b border-ivory/10 py-4"
                >
                  <span className="text-xl text-ivory/90 transition-colors duration-300 group-hover:text-gold-soft">
                    {item.label}
                  </span>
                  <span className="font-display text-[0.7rem] tracking-[0.2em] text-gold/60">
                    {toFa(String(index + 1).padStart(2, "0"))}
                  </span>
                </a>
              ))}
            </nav>

            <a
              href={site.reservationHref}
              onClick={() => setOpen(false)}
              className="btn btn-gold mt-10 w-full"
            >
              رزرو و مشاوره مراسم
            </a>

            <div className="mt-8 border-t border-ivory/10 pt-6">
              <p className="text-[0.68rem] text-gold-soft/80">{site.management}</p>
              <div className="mt-2 space-y-1 text-sm text-ivory/75">
                {site.phones.map((phone) => (
                  <a
                    key={phone.number}
                    href={telHrefFor(phone.number)}
                    className="flex items-center gap-3 py-1.5 transition-colors hover:text-gold-soft"
                  >
                    <IconPhone className="h-4 w-4 shrink-0 text-gold" />
                    <span dir="ltr">{phone.display}</span>
                  </a>
                ))}
              </div>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center gap-3 text-sm text-ivory/70 transition-colors hover:text-gold-soft"
              >
                <span className="h-px w-4 shrink-0 bg-gold" aria-hidden="true" />
                <span>{site.address.line}</span>
              </a>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center gap-3 text-sm text-ivory/70 transition-colors hover:text-gold-soft"
              >
                <IconInstagram className="h-4 w-4 shrink-0 text-gold" />
                <span dir="ltr">{site.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
