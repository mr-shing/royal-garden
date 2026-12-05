import { About } from "./components/About";
import { Events } from "./components/Events";
import { Faq } from "./components/Faq";
import { Footer } from "./components/Footer";
import { Gallery } from "./components/Gallery";
import { Halls } from "./components/Halls";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Location } from "./components/Location";
import { MobileCta } from "./components/MobileCta";
import { Reservation } from "./components/Reservation";
import { WhyUs } from "./components/WhyUs";

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">
        رفتن به محتوای اصلی
      </a>

      <Header />

      <main id="main">
        <Hero />
        <About />
        <Events />
        <Halls />
        <Gallery />
        <WhyUs />
        <Reservation />
        <Faq />
        <Location />
      </main>

      <Footer />

      {/* فضای امن برای نوار تماس ثابت در موبایل */}
      <div aria-hidden="true" className="h-[84px] bg-navy-deep lg:hidden" />

      <MobileCta />
    </>
  );
}
