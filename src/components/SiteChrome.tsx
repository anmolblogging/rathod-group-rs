"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Mail, Phone, X } from "lucide-react";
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

/**
 * Header in the same style as the Rathore Group construction site: a contact strip and a
 * transparent bar over the hero, condensing into a solid navy band with a gold progress
 * hairline once scrolled. Inner pages (light headers) start as the solid band. Under 1000px
 * the links move into a full-screen menu behind a square gold-outlined button.
 */
export function Navbar() {
  const path = usePathname();
  const onHome = path === "/";
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [rule, setRule] = useState<{ left: number; width: number } | null>(null);
  const header = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeMenu = () => dialog.current?.close();
  useEffect(closeMenu, [path]);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(scrollY > 30);
      const max = document.documentElement.scrollHeight - innerHeight;
      header.current?.style.setProperty("--hdr-progress", String(max > 0 ? Math.min(scrollY / max, 1) : 0));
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
  // Sliding gold rule under the hovered link, falling back to the current page's link.
  const activeHref = navLinks.find((l) => isActive(path, l.href))?.href ?? null;
  const target = hovered ?? activeHref;
  const solid = scrolled || !onHome;
  useEffect(() => {
    const link = target ? navRef.current?.querySelector<HTMLElement>(`[data-href="${target}"]`) : null;
    setRule(link ? { left: link.offsetLeft, width: link.offsetWidth } : null);
  }, [target, solid]);
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header ref={header} className={`hdr${solid ? " is-scrolled" : ""}`}>
        <div className="hdr-strip">
          <span>Real Estate · Since {site.founded}</span>
          <span className="hdr-strip-contact">
            <a href={tel(site.phone)}><Phone size={12} aria-hidden="true" /> {site.phone}</a>
            <a href={`mailto:${site.email}`}><Mail size={12} aria-hidden="true" /> {site.email}</a>
          </span>
        </div>
        <div className="hdr-bar-wrap">
          <div className="hdr-bar">
            <Link className="hdr-brand" href="/" aria-label="Rathore Group Real Estate, home">
              <img src="/images/crest.webp" alt="" width="568" height="600" />
              <span>
                <strong>Rathore Group</strong>
                <small>Real Estate</small>
              </span>
            </Link>
            <nav ref={navRef} className="hdr-nav" aria-label="Main navigation" onMouseLeave={() => setHovered(null)}>
              <span
                className="hdr-rule"
                aria-hidden="true"
                style={rule ? { transform: `translateX(${rule.left}px)`, width: rule.width, opacity: 1 } : { opacity: 0 }}
              />
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  data-href={l.href}
                  className={target === l.href ? "is-lit" : undefined}
                  aria-current={isActive(path, l.href) ? "page" : undefined}
                  onMouseEnter={() => setHovered(l.href)}
                  onFocus={() => setHovered(l.href)}
                  onBlur={() => setHovered(null)}
                >
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="hdr-actions">
              <button className="hdr-burger" aria-label="Open navigation" onClick={() => dialog.current?.showModal()}>
                <span />
                <span />
              </button>
            </div>
          </div>
          <span className="hdr-progress" aria-hidden="true" />
        </div>
      </header>

      <dialog aria-label="Navigation" className="hdr-menu" ref={dialog}>
        <div className="hdr-menu-top">
          <Link className="hdr-brand" href="/" onClick={closeMenu}>
            <img src="/images/crest.webp" alt="" width="568" height="600" />
            <span>
              <strong>Rathore Group</strong>
            </span>
          </Link>
          <button className="hdr-menu-close" aria-label="Close navigation" onClick={closeMenu}>
            <X size={22} />
          </button>
        </div>
        <nav aria-label="Mobile navigation" className="hdr-menu-nav">
          {navLinks.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={closeMenu}
              style={{ animationDelay: `${0.08 + i * 0.05}s` }}
              aria-current={isActive(path, l.href) ? "page" : undefined}
            >
              <span>{String(i + 1).padStart(2, "0")}</span>
              {l.label}
              <ArrowUpRight size={22} aria-hidden="true" />
            </Link>
          ))}
        </nav>
        <div className="hdr-menu-foot">
          <a href={tel(site.phone)}><Phone size={14} aria-hidden="true" /> {site.phone}</a>
          <a href={`mailto:${site.email}`}><Mail size={14} aria-hidden="true" /> {site.email}</a>
          <p>Your address. Our legacy.</p>
        </div>
        <img className="hdr-menu-watermark" src="/images/crest.webp" alt="" aria-hidden="true" />
      </dialog>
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
