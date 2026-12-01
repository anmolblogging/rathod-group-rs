"use client";
import { useSearchParams } from "next/navigation";
import { EnquiryForm } from "@/components/Sections";

/** Pre-selects the project when the visitor arrives from a project page (?project=Name). */
export default function ContactForm() {
  const project = useSearchParams().get("project") || "";
  return <EnquiryForm key={project} initialProject={project} />;
}
