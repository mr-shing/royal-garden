const faDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

/** تبدیل ارقام لاتین نمایشی به ارقام فارسی */
export function toFa(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => faDigits[Number(digit)]);
}
