"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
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
    image: "/images/spotlight/21-square.jpg",
    tagline: "Contemporary high-rise living, rising now.",
  },
  {
    slug: "21-jewel",
    image: "/images/spotlight/21-jewel.jpg",
    tagline: "Crafted boutique residences for the next chapter.",
  },
  {
    slug: "rita-palace",
    image: "/images/spotlight/rita-palace.jpg",
    tagline: "Timeless architectural presence, arriving soon.",
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function PropertySpotlight() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  const slides: SlideItem[] = SLIDE_CONFIG.flatMap((cfg) => {
    const project = projects.find((p) => p.slug === cfg.slug);
    return project ? [{ project, image: cfg.image, tagline: cfg.tagline }] : [];
  });

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || slides.length === 0) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(section.offsetHeight - window.innerHeight, 1);
      const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
      const idx = Math.min(slides.length - 1, Math.floor(progress * slides.length));
      setActive((prev) => (prev === idx ? prev : idx));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [slides.length]);

  const scrollToSlide = (index: number) => {
    const section = sectionRef.current;
    if (!section || slides.length <= 1) return;
    const clamped = Math.max(0, Math.min(slides.length - 1, index));
    const top = section.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(section.offsetHeight - window.innerHeight, 0);
    const zoneCenter = (clamped + 0.5) / slides.length;
    const dest = clamped === 0 ? top : clamped === slides.length - 1 ? top + scrollable : top + zoneCenter * scrollable;
    window.scrollTo({ top: dest, behavior: "smooth" });
  };

  if (slides.length === 0) return null;

  return (
    <section
      className="spotlight"
      ref={sectionRef}
      id="spotlight"
      aria-label="Signature properties showcase"
    >
      <div className="spotlight__sticky">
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
            <span className="spotlight__hint">Scroll to swipe · {pad(active + 1)} of {pad(slides.length)}</span>
            <div className="spotlight__progress" aria-hidden="true">
              <span style={{ width: `${((active + 1) / slides.length) * 100}%` }} />
            </div>
            <div className="spotlight__arrows">
              <button
                className="circ circ--dark"
                onClick={() => scrollToSlide(active - 1)}
                disabled={active === 0}
                aria-label="Previous property"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                className="circ circ--dark"
                onClick={() => scrollToSlide(active + 1)}
                disabled={active === slides.length - 1}
                aria-label="Next property"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
