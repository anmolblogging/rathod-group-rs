import ScrollJourney from "@/components/ScrollJourney";
import { ResidentialProjects, Story, Portfolio, ContactSection, CtaBand } from "@/components/Sections";
import "./hero.css";

export default function Home() {
  return (
    <>
      <ScrollJourney />
      <ResidentialProjects />
      <Story />
      <Portfolio />
      <ContactSection />
      <CtaBand />
    </>
  );
}
