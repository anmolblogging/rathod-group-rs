"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { projects, statusLabel, statusText, type Project } from "@/data/site";

type SlideItem = {
  project: Project;
  image: string;
  tagline: string;
};

const SLIDE_CONFIG: { slug: string; image: string; tagline: string }[] = [
  {
    slug: "21-square",
    image: "/images/spotlight/21-square-enhanced.jpg",
    tagline: "Contemporary high-rise living, rising now.",
  },
  {
    slug: "21-jewel",
    image: "/images/projects/21-jewel.webp",
    tagline: "Crafted boutique residences for the next chapter.",
  },
  {
    slug: "rita-palace",
    image: "/images/spotlight/rita-palace-enhanced.jpg",
    tagline: "Timeless architectural presence, arriving soon.",
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function PropertySpotlight() {
  const [active, setActive] = useState(0);
  const touchX = useRef<number | null>(null);

  const slides: SlideItem[] = SLIDE_CONFIG.flatMap((cfg) => {
    const project = projects.find((p) => p.slug === cfg.slug);
    return project ? [{ project, image: cfg.image, tagline: cfg.tagline }] : [];
  });

  if (slides.length === 0) return null;

  const prev = () => setActive((n) => (n - 1 + slides.length) % slides.length);
  const next = () => setActive((n) => (n + 1) % slides.length);

  return (
    <section
      className="spotlight"
      id="spotlight"
      aria-label="Signature properties showcase"
      onTouchStart={(e) => {
        touchX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = (e.changedTouches[0]?.clientX ?? touchX.current) - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 40) {
          if (dx < 0) next();
          else prev();
        }
      }}
    >
      <div className="spotlight__viewport">
        <div
          className="spotlight__track"
          style={{ transform: `translate3d(-${active * 100}%, 0, 0)` }}
        >
          {slides.map(({ project, image, tagline }, i) => (
            <article
              key={project.slug}
              className="spotlight__slide"
              data-active={active === i}
            >
              <div className="spotlight__media">
                <img
                  src={image}
                  alt={`${project.name} — ${statusLabel[project.status]}`}
                  width="1920"
                  height="1080"
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                />
                <span className="image-overlay-label spotlight__label">Artistic impression</span>
              </div>

              <div className="wrap spotlight__content">
                <div className="spotlight__card">
                  <div className="spotlight__meta-row">
                    <span className="pcard__status spotlight__status">
                      <i className={`dot dot--${project.status}`} />
                      {statusLabel[project.status]}
                    </span>
                    <span className="spotlight__index">
                      {pad(i + 1)} / {pad(slides.length)}
                    </span>
                  </div>

                  <p className="spotlight__tagline">{tagline}</p>
                  <h2 className="h-display spotlight__title">{project.name}</h2>
                  <p className="spotlight__desc">{project.summary ?? statusText[project.status]}</p>

                  <div className="spotlight__actions">
                    <Link className="btn btn--onDark" href={`/projects/${project.slug}/`}>
                      Explore {project.name}
                      <span className="btn__arrow"><ArrowRight size={16} aria-hidden="true" /></span>
                    </Link>
                    <Link
                      className="btn btn--ghostDark"
                      href={`/contact/?project=${encodeURIComponent(project.name)}`}
                    >
                      Enquire now
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="spotlight__bottom">
        <div className="wrap spotlight__bottom-inner">
          <span className="spotlight__hint">{pad(active + 1)} of {pad(slides.length)}</span>
          <div className="spotlight__progress" aria-hidden="true">
            <span style={{ width: `${((active + 1) / slides.length) * 100}%` }} />
          </div>
          <div className="spotlight__arrows">
            <button
              type="button"
              className="circ circ--dark"
              onClick={prev}
              aria-label="Previous property"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="circ circ--dark"
              onClick={next}
              aria-label="Next property"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
