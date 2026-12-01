import type { Metadata } from "next";
import { PageHeading } from "@/components/PageHeading";
import { MissionVision, Values, AboutStory, Milestones, Leadership, CtaBand } from "@/components/Sections";
import { aboutPage } from "@/data/site";

export const metadata: Metadata = {
  title: "About us",
  description: "Rathore Group Real Estate: our story, our values, our residential projects and the people behind them.",
};
export default function Page() {
  const h = aboutPage.heading;
  return (
    <>
      <PageHeading label={h.label} title={h.title} description={h.description} />
      <MissionVision />
      <Values />
      <AboutStory />
      <Milestones />
      <Leadership />
      <CtaBand />
    </>
  );
}
