import Link from "next/link";
import { MaskLines } from "./Motion";

/** Light page header for inner pages: eyebrow, two-tone title (last line accented) and lead copy. */
export function PageHeading({
  label,
  title,
  description,
  crumbs = [],
}: {
  label: string;
  title: string | string[];
  description?: string;
  crumbs?: { href: string; label: string }[];
}) {
  const lines = Array.isArray(title) ? title : [title];
  return (
    <header className="page-heading">
      <div className="wrap">
        {crumbs.length > 0 && (
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            {crumbs.map((c) => (
              <span key={c.href}>
                <i aria-hidden="true">/</i>
                <Link href={c.href}>{c.label}</Link>
              </span>
            ))}
          </nav>
        )}
        <div className="sec-head sec-head__split page-heading__head">
          <div>
            <p className="eyebrow" style={{ marginBottom: 22 }}>{label}</p>
            <h1 className="h-display">
              <MaskLines lines={lines} accent={lines.length > 1 ? lines.length - 1 : undefined} immediate />
            </h1>
          </div>
          {description && <p className="lead">{description}</p>}
        </div>
      </div>
    </header>
  );
}
