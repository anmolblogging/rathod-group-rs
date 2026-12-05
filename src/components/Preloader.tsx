"use client";
import { useEffect, useState, type CSSProperties } from "react";
import { site } from "@/data/site";

const HOLD_MS = 2600; // time the mark stays on screen before exiting
const EXIT_MS = 900; // must match the .preloader exit transition

/**
 * Opening screen on the first page load: crest, years since 1994 in gold, and the tagline.
 * Same design as the Rathore Group construction site's preloader. It is part of the root
 * layout, so it does not replay when moving between pages inside the site.
 */
export default function Preloader() {
  const [phase, setPhase] = useState<"in" | "out" | "done">("in");
  const digits = String(new Date().getFullYear() - site.founded).split("");

  useEffect(() => {
    const hold = matchMedia("(prefers-reduced-motion: reduce)").matches ? 600 : HOLD_MS;
    document.documentElement.classList.add("is-preloading");
    const out = setTimeout(() => setPhase("out"), hold);
    const done = setTimeout(() => {
      setPhase("done");
      document.documentElement.classList.remove("is-preloading");
    }, hold + EXIT_MS);
    return () => {
      clearTimeout(out);
      clearTimeout(done);
      document.documentElement.classList.remove("is-preloading");
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div className={`preloader${phase === "out" ? " is-leaving" : ""}`} role="presentation" aria-hidden="true">
      <div className="preloader__mark">
        <span className="preloader__since">Since {site.founded}</span>
        <div className="preloader__figure">
          <img className="preloader__crest" src="/images/crest.webp" alt="" width="568" height="600" />
          <div className="preloader__digits">
            {digits.map((d, i) => (
              <span key={i} className={`preloader__digit d${i}`} style={{ "--d": `${0.45 + i * 0.18}s` } as CSSProperties}>
                {d}
              </span>
            ))}
          </div>
        </div>
        <p className="preloader__tagline">
          <span>Your address.</span>
          <span>Our legacy.</span>
        </p>
      </div>
      <span className="preloader__label">Rathore Group · Real Estate</span>
      <span className="preloader__progress" />
    </div>
  );
}
