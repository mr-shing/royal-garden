export type EventItem = {
  title: string;
  description: string;
  image: string;
  alt: string;
  /** مراسم‌های آرام، مثل ختم و یادبود، با تصویر و tonal ملایم‌تر نمایش داده می‌شوند */
  quiet?: boolean;
};

export type HallItem = {
  label: string;
  title: string;
  description: string;
  image: string;
  alt: string;
};

export type GalleryItem = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const aboutFeatures = [
  "دو سالن مستقل برای میزبانی مراسم‌های جداگانه",
  "چیدمان و هماهنگی متناسب با نوع مراسم",
  "فضایی آرام و چشم‌نواز در دل باغ",
  "فضاهای مناسب برای انواع مراسم و مناسبت‌ها",
  "پذیرایی و مهمان‌نوازی حرفه‌ای",
];

export const events: EventItem[] = [
  {
    title: "مراسم عروسی",
    description:
      "آغاز زندگی مشترک، در فضایی که هر جزئیاتش برای یک شب به‌یادماندنی چیده می‌شود.",
    image: "/images/event-wedding.jpg",
    alt: "میز پذیرایی مراسم عروسی با گل‌های کرم و جزئیات طلایی",
  },
  {
    title: "جشن عقد و نامزدی",
    description:
      "محفلی صمیمی و باشکوه برای اعلام پیوندی که آغاز یک همراهی تازه است.",
    image: "/images/event-engagement.jpg",
    alt: "قوس گل‌آرایی مراسم نامزدی در فضای باغ",
  },
  {
    title: "جشن تولد",
    description:
      "سالگرد یک زندگی، با فضایی گرم و چیدمانی که مهمانان را غافلگیر می‌کند.",
    image: "/images/event-birthday.jpg",
    alt: "میز جشن تولد با کیک و گل‌آرایی ملایم در فضای باغ",
  },
  {
    title: "مراسم ختم و یادبود",
    description:
      "میزبانی آرام و محترمانه برای گرامیداشت یاد عزیزان؛ در فضایی ساده، ساکت و شایسته احترام.",
    image: "/images/event-memorial.jpg",
    alt: "فضای آرام و ساده برای مراسم یادبود با گل‌های سفید",
    quiet: true,
  },
  {
    title: "مهمانی‌های خانوادگی",
    description:
      "دورهمی‌های گرم خانواده‌ها و دوستان، در محیطی دلنشین و بی‌دغدغه.",
    image: "/images/event-family.jpg",
    alt: "میز مهمانی خانوادگی با رومیزی کرم و چیدمانی گرم",
  },
  {
    title: "مراسم و رویدادهای شرکتی",
    description:
      "جلسات، آیین‌های سازمانی و رویدادهای رسمی، با فضایی منظم و حرفه‌ای.",
    image: "/images/event-corporate.jpg",
    alt: "تراس باغ آماده پذیرایی از یک رویداد رسمی شرکتی",
  },
];

export const halls: HallItem[] = [
  {
    label: "سالن ۰۱",
    title: "سالن اول",
    description:
      "فضایی باشکوه برای مراسم‌هایی که به چیدمانی دقیق و جزئیاتی هماهنگ نیاز دارند؛ آماده پذیرایی از مهمانان شما.",
    image: "/images/hall-1.jpg",
    alt: "نمای داخلی سالن اول با میزهای چیده‌شده، صندلی‌های کلاسیک و چلچراغ‌ها",
  },
  {
    label: "سالن ۰۲",
    title: "سالن دوم",
    description:
      "سالنی مستقل و آرام برای میزبانی جداگانه؛ این دو سالن امکان برگزاری هم‌زمان دو مراسم مستقل را فراهم می‌کنند.",
    image: "/images/hall-2.jpg",
    alt: "نمای داخلی سالن دوم با میزهای گرد، پرده‌های سفید و چلچراغ‌ها",
  },
];

export const galleryItems: GalleryItem[] = [
  {
    src: "/images/hall-1.jpg",
    alt: "نمای سالن اول با میزهای چیده‌شده، صندلی‌های کلاسیک و پرده‌های سقفی",
    width: 1600,
    height: 1067,
  },
  {
    src: "/images/garden-tree.jpg",
    alt: "درخت پاییزی باغ با برگ‌های طلایی و فانوس‌های اطراف",
    width: 1200,
    height: 1500,
  },
  {
    src: "/images/gallery-ceremony.jpg",
    alt: "چیدمان سفره عقد با قوس گل، دو صندلی و شمع‌های روشن",
    width: 1200,
    height: 1500,
  },
  {
    src: "/images/gallery-table.jpg",
    alt: "میز چیده‌شده با ظروف سبز، میوه و پذیرایی در سالن",
    width: 1600,
    height: 1067,
  },
  {
    src: "/images/gallery-candles.jpg",
    alt: "شمع‌های استوانه‌ای روشن کنار گل‌آرایی سفید روی میز",
    width: 1200,
    height: 1500,
  },
  {
    src: "/images/hall-2.jpg",
    alt: "نمای سالن دوم با میزهای گرد، صندلی‌های کلاسیک و لامپ‌های سقفی",
    width: 1600,
    height: 1067,
  },
  {
    src: "/images/garden-courtyard.jpg",
    alt: "محوطه باغ در غروب با سازه سنگی و برگ‌های پاییزی",
    width: 1200,
    height: 1500,
  },
];

export type Advantage = {
  icon: "arches" | "calendar" | "leaf" | "sparkle" | "chat";
  title: string;
  description: string;
};

export const advantages: Advantage[] = [
  {
    icon: "arches",
    title: "دو سالن مجزا برای میزبانی مراسم‌های مختلف",
    description:
      "هر مراسم در فضای اختصاصی خود برگزار می‌شود؛ بدون تداخل با برنامه‌های دیگر.",
  },
  {
    icon: "calendar",
    title: "امکان برگزاری انواع مراسم",
    description:
      "از عروسی و نامزدی تا تولد، مراسم یادبود و رویدادهای رسمی.",
  },
  {
    icon: "leaf",
    title: "فضای زیبا و چشم‌نواز",
    description:
      "باغ و سالن‌هایی با چیدمانی آرام و جزئیاتی که فضای مراسم را خاص می‌کند.",
  },
  {
    icon: "sparkle",
    title: "توجه به جزئیات و کیفیت پذیرایی",
    description:
      "از چیدمان میزها تا پذیرایی، جزئیات با دقت و حوصله دنبال می‌شوند.",
  },
  {
    icon: "chat",
    title: "هماهنگی و مشاوره پیش از مراسم",
    description:
      "پیش از رزرو، درباره فضا، چیدمان و روند برگزاری مراسم با شما گفت‌وگو می‌کنیم.",
  },
];
