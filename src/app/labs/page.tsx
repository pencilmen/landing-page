import Link from "next/link";
import { LABS_EXPERIMENTS, SITE_META } from "@/data/portfolio";
import SpotlightHeader from "@/components/SpotlightHeader";
import QuoteMarqueeSection from "@/components/QuoteMarqueeSection";

export default function LabsPage() {
  return (
    <main className="labs-page">
      <header className="labs-topbar">
        <Link href="/">← Back to Home</Link>
        <div className="labs-topbar-links">
          <Link href="/">Home</Link>
          <Link href="/labs" style={{ color: "var(--accent)" }}>
            Labs
          </Link>
          <Link href="/archive">Archive</Link>
          <a href={`mailto:${SITE_META.email}`}>Contact</a>
        </div>
      </header>

      {/* Frame 14: Staggered Dark Masonry Grid Showcase (Hover caption only, no click modal) */}
      <section className="labs-grid-section" aria-label="Labs visual experiments grid">
        <div className="labs-intro-row">
          <h1 className="labs-heading">Labs // Experiments</h1>
          <p className="labs-subheading">
            Visual shaders, motion studies, and typographic explorations crafted between client sprints.
          </p>
        </div>

        <div className="labs-masonry">
          {LABS_EXPERIMENTS.map((item) => (
            <article
              key={item.id}
              className="labs-card"
              data-span={item.span}
              tabIndex={0}
              aria-label={`${item.title} — ${item.desc}`}
            >
              <div className="labs-card-media">
                <img src={item.image} alt={item.title} loading="lazy" />
              </div>
              <div className="labs-card-hover">
                <span className="labs-card-tag">
                  {item.tag} · {item.year}
                </span>
                <h2 className="labs-card-title">{item.title}</h2>
                <p className="labs-card-desc">{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Relocated Interactive Variable Font Header */}
      <SpotlightHeader />

      {/* Relocated 3-Paragraph Quotes + Velocity Marquee */}
      <QuoteMarqueeSection />
    </main>
  );
}
