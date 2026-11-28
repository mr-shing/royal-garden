import { useEffect, useState } from "react";
import { contactHref, hasPhone, site } from "../config/site";
import { IconInstagram, IconPhone } from "./Icons";

export function MobileCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.55);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden={!visible}
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-gold/25 bg-ivory/95 px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-md transition-transform duration-500 ease-lux lg:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="flex gap-2.5">
        <a
          href={contactHref}
          {...(hasPhone ? {} : { target: "_blank", rel: "noopener noreferrer" })}
          className="btn btn-outline-dark flex-1 !px-4 !py-3 text-[0.8rem]"
        >
          {hasPhone ? <IconPhone className="h-4 w-4" /> : <IconInstagram className="h-4 w-4" />}
          {hasPhone ? "تماس" : "اینستاگرام"}
        </a>
        <a
          href={site.reservationHref}
          className="btn btn-gold flex-1 !px-4 !py-3 text-[0.8rem]"
        >
          رزرو مراسم
        </a>
      </div>
    </div>
  );
}
