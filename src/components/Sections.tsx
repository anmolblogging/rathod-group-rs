"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Award, Check, ChevronDown, ChevronLeft, ChevronRight, Eye, HeartHandshake, MapPin, Zap } from "lucide-react";
import IndiaMap, { type MapProject } from "./IndiaMap";
import { CountUp, MaskLines, Reveal } from "./Motion";
import { ProjectCard } from "./ProjectCard";
import {
  aboutPage,
  byStatus,
  chapters,
  home,
  leadership,
  projectCoords,
  projectImages,
  projects,
  site,
  statusLabel,
  statusText,
  statuses,
  type Project,
  type ProjectStatus,
} from "@/data/site";

const tel = (n: string) => `tel:${n.replace(/-/g, "")}`;
const pad = (n: number) => String(n).padStart(2, "0");
const Arrow = () => (
  <span className="btn__arrow"><ArrowRight size={16} aria-hidden="true" /></span>
);

/** Eyebrow + two-tone heading on the left, lead copy on the right. */
function SecHead({ eyebrow, title, children }: { eyebrow: string; title: string[]; children?: React.ReactNode }) {
  return (
    <div className="sec-head sec-head__split">
      <div>
        <Reveal><p className="eyebrow" style={{ marginBottom: 22 }}>{eyebrow}</p></Reveal>
        <h2 className="h-section"><MaskLines lines={title} accent={title.length - 1} /></h2>
      </div>
      {children && <Reveal delay={0.12}>{children}</Reveal>}
    </div>
  );
}

/* ---------------------------------------------------------------- Residential projects */

