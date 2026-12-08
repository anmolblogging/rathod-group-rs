import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactSection, EnquiryForm } from "@/components/Sections";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Enquire about a Rathore Group residential project, or visit our office in Borivali West, Mumbai.",
};
export default function Page() {
  return (
    <ContactSection
      form={
        <Suspense fallback={<EnquiryForm />}>
          <ContactForm />
        </Suspense>
      }
    />
  );
}
