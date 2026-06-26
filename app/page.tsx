import { CTA } from "@/components/CTA";
import { DayNight } from "@/components/DayNight";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Location } from "@/components/Location";
import { Menu } from "@/components/Menu";
import { Story } from "@/components/Story";

export default function Home() {
  return (
    <main>
      <Hero />
      <Location />
      <Menu />
      <Gallery />
      <Story />
      <DayNight />
      <CTA />
      <Footer />
    </main>
  );
}
