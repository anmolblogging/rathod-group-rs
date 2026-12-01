"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { projects, site } from "@/data/site";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/projects/", label: "Projects" },
  { href: "/about/", label: "About Us" },
  { href: "/about/#leadership", label: "Leadership" },
  { href: "/contact/", label: "Contact" },
];
const isActive = (path: string, href: string) =>
  href === "/" ? path === "/" : !href.includes("#") && path.startsWith(href);
const tel = (n: string) => `tel:${n.replace(/-/g, "")}`;

export function Logo() {
  return (
    <span className="logo-lockup">
      <img src="/images/crest.webp" alt="" width="568" height="600" />
      <span>
        <strong>RATHORE GROUP</strong>
        <small>REAL ESTATE</small>
      </span>
    </span>
  );
}

export function Navbar() {
  const path = usePathname();
  const onHome = path === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(scrollY > 24);
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`;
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
  }, [path]);
  const stuck = scrolled || !onHome || open;
  return (
    <>
      <div className="progress" ref={bar} aria-hidden="true" />
      <header className={`nav${stuck ? " nav--stuck" : ""}`}>
        <div className="wrap">
          <div className="nav__inner">
            <Link href="/" className="logo" aria-label="Rathore Group Real Estate, home">
              <Logo />
            </Link>
            <nav aria-label="Primary">
              <ul className="nav__links">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      className={`nav__link${isActive(path, l.href) ? " nav__link--active" : ""}`}
                      href={l.href}
                      aria-current={isActive(path, l.href) ? "page" : undefined}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <button
              className="nav__burger"
              data-open={open}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              <i />
              <i />
            </button>
          </div>
          <div className="nav__mobile" id="mobile-menu" data-open={open} hidden={!open}>
            <ul>
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <div className="footer__brand">
            <Link href="/" className="logo" aria-label="Rathore Group Real Estate, home">
              <Logo />
            </Link>
            <p className="footer__blurb">{site.blurb}</p>
          </div>
          <div>
            <p className="footer__h">Navigate</p>
            <ul className="footer__list">
              {navLinks.map((l) => (
                <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="footer__h">Projects</p>
            <ul className="footer__list">
              {projects
                .filter((p) => p.status !== "Completed")
                .map((p) => (
                  <li key={p.slug}><Link href={`/projects/${p.slug}/`}>{p.name}</Link></li>
                ))}
              <li><Link href="/projects/">All Projects</Link></li>
            </ul>
          </div>
          <div>
            <p className="footer__h">Get in Touch</p>
            <ul className="footer__list">
              <li><a href={tel(site.phone)}>{site.phone}</a></li>
              <li><a href={tel(site.phoneAlt)}>{site.phoneAlt}</a></li>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><span>{site.address}</span></li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Rathore Group. All rights reserved.</span>
          <span>Homepage construction footage is illustrative and does not show a specific project.</span>
        </div>
      </div>
    </footer>
  );
}
