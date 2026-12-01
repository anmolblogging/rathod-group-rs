import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeading } from "@/components/PageHeading";
import { ContactSection, EnquiryForm } from "@/components/Sections";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Enquire about a Rathore Group residential project, or visit our office in Borivali West, Mumbai.",
};
export default function Page() {
  return (
    <>
      <PageHeading
        label="Contact"
        title={["Let’s find your", "next address."]}
        description="Ask about a project, book a site visit or visit our office in Borivali West, Mumbai."
      />
      <ContactSection
        form={
          <Suspense fallback={<EnquiryForm />}>
            <ContactForm />
          </Suspense>
        }
      />
    </>
  );
}
