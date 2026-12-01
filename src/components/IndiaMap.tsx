"use client";
import Link from "next/link";
import geo from "@/data/india-states.json";
import type { ProjectStatus } from "@/data/site";

/**
 * India outline (2011 census state boundaries, Mercator-projected into a 600 × 652 viewBox).
 * `project` converts latitude/longitude into that viewBox. It is fitted to the dataset's own
 * reference points (Mumbai and Daman) and lands within a few px of Delhi and Kanyakumari.
 */
const [, , W, H] = geo.viewBox.split(" ").map(Number);
const SCALE = 20.07; // px per degree of longitude
const mercY = (lat: number) => (Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * 180) / Math.PI;
const REF = { lon: 72.8777, lat: 19.076, x: 101.2, y: 419 };
export const project = ([lat, lon]: [number, number]): [number, number] => [
  REF.x + SCALE * (lon - REF.lon),
  REF.y - SCALE * (mercY(lat) - mercY(REF.lat)),
];

export type MapProject = { slug: string; name: string; status: ProjectStatus; place: string; coords: [number, number] };
type Group = { key: string; xy: [number, number]; items: MapProject[] };

/** Projects closer than this (in map px) share one pin, e.g. several in the same city. */
const MERGE = 9;
function group(items: MapProject[]): Group[] {
  const groups: Group[] = [];
  for (const p of items) {
    const xy = project(p.coords);
    const g = groups.find((g) => Math.hypot(g.xy[0] - xy[0], g.xy[1] - xy[1]) < MERGE);
    if (g) g.items.push(p);
    else groups.push({ key: p.slug, xy, items: [p] });
  }
  return groups;
}

/** Gentle arc from the head office, bowing away from the west coast. */
function arc(from: [number, number], [x, y]: [number, number]) {
  const [hx, hy] = from;
  const dx = x - hx;
  const dy = y - hy;
  const len = Math.hypot(dx, dy) || 1;
  const bow = Math.min(60, len * 0.28);
  return `M${hx} ${hy} Q${((hx + x) / 2 + (dy / len) * bow).toFixed(1)} ${((hy + y) / 2 - (dx / len) * bow).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
}
const pct = ([x, y]: [number, number]) => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` });

export default function IndiaMap({
  office,
  projects,
  focus,
  hover,
}: {
  office: { coords: [number, number]; label: string };
  projects: MapProject[];
  /** Status picked in the list: other pins dim. */
  focus: ProjectStatus | null;
  /** Project hovered in the list: its pin is raised. */
  hover: string | null;
}) {
  const hq = project(office.coords);
  const groups = group(projects);
  const dimmed = (g: Group) => focus !== null && !g.items.some((p) => p.status === focus);
  const raised = (g: Group) => hover !== null && g.items.some((p) => p.slug === hover);
  return (
    <div className="imap">
      <div className="imap__frame">
      <svg viewBox={geo.viewBox} className="imap__svg" role="img" aria-label="Map of India showing Rathore Group’s head office and residential projects">
        <defs>
          <filter id="imap-lift" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#020812" floodOpacity=".6" />
          </filter>
        </defs>
        <path className="imap__land" d={geo.outline} filter="url(#imap-lift)" />
        <g className="imap__states">
          {geo.states.map((s) => (
            <path key={s.name} d={s.d}>
              <title>{s.name}</title>
            </path>
          ))}
        </g>
        <path className="imap__coast" d={geo.outline} />
        <g className="imap__routes" aria-hidden="true">
          {groups.map((g) =>
            Math.hypot(g.xy[0] - hq[0], g.xy[1] - hq[1]) < MERGE ? null : (
              <path key={g.key} d={arc(hq, g.xy)} pathLength={1} data-dim={dimmed(g)} data-on={raised(g)} />
            ),
          )}
        </g>
        <g className="imap__hq" transform={`translate(${hq[0]} ${hq[1]})`} aria-hidden="true">
          <circle r="14" className="imap__pulse" />
          <rect x="-5" y="-5" width="10" height="10" transform="rotate(45)" />
        </g>
      </svg>
      <span className="imap__hq-label" style={pct(hq)}>{office.label}</span>
      {groups.map((g) => (
        <div
          key={g.key}
          className={`imap__pin imap__pin--${g.items[0].status}`}
          style={pct(g.xy)}
          data-dim={dimmed(g)}
          data-on={raised(g)}
        >
          <button type="button" aria-label={`${g.items.map((p) => p.name).join(", ")}, ${g.items[0].place}`}>
            <span className="imap__dot" />
            {g.items.length > 1 && <span className="imap__count">{g.items.length}</span>}
          </button>
          <div className="imap__tip" role="tooltip">
            <strong>{g.items[0].place}</strong>
            {g.items.map((p) => (
              <Link key={p.slug} href={`/projects/${p.slug}/`}>
                <i className={`dot dot--${p.status}`} />
                {p.name}
              </Link>
            ))}
          </div>
        </div>
      ))}
      </div>
    </div>
  );
}
