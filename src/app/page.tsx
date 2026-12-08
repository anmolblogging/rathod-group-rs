import ScrollJourney from "@/components/ScrollJourney";
import PropertySpotlight from "@/components/PropertySpotlight";
import { Story, ContactSection, CtaBand } from "@/components/Sections";
import "./hero.css";

export default function Home() {
  return (
    <>
      <ScrollJourney />
      <PropertySpotlight />
      <Story />
      <ContactSection />
      <CtaBand />
    </>
  );
}
