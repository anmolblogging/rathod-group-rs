import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PageHeading } from "@/components/PageHeading";
import { CtaBand } from "@/components/Sections";
import { Gallery, ProjectCard, StatusPill } from "@/components/ProjectCard";
import { projectFacts, projects, statusText } from "@/data/site";

const find = async (params: Promise<{ slug: string }>) => {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug);
};

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = await find(params);
  return p ? { title: p.name, description: `${p.name}: ${p.status.toLowerCase()} residential project by Rathore Group.` } : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = await find(params);
  if (!p) notFound();
  const others = projects
    .filter((o) => o.slug !== p.slug)
    .sort((a, b) => Number(b.status === p.status) - Number(a.status === p.status))
    .slice(0, 2);
  return (
    <>
      <PageHeading label={`${p.status} project`} title={p.name} description={p.summary ?? statusText[p.status]} crumbs={[{ href: "/projects/", label: "Projects" }]} />
      <section className="section section--alt page-top">
        <div className="wrap project-detail">
          <figure className="pcard__media project-hero">
            <Gallery p={p} eager />
            <StatusPill p={p} />
          </figure>
          <aside className="project-facts">
            <dl className="facts">
              {projectFacts(p).map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
            {p.amenities && p.amenities.length > 0 && (
              <div>
                <p className="pcard__amen-label">Key amenities</p>
                <ul className="pcard__chips">
                  {p.amenities.map((a) => <li className="chip" key={a}>{a}</li>)}
                </ul>
              </div>
            )}
            <Link className="btn btn--solid form__submit" href={`/contact/?project=${encodeURIComponent(p.name)}`}>
              Enquire about {p.name} <span className="btn__arrow"><ArrowRight size={16} aria-hidden="true" /></span>
            </Link>
            <Link className="link-arrow" href="/projects/">
              <ArrowLeft size={15} aria-hidden="true" /> All projects
            </Link>
          </aside>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <p className="eyebrow projects__caption">More projects</p>
          <div className="projects__list projects__list--grid">
            {others.map((o, i) => (
              <ProjectCard key={o.slug} p={o} index={i} />
            ))}
          </div>
        </div>
      </section>
      <CtaBand title={[`Interested in`, `${p.name}?`, "Let’s talk."]} eyebrow="Enquire now" />
    </>
  );
}
