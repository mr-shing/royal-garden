/**
 * تنظیمات مرکزی رویال گاردن
 * ─────────────────────────────────────────────────────────────
 * تمام اطلاعات تماس، نشانی، نقشه و شبکه‌های اجتماعی فقط از همین فایل خوانده می‌شوند.
 * برای به‌روزرسانی سایت کافی است مقادیر زیر را تغییر دهید.
 */

export type NavItem = { label: string; href: string };
export type PhoneNumber = { number: string; display: string };

type SiteConfig = {
  name: string;
  nameEn: string;
  url: string;
  /** مسیر لوگوی اصلی و نسخه روشن آن برای سطوح تیره */
  brand: {
    logo: string;
    logoLight: string;
  };
  /** شماره‌های تماس مجموعه؛ شماره اول شماره اصلی است */
  phones: PhoneNumber[];
  /** نام مدیریت مجموعه که زیر شماره‌ها نمایش داده می‌شود */
  management: string;
  instagram: string;
  instagramHandle: string;
  address: {
    line: string;
    city: string;
    country: string;
  };
  coordinates: {
    lat: number;
    lng: number;
    display: string;
  };
  mapsUrl: string;
  mapEmbedUrl: string;
  nav: NavItem[];
  reservationHref: string;
};

export const site: SiteConfig = {
  name: "رویال گاردن",
  nameEn: "Royal Garden",
  url: "https://royal-garden.ir",

  brand: {
    logo: "/images/logo.png",
    logoLight: "/images/logo-light.png",
  },

  // شماره‌ها به شکل محلی وارد می‌شوند؛ لینک تماس به‌صورت خودکار با +98 ساخته می‌شود.
  phones: [
    { number: "09133986394", display: "۰۹۱۳۳۹۸۶۳۹۴" },
    { number: "09131975838", display: "۰۹۱۳۱۹۷۵۸۳۸" },
  ],
  management: "با مدیریت سلطانی‌زاده — داور",

  instagram: "https://www.instagram.com/royal__.garden/",
  instagramHandle: "@royal__.garden",

  address: {
    line: "کرمان، جاده قدیم ماهان",
    city: "کرمان",
    country: "ایران",
  },

  coordinates: {
    lat: 30.244732,
    lng: 57.157304,
    display: "۳۰٫۲۴۴۷۳۲، ۵۷٫۱۵۷۳۰۴",
  },

  mapsUrl: "https://www.google.com/maps?q=30.244732,57.157304",
  mapEmbedUrl:
    "https://www.google.com/maps?q=30.244732,57.157304&hl=fa&z=14&output=embed",

  nav: [
    { label: "خانه", href: "#home" },
    { label: "معرفی باغ", href: "#about" },
    { label: "سالن‌ها", href: "#halls" },
    { label: "مراسم‌ها", href: "#events" },
    { label: "گالری تصاویر", href: "#gallery" },
    { label: "تماس با ما", href: "#contact" },
  ],

  reservationHref: "#reservation",
};

export const hasPhone = site.phones.length > 0;

export const primaryPhone = site.phones[0];

/** ساخت لینک تماس از شماره محلی (۰۹۱۲...) یا بین‌المللی (+۹۸...) */
export function telHrefFor(number: string): string {
  const digits = number.replace(/[^\d+]/g, "");
  if (digits.startsWith("0")) return `tel:+98${digits.slice(1)}`;
  return `tel:${digits}`;
}

/** مقصد دکمه‌های «تماس»: شماره اصلی، یا دایرکت اینستاگرام در صورت خالی بودن شماره‌ها */
export const contactHref = hasPhone ? telHrefFor(primaryPhone.number) : site.instagram;
