"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Reveal } from "./Motion";
import { projectFacts, projectImages, statusLabel, statusText, type Project } from "@/data/site";

export function Gallery({ p, eager = false }: { p: Project; eager?: boolean }) {
  const images = projectImages(p);
  const [i, setI] = useState(0);
  const go = (d: number) => setI((n) => (n + d + images.length) % images.length);
  return (
    <>
      {images.map((src, n) => (
        <img
          key={src}
          src={src}
          alt={n === 0 ? p.name : `${p.name}, image ${n + 1}`}
          width="1100"
          height="550"
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          data-active={n === i}
        />
      ))}
      <span className="image-overlay-label">Artistic impression</span>
      {images.length > 1 && (
        <div className="pcard__nav">
          <button className="pcard__arrow" onClick={() => go(-1)} aria-label={`Previous image of ${p.name}`}>
            <ChevronLeft size={16} />
          </button>
          <span className="pcard__count">{i + 1} / {images.length}</span>
          <button className="pcard__arrow" onClick={() => go(1)} aria-label={`Next image of ${p.name}`}>
            <ChevronRight size={16} />
          </button>
        </div>
      )}
    </>
  );
}

export function StatusPill({ p }: { p: Project }) {
  return (
    <span className="pcard__status">
      <i className={`dot dot--${p.status}`} />
      {statusLabel[p.status]}
    </span>
  );
}

/** "feature": wide split card used on the homepage. "listing": stacked card used in grids. */
export function ProjectCard({ p, index = 0, variant = "listing" }: { p: Project; index?: number; variant?: "feature" | "listing" }) {
  const facts = projectFacts(p);
  return (
    <Reveal delay={Math.min(index, 3) * 0.06} distance={30}>
      <article className={`pcard pcard--${variant}`}>
        <div className="pcard__media">
          <Gallery p={p} />
          <StatusPill p={p} />
        </div>
        <div className="pcard__body">
          <h3 className="h-card pcard__title">{p.name}</h3>
          {p.location && variant === "listing" && <p className="pcard__loc">{p.location}</p>}
          <p className="pcard__desc">{p.summary ?? statusText[p.status]}</p>
          {variant === "feature" && p.amenities && p.amenities.length > 0 && (
            <div className="pcard__amen">
              <p className="pcard__amen-label">Key amenities</p>
              <p className="pcard__amen-text">
                {p.amenities.slice(0, 5).join(", ")}
                {p.amenities.length > 5 && <span className="pcard__amen-more">+ {p.amenities.length - 5} more</span>}
              </p>
            </div>
          )}
          <dl className="pcard__meta">
            {(variant === "feature" ? facts.slice(0, 4) : facts.slice(0, 2)).map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
          <div className="pcard__links">
            <Link className="link-arrow" href={`/projects/${p.slug}/`}>
              Explore details <ArrowRight size={15} aria-hidden="true" />
            </Link>
            {variant === "listing" && (
              <Link className="link-arrow" href={`/contact/?project=${encodeURIComponent(p.name)}`}>
                Enquire now <ArrowRight size={15} aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}
