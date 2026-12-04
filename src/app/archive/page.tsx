import Link from "next/link";
import { ARCHIVE_ITEMS, SITE_META } from "@/data/portfolio";

export default function ArchivePage() {
  return (
    <main className="labs-page">
      <header className="labs-topbar">
        <Link href="/">← Back to Home</Link>
        <div className="labs-topbar-links">
          <Link href="/">Home</Link>
          <Link href="/labs">Labs</Link>
          <Link href="/archive" style={{ color: "var(--accent)" }}>
            Archive
          </Link>
          <a href={`mailto:${SITE_META.email}`}>Contact</a>
        </div>
      </header>

      <section className="labs-grid-section" aria-label="Design Archive">
        <div className="labs-intro-row">
          <h1 className="labs-heading">Archive</h1>
          <p className="labs-subheading">
            Selected historical case files, systems, and prototypes from 2024–2026.
          </p>
        </div>

        <div className="projects-table" role="list">
          {ARCHIVE_ITEMS.map((entry, idx) => (
            <div
              key={entry.id}
              role="listitem"
              className={`project-row${idx === 0 ? " is-highlighted" : ""}`}
            >
              <span className="project-row-title">
                {entry.index} — {entry.title}
              </span>
              <span className="project-row-cat">{entry.type}</span>
              <span className="project-row-year">{entry.year}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
