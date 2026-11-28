import { site } from "../config/site";

type LogoProps = {
  /** نسخه روشن برای سطوح تیره (هدر شفاف روی تصویر، منوی موبایل و فوتر) */
  onDark?: boolean;
  className?: string;
};

export function Logo({ onDark = false, className = "" }: LogoProps) {
  return (
    <img
      src={onDark ? site.brand.logoLight : site.brand.logo}
      alt="رویال گاردن"
      width={150}
      height={112}
      decoding="async"
      className={className}
    />
  );
}
