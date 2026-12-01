import type { Metadata } from "next";
import { PageHeading } from "@/components/PageHeading";
import { ProjectsIndex, CtaBand } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Projects",
  description: "Upcoming, ongoing and completed residential projects by Rathore Group.",
};
export default function Page() {
  return (
    <>
      <PageHeading
        label="Portfolio"
        title="Every address."
        description="Upcoming, ongoing and completed residential projects by Rathore Group, a construction group building since 1994."
      />
      <ProjectsIndex />
      <CtaBand />
    </>
  );
}