function Marquee({ items }: { items: string[] }) {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((k) => (
          <div className="marquee__item" key={k}>
            {items.map((s) => (
              <span key={s}>{s}<i /></span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function DevelopmentCard({ p, index, isLead = false }: { p: Project; index: number; isLead?: boolean }) {
  const images = projectImages(p);
  const [imgIdx, setImgIdx] = useState(0);
  const stepImg = (d: number) => setImgIdx((n) => (n + d + images.length) % images.length);
  const num = pad(index + 1);

  return (
    <Reveal delay={Math.min(index, 3) * 0.06} distance={24} className={isLead ? "dev-grid__lead" : undefined}>
      <article className={`dev-card${isLead ? " dev-card--lead" : ""}`}>
        <div className="dev-card__media">
          {images.map((src, n) => (
            <img
              key={src}
              src={src}
              alt={n === 0 ? p.name : `${p.name}, image ${n + 1}`}
              width="1100"
              height="680"
              loading={isLead && n === 0 ? "eager" : "lazy"}
              decoding="async"
              data-active={n === imgIdx}
            />
          ))}
          <div className="dev-card__scrim" aria-hidden="true" />
          <span className="dev-card__num" aria-hidden="true">{num}</span>
          <span className="pcard__status">
            <i className={`dot dot--${p.status}`} />
            {statusLabel[p.status]}
          </span>
          <span className="image-overlay-label">Artistic impression</span>
          {images.length > 1 && (
            <div className="pcard__nav">
              <button className="pcard__arrow" onClick={() => stepImg(-1)} aria-label={`Previous image of ${p.name}`}>
                <ChevronLeft size={16} />
              </button>
              <span className="pcard__count">{imgIdx + 1} / {images.length}</span>
              <button className="pcard__arrow" onClick={() => stepImg(1)} aria-label={`Next image of ${p.name}`}>
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
        <div className="dev-card__body">
          <div className="dev-card__top">
            <span className="dev-card__index">Development {num}</span>
            <span className="dev-card__cat">{p.location ?? p.city ?? "Residential"}</span>
          </div>
          <h3 className="h-card dev-card__title">{p.name}</h3>
          <p className="dev-card__desc">{p.summary ?? statusText[p.status]}</p>
          <dl className="dev-card__specs">
            <div>
              <dt>Status</dt>
              <dd>{p.status}</dd>
            </div>
            <div>
              <dt>Category</dt>
              <dd>Residential</dd>
            </div>
            <div>
              <dt>Developer</dt>
              <dd>{site.name}</dd>
            </div>
          </dl>
          <div className="dev-card__actions">
            <Link className="link-arrow" href={`/projects/${p.slug}/`}>
              Explore details <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link className="dev-card__enquire" href={`/contact/?project=${encodeURIComponent(p.name)}`}>
              Enquire
            </Link>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

/** Homepage "Our developments": asymmetric architectural showcase of featured projects. */
export function ResidentialProjects() {
  const c = home.projects;
  const list = c.featured.map((slug) => projects.find((p) => p.slug === slug)).filter((p): p is Project => p !== undefined);
  const [lead, ...rest] = list;
  const cols = rest.length === 1 ? 1 : rest.length === 2 ? 2 : 3;

  return (
    <section className="section" id="projects">
      <div className="wrap">
        <SecHead eyebrow={c.eyebrow} title={c.title}>
          <p className="lead">{c.body}</p>
        </SecHead>

        <div className="dev-grid" data-cols={cols}>
          {lead && <DevelopmentCard p={lead} index={0} isLead />}
          {rest.map((p, i) => (
            <DevelopmentCard key={p.slug} p={p} index={i + 1} />
          ))}
        </div>

        <Reveal className="projects__more">
          <Link className="btn btn--ghost" href="/projects/">View All {projects.length} Projects <Arrow /></Link>
        </Reveal>
      </div>
      <div className="projects__marquee">
        <Marquee items={projects.map((p) => p.name)} />
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Story timeline */

function Timeline() {
  const [idx, setIdx] = useState(0);
  const [img, setImg] = useState(0);
  const [dir, setDir] = useState(1);
  const ch = chapters[idx];
  const go = (n: number) => {
    setDir(n > idx ? 1 : -1);
    setIdx(n);
    setImg(0);
  };
  const step = (d: number) => setImg((n) => (n + d + ch.images.length) % ch.images.length);
  return (
    <div className="tl">
      <div className="tl__head">
        <p className="tl__index"><b>{pad(idx + 1)}</b> / {pad(chapters.length)}</p>
        <div className="tl__eras" role="tablist" aria-label="Chapters">
          {chapters.map((c, n) => (
            <button key={c.era} className="tl__era" role="tab" aria-selected={n === idx} data-active={n === idx} onClick={() => go(n)}>
              {c.era}
            </button>
          ))}
        </div>
      </div>
      <div className="tl__panel">
        <div className="tl__media">
          {ch.images.length > 0 ? (
            <>
              <img key={ch.images[img]} className="tl__img" src={ch.images[img]} alt={ch.title} width="1100" height="550" loading="lazy" decoding="async" />
              <span className="tl__artistic-note">{ch.note ?? "Artistic impression"}</span>
              {ch.images.length > 1 && (
                <div className="pcard__nav">
                  <button className="pcard__arrow" onClick={() => step(-1)} aria-label="Previous image"><ChevronLeft size={16} /></button>
                  <span className="pcard__count">{img + 1} / {ch.images.length}</span>
                  <button className="pcard__arrow" onClick={() => step(1)} aria-label="Next image"><ChevronRight size={16} /></button>
                </div>
              )}
            </>
          ) : (
            <div className="tl__plate" key={ch.era} aria-hidden="true">
              <img src="/images/crest.webp" alt="" width="568" height="600" />
              <span>{ch.era}</span>
            </div>
          )}
        </div>
        <div>
          <div className="tl__copy" key={ch.era} style={{ "--dir": dir } as React.CSSProperties} aria-live="polite">
            <p className="tl__kicker">{ch.kicker}</p>
            <p className="tl__year">{ch.era}</p>
            <h3 className="tl__title">{ch.title}</h3>
            {ch.body.map((b) => (
              <p className="tl__body" key={b.slice(0, 30)}>{b}</p>
            ))}
          </div>
          <div className="tl__ctrls">
            <button className="circ" onClick={() => go(idx - 1)} disabled={idx === 0} aria-label="Previous chapter"><ChevronLeft size={18} /></button>
            <button className="circ" onClick={() => go(idx + 1)} disabled={idx === chapters.length - 1} aria-label="Next chapter"><ChevronRight size={18} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Homepage "About Rathore Group": architectural editorial spread with core values, foundation & mission/vision. */
export function Story() {
  const s = home.story;
  const values = aboutPage.values.items;
  const foundation = chapters[0];
  const pillars = [aboutPage.mission, aboutPage.vision];

  return (
    <section className="section section--alt" id="about">
      <div className="wrap">
        <div className="about-intro">
          <div className="about-intro__left">
            <Reveal><p className="eyebrow" style={{ marginBottom: 22 }}>{s.eyebrow}</p></Reveal>
            <h2 className="h-section"><MaskLines lines={s.title} accent={s.title.length - 1} /></h2>
            <Reveal delay={0.1}>
              <blockquote className="about-motto">
                <p>“Embracing the Brilliance &amp; delivering the Change”</p>
                <footer>Est. {site.founded} · Mumbai</footer>
              </blockquote>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="about-intro__right">
            <div className="about__lead">
              {s.paras.map((p) => <p key={p.slice(0, 30)}>{p}</p>)}
            </div>
            <div className="about-intro__actions">
              <Link className="btn btn--ghost" href="/about/">
                Our Story &amp; Leadership <Arrow />
              </Link>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.08}>
          <div className="about-values" aria-label="Core values">
            {values.map((name, i) => {
              const Icon = valueIcons[i] ?? Award;
              return (
                <div className="about-val" key={name}>
                  <div className="about-val__top">
                    <span className="about-val__num">{pad(i + 1)}</span>
                    <span className="about-val__icon"><Icon size={18} strokeWidth={1.6} aria-hidden="true" /></span>
                  </div>
                  <h3 className="about-val__name">{name}</h3>
                </div>
              );
            })}
          </div>
        </Reveal>

        <div className="about-chapters">
          <Reveal distance={24} className="about-foundation-wrap">
            <article className="about-foundation">
              <img
                src={foundation.images[0]}
                alt={foundation.title}
                width="900"
                height="1000"
                loading="lazy"
                decoding="async"
              />
              <div className="about-foundation__scrim" aria-hidden="true" />
              <span className="image-overlay-label">{foundation.note ?? "Illustrative image"}</span>
              <div className="about-foundation__body">
                <span className="about-foundation__kicker">{foundation.era} · {foundation.kicker}</span>
                <h3 className="about-foundation__title">{foundation.title}</h3>
                <p className="about-foundation__text">{foundation.body[0]}</p>
              </div>
            </article>
          </Reveal>

          <div className="about-statements">
            {pillars.map((item, i) => (
              <Reveal key={item.label} delay={i * 0.08} distance={20}>
                <article className="about-statement">
                  <span className="about-statement__label">{item.label}</span>
                  <h3 className="about-statement__title">{item.title}</h3>
                  <p className="about-statement__body">{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Portfolio map */

/** "Our portfolio": sticky project list (by status, with each location) beside a map of India. */
export function Portfolio() {
  const c = home.portfolio;
  const [open, setOpen] = useState<ProjectStatus | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const mapProjects = useMemo<MapProject[]>(
    () =>
      projects.flatMap((p) => {
        const coords = projectCoords(p);
        return coords ? [{ slug: p.slug, name: p.name, status: p.status, place: p.location ?? p.city ?? "", coords }] : [];
      }),
    [],
  );
  return (
    <section className="section" id="portfolio">
      <div className="wrap">
        <SecHead eyebrow={c.eyebrow} title={c.title}>
          <p className="lead">{c.body}</p>
        </SecHead>
        <div className="fp__grid">
          <Reveal className="fp__side">
            <h3 className="fp__caption">{c.caption[0]}<br /><span>{c.caption[1]}</span></h3>
            <div className="clusters">
              {statuses.map((s) => {
                const list = byStatus(s);
                const isOpen = open === s;
                return (
                  <div className="cluster" data-open={isOpen} key={s}>
                    <button className="cluster__btn" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : s)}>
                      <span className="cluster__name"><i className={`dot dot--${s}`} />{s}</span>
                      <span className="cluster__right">
                        <span className="cluster__count">({list.length} {list.length === 1 ? "Project" : "Projects"})</span>
                        <span className="cluster__chev"><ChevronDown size={14} /></span>
                      </span>
                    </button>
                    <div className="cluster__panel" data-open={isOpen}>
                      <div>
                        <ul className="cluster__list">
                          {list.map((p) => (
                            <li key={p.slug} onMouseEnter={() => setHover(p.slug)} onMouseLeave={() => setHover(null)}>
                              <i className={`dot dot--${p.status}`} />
                              <Link href={`/projects/${p.slug}/`} onFocus={() => setHover(p.slug)} onBlur={() => setHover(null)}>{p.name}</Link>
                              <span className="cluster__status">
                                {(p.location ?? p.city) ? <><MapPin size={12} aria-hidden="true" /> {p.location ?? p.city}</> : statusLabel[p.status]}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="fp__note">
              <i className="dot dot--Office" /> Head office: Prem Nagar, Borivali West, Mumbai.{" "}
              <a href={site.mapUrl} target="_blank" rel="noopener noreferrer">Directions</a>
            </p>
          </Reveal>
          <Reveal delay={0.1} distance={30}>
            <IndiaMap office={{ coords: site.officeCoords, label: "Mumbai · Head office" }} projects={mapProjects} focus={open} hover={hover} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- About page */

/** Mission and vision, side by side in one bordered panel (sits under the About page heading). */
export function MissionVision() {
  return (
    <section className="section section--alt mv-wrap">
      <div className="wrap">
        <Reveal distance={30}>
          <div className="mv">
            {[aboutPage.mission, aboutPage.vision].map((m) => (
              <div className="mv__col" key={m.label}>
                <p className="mv__label">{m.label}</p>
                <h2 className="mv__title">{m.title}</h2>
                <p className="mv__body">{m.body}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const valueIcons = [Award, Eye, Zap, HeartHandshake];

export function Values() {
  const v = aboutPage.values;
  return (
    <section className="section section--dark">
      <div className="wrap">
        <SecHead eyebrow={v.eyebrow} title={v.title}>
          <p className="lead">{v.body}</p>
        </SecHead>
        <div className="values">
          {v.items.map((name, i) => {
            const Icon = valueIcons[i];
            return (
              <Reveal key={name} delay={i * 0.08} className="value">
                <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
                <p className="value__kicker">Core value {pad(i + 1)}</p>
                <h3 className="value__title">{name}</h3>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function AboutStory() {
  const s = aboutPage.story;
  return (
    <section className="section section--alt">
      <div className="wrap">
        <div className="sec-head">
          <Reveal><p className="eyebrow">{s.eyebrow}</p></Reveal>
          <h2 className="h-section"><MaskLines lines={s.title} accent={1} /></h2>
        </div>
        <div className="story-cols">
          {s.columns.map((c, i) => (
            <Reveal key={c.lead} delay={i * 0.08}>
              <p className="story-cols__lead">{c.lead}</p>
              <p className="story-cols__body">{c.body}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="story-tag">
          <p className="story-tag__line">{s.tagline}</p>
          <p className="story-tag__sub">{s.sub}</p>
        </Reveal>
      </div>
    </section>
  );
}

/** About page milestones: the same chapter timeline as the homepage, with its own heading. */
export function Milestones() {
  const m = aboutPage.milestones;
  return (
    <section className="section">
      <div className="wrap">
        <div className="sec-head">
          <Reveal><p className="eyebrow">{m.eyebrow}</p></Reveal>
          <h2 className="h-section"><MaskLines lines={m.title} accent={1} /></h2>
        </div>
        <Reveal distance={30}><Timeline /></Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Contact */

export function ContactDetails() {
  const rows = [
    { label: "Office", lines: [site.address], href: site.mapUrl },
    { label: "Phone", links: [site.phone, site.phoneAlt].map((n) => ({ label: n, href: tel(n) })) },
    { label: "E-mail", links: [{ label: site.email, href: `mailto:${site.email}` }] },
    { label: "Hours", lines: [site.hours] },
  ];
  return (
    <div className="details">
      {rows.map((r) => (
        <div className="detail" key={r.label}>
          <div className="detail__label">{r.label}</div>
          <div className="detail__value">
            {r.links
              ? r.links.map((l) => <div key={l.href}><a href={l.href}>{l.label}</a></div>)
              : r.lines!.map((l) => <div key={l}>{l}</div>)}
            {r.href && (
              <a className="detail__map" href={r.href} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Enquiry form. The site is static (no server), so it opens the visitor's email app with the details filled in. */
export function EnquiryForm({ initialProject = "" }: { initialProject?: string }) {
  const f = home.contact.form;
  const [sent, setSent] = useState(false);
  if (sent)
    return (
      <div className="form__done" role="status">
        <div className="form__done__mark"><Check size={24} /></div>
        <h3 className="form__title">Your email app should now be open</h3>
        <p className="form__sub" style={{ marginBottom: 0 }}>
          Send the prepared email to reach us. If nothing opened, write to <a href={`mailto:${site.email}`}>{site.email}</a> or
          call <a href={tel(site.phone)}>{site.phone}</a>.
        </p>
        <button className="btn btn--ghost" onClick={() => setSent(false)}>Back to the form</button>
      </div>
    );
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const d = new FormData(e.currentTarget);
        const v = (k: string) => String(d.get(k) || "").trim();
        const body = [
          `Name: ${v("name")}`,
          `Mobile: ${v("mobile")}`,
          `Email: ${v("email")}`,
          `Project: ${v("project") || "Not sure yet"}`,
          `Looking for: ${v("intent")}`,
          "",
          v("message"),
        ].join("\n");
        const subject = v("project") ? `Enquiry: ${v("project")}` : "Real estate enquiry";
        location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setSent(true);
      }}
    >
      <h3 className="form__title">{f.title}</h3>
      <p className="form__sub">{f.body}</p>
      <div className="field">
        <label htmlFor="name">Full name</label>
        <input id="name" name="name" required autoComplete="name" placeholder="Your name" />
      </div>
      <div className="field field--row">
        <div>
          <label htmlFor="mobile">Mobile number</label>
          <input id="mobile" name="mobile" type="tel" required autoComplete="tel" placeholder="+91" pattern="[0-9+\s\-]{7,}" />
        </div>
        <div>
          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" />
        </div>
      </div>
      <div className="field field--row">
        <div>
          <label htmlFor="project">Project</label>
          <select id="project" name="project" defaultValue={initialProject}>
            <option value="">Not sure yet</option>
            {projects.map((p) => (
              <option key={p.slug} value={p.name}>{p.name} ({p.status})</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="intent">I’m interested in</label>
          <select id="intent" name="intent" defaultValue={f.intents[0]}>
            {f.intents.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" placeholder="Tell us what you’re looking for…" />
      </div>
      <label className="consent">
        <input type="checkbox" name="consent" required />
        <span>{f.consent}</span>
      </label>
      <button className="btn btn--solid form__submit" type="submit">{f.submit} <Arrow /></button>
    </form>
  );
}

export function ContactSection({ form }: { form?: React.ReactNode }) {
  const c = home.contact;
  return (
    <section className="section" id="contact">
      <div className="wrap">
        <div className="contact__grid">
          <div>
            <Reveal><p className="eyebrow" style={{ marginBottom: 24 }}>{c.eyebrow}</p></Reveal>
            <h2 className="contact__title"><MaskLines lines={[`${c.title[0]} ${c.title[1]}`]} /></h2>
            <Reveal delay={0.1}>
              <p className="contact__sub">{c.sub}</p>
              <p className="lead">{c.body}</p>
            </Reveal>
            <Reveal delay={0.16}><ContactDetails /></Reveal>
          </div>
          <Reveal delay={0.14} distance={30}>
            <div className="form">{form ?? <EnquiryForm />}</div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Closing band */

export function CtaBand({ title = home.cta.title, eyebrow = home.cta.eyebrow }: { title?: string[]; eyebrow?: string }) {
  return (
    <section className="section section--tight section--dark cta">
      <div className="wrap">
        <Reveal><p className="eyebrow" style={{ justifyContent: "center" }}>{eyebrow}</p></Reveal>
        <h2 className="cta__title"><MaskLines lines={title} accent={1} /></h2>
        <Reveal delay={0.2}>
          <Link className="btn btn--onDark" href="/contact/">{home.cta.action} <Arrow /></Link>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Inner pages */

/** Projects page: status summary tiles, filter pills and a grid of cards. */
export function ProjectsIndex() {
  const [filter, setFilter] = useState<ProjectStatus | "All">("All");
  const activeStatuses = statuses.filter((s) => byStatus(s).length > 0);
  const groups = (filter === "All" ? activeStatuses : [filter]).map((s) => ({ s, list: byStatus(s) })).filter((g) => g.list.length);
  return (
    <>
      <section className="section section--alt page-top">
        <div className="wrap">
          <div className="fp__stats" style={{ gridTemplateColumns: `repeat(${activeStatuses.length}, 1fr)` }}>
            {activeStatuses.map((s) => (
              <button key={s} className="fp__stat" data-active={filter === s} onClick={() => setFilter(filter === s ? "All" : s)}>
                <span className="stats__value"><CountUp value={byStatus(s).length} duration={1} /></span>
                <span className="fp__stat-name"><i className={`dot dot--${s}`} />{s}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="filters" role="group" aria-label="Filter projects">
            {(["All", ...activeStatuses] as const).map((s) => (
              <button key={s} className="filter" aria-pressed={filter === s} onClick={() => setFilter(s)}>
                {s} <span>({s === "All" ? projects.length : byStatus(s).length})</span>
              </button>
            ))}
          </div>
          {groups.map((g) => (
            <div key={g.s} className="projects__group">
              <p className="eyebrow projects__caption">{g.s} projects</p>
              <div className="projects__list projects__list--grid">
                {g.list.map((p, i) => (
                  <ProjectCard key={p.slug} p={p} index={i} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

/** Leadership hierarchy: Founder/Chairman featured large on top, Directors in a compact 2-column row below. */
export function Leadership() {
  return (
    <section className="section" id="leadership">
      <div className="wrap">
        <div className="leaders-head">
          <Reveal><p className="eyebrow" style={{ justifyContent: "center", marginBottom: 18 }}>Our leadership</p></Reveal>
          <h2 className="h-section"><MaskLines lines={["The people", "behind Rathore Group."]} accent={1} /></h2>
        </div>
        <div className="leaders">
          {leadership[0] && (
            <Reveal delay={0} distance={30} className="leaders__lead">
              <article className="leader leader--lead">
                <div className="leader__media">
                  <img src={leadership[0].photo} alt={leadership[0].name} width="667" height="1000" loading="lazy" decoding="async" />
                  <span className="leader__no">01 · Founder</span>
                </div>
                <div className="leader__body">
                  <p className="leader__role">{leadership[0].role}</p>
                  <h3 className="leader__name">{leadership[0].name}</h3>
                  <p className="leader__note">{leadership[0].note}</p>
                </div>
              </article>
            </Reveal>
          )}
          <div className="leaders__row">
            {leadership.slice(1).map((l, i) => (
              <Reveal key={l.name} delay={(i + 1) * 0.08} distance={30}>
                <article className="leader">
                  <div className="leader__media">
                    <img src={l.photo} alt={l.name} width="667" height="1000" loading="lazy" decoding="async" />
                    <span className="leader__no">{pad(i + 2)}</span>
                  </div>
                  <div className="leader__body">
                    <p className="leader__role">{l.role}</p>
                    <h3 className="leader__name">{l.name}</h3>
                    <p className="leader__note">{l.note}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
