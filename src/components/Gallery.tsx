import { useEffect, useState } from "react";
import { galleryItems } from "../config/content";
import { site } from "../config/site";
import { IconChevronLeft, IconChevronRight, IconClose, IconInstagram } from "./Icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowLeft") {
        setActive((current) => (current === null ? null : (current + 1) % galleryItems.length));
      }
      if (event.key === "ArrowRight") {
        setActive((current) =>
          current === null
            ? null
            : (current - 1 + galleryItems.length) % galleryItems.length,
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [active]);

  const activeItem = active === null ? null : galleryItems[active];

  const showNext = () =>
    setActive((current) => (current === null ? null : (current + 1) % galleryItems.length));
  const showPrev = () =>
    setActive((current) =>
      current === null ? null : (current - 1 + galleryItems.length) % galleryItems.length,
    );

  return (
    <section id="gallery" className="scroll-mt-20 bg-ivory py-20 sm:py-24 lg:scroll-mt-24 lg:py-32">
      <div className="shell">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="گالری تصاویر"
              title="نگاهی به فضا و جزئیات رویال گاردن"
              description="از باغ و نورپردازی شبانه تا چیدمان میزها و سالن‌ها؛ تصاویری از حال‌وهوایی که در انتظار مراسم شماست."
            />
          </Reveal>
          <Reveal delay={120}>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-dark w-fit"
            >
              <IconInstagram className="h-4 w-4" />
              مشاهده تصاویر بیشتر در اینستاگرام
            </a>
          </Reveal>
        </div>

        <div className="mt-12 columns-2 gap-3 sm:gap-4 md:columns-3 lg:mt-16 lg:gap-5">
          {galleryItems.map((item, index) => (
            <button
              key={item.src + index}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`بزرگ‌نمایی تصویر: ${item.alt}`}
              className="group relative mb-3 block w-full break-inside-avoid overflow-hidden bg-navy/5 sm:mb-4 lg:mb-5"
            >
              <img
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                loading="lazy"
                decoding="async"
                className="h-auto w-full object-cover transition-transform duration-[1.1s] ease-lux group-hover:scale-[1.03]"
              />
              <span
                className="pointer-events-none absolute inset-0 bg-navy-deep/0 transition-colors duration-500 group-hover:bg-navy-deep/15"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute inset-x-3 bottom-3 border border-ivory/50 px-3 py-2 text-[0.68rem] leading-5 text-ivory opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                aria-hidden="true"
              >
                {item.alt}
              </span>
            </button>
          ))}
        </div>

        <p className="mt-6 text-[0.72rem] leading-6 text-muted">
          تصاویر این گالری جنبه نمایشی دارند و با عکس‌های واقعی مجموعه جایگزین می‌شوند.
        </p>
      </div>

      {activeItem ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="نمایش بزرگ تصویر گالری"
          className="fade-in fixed inset-0 z-70 flex items-center justify-center bg-navy-deep/96 p-4 sm:p-10"
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            onClick={() => setActive(null)}
            aria-label="بستن نمایش تصویر"
            autoFocus
            className="absolute left-4 top-4 z-10 flex h-11 w-11 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-gold hover:text-gold sm:left-8 sm:top-8"
          >
            <IconClose className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showPrev();
            }}
            aria-label="تصویر قبلی"
            className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-gold hover:text-gold sm:right-8"
          >
            <IconChevronRight className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            aria-label="تصویر بعدی"
            className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-gold hover:text-gold sm:left-8"
          >
            <IconChevronLeft className="h-5 w-5" />
          </button>

          <figure className="max-h-full" onClick={(event) => event.stopPropagation()}>
            <img
              src={activeItem.src}
              alt={activeItem.alt}
              className="mx-auto max-h-[78vh] w-auto max-w-full object-contain"
            />
            <figcaption className="mt-4 text-center text-[0.75rem] leading-6 text-ivory/60">
              {activeItem.alt}
            </figcaption>
          </figure>
        </div>
      ) : null}
    </section>
  );
}
