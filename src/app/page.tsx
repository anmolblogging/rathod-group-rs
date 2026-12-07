import ScrollJourney from "@/components/ScrollJourney";
import PropertySpotlight from "@/components/PropertySpotlight";
import { Story, Portfolio, ContactSection, CtaBand } from "@/components/Sections";
import "./hero.css";

export default function Home() {
  return (
    <>
      <ScrollJourney />
      <PropertySpotlight />
      <Story />
      <Portfolio />
      <ContactSection />
      <CtaBand />
    </>
  );
}
