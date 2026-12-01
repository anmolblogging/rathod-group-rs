"use client";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/** Fires once when the element scrolls into view. */
export function useInView<T extends Element>(margin = "-80px") {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: `0px 0px ${margin} 0px` },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seen, margin]);
  return { ref, seen };
}

/** Fades and lifts its children in when scrolled into view. */
export function Reveal({
  children,
  delay = 0,
  distance = 20,
  className,
  style,
}: {
  children: ReactNode;
  delay?: number;
  distance?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const { ref, seen } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={["reveal", seen && "is-in", className].filter(Boolean).join(" ")}
      style={{ ...style, "--d": `${delay}s`, "--y": `${distance}px` } as CSSProperties}
    >
      {children}
    </div>
  );
}

/** Heading lines that slide up from behind a mask, one after another. `accent` colours one line. */
export function MaskLines({ lines, accent, delay = 0, immediate = false }: { lines: string[]; accent?: number; delay?: number; immediate?: boolean }) {
  const { ref, seen } = useInView<HTMLSpanElement>("-60px");
  return (
    <span ref={ref} className={`mask-lines${seen || immediate ? " is-in" : ""}`}>
      {lines.map((line, i) => (
        <span className="mask-line" key={line + i}>
          <span className={i === accent ? "accent-line" : undefined} style={{ "--d": `${delay + i * 0.085}s` } as CSSProperties}>
            {line}
          </span>
        </span>
      ))}
    </span>
  );
}

/** Counts up from zero with an ease-out curve once visible. */
export function CountUp({ value, duration = 1.6 }: { value: number; duration?: number }) {
  const { ref, seen } = useInView<HTMLSpanElement>("-60px");
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setN(value);
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min((t - t0) / (duration * 1000), 1);
      setN(Math.round(value * (p === 1 ? 1 : 1 - Math.pow(2, -10 * p))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, value, duration]);
  return <span ref={ref}>{n.toLocaleString("en-IN")}</span>;
}

/** Moves an element against the scroll by up to `strength` px while its section is on screen. */
export function useParallax<T extends HTMLElement, M extends HTMLElement>(strength = 56) {
  const section = useRef<T>(null);
  const media = useRef<M>(null);
  useEffect(() => {
    const el = section.current;
    const target = media.current;
    if (!el || !target || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = innerHeight;
      if (r.bottom < 0 || r.top > vh) return;
      const p = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2);
      target.style.transform = `translate3d(0, ${(p * strength).toFixed(1)}px, 0)`;
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", on);
      removeEventListener("resize", on);
    };
  }, [strength]);
  return { section, media };
}
