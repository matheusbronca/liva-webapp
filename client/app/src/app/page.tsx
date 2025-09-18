import { CallToActionSection } from "@/components/pages/home/CallToActionSection";

import { FormSection } from "@/components/pages/home/FormSection";
import { HeroSlider } from "@/components/pages/home/HeroSlider";
import { GridSection } from "@/components/pages/home/GridSection";

export default function Home() {
  return (
    <section className="">
      <HeroSlider />
      <CallToActionSection />
      <FormSection />
      <GridSection />
    </section>
  );
}
