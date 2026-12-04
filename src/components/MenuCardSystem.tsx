"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  ABOUT_ME,
  HOME_PROJECTS,
  LABS_EXPERIMENTS,
  MAIN_NAV,
  SITE_META,
  type NavOption,
} from "@/data/portfolio";

interface MenuCardSystemProps {
  activeRoute: "home" | "work" | "labs" | "about" | "contact";
  isExpanded: boolean;
  onToggleExpanded: (open: boolean) => void;
  onNavAction: (item: NavOption) => void;
}

export default function MenuCardSystem({
  activeRoute,
  isExpanded,
  onToggleExpanded,
  onNavAction,
}: MenuCardSystemProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isExpanded && !dialog.open) {
      dialog.showModal();
    } else if (!isExpanded && dialog.open) {
      dialog.close();
    }
  }, [isExpanded]);

  const handleDialogCancel = (e: React.SyntheticEvent<HTMLDialogElement>) => {
    e.preventDefault();
    onToggleExpanded(false);
    toggleBtnRef.current?.focus();
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onToggleExpanded(false);
      toggleBtnRef.current?.focus();
    }
  };

  const previewLabs = LABS_EXPERIMENTS.slice(0, 3);

  return (
    <>
      {/* Top-Left Menu Card matching Figma 116-623 proportions & 3-col hierarchy */}
      <aside className="menu-card" aria-label="Primary menu card">
        <div className="menu-card-head">
          <Link href="/" className="menu-card-brand">
            <strong>{SITE_META.brand}</strong>
            <span>{SITE_META.role}</span>
          </Link>

          <nav className="menu-card-nav" aria-label="Main navigation">
            {MAIN_NAV.map((item) => {
              const isExternal = item.href.startsWith("mailto:");
              const isActive = activeRoute === item.id;
              return isExternal || item.id === "work" || item.id === "about" || item.id === "contact" ? (
                <button
                  key={item.id}
                  type="button"
                  className={`menu-card-nav-link${isActive ? " is-active" : ""}`}
                  onClick={() => onNavAction(item)}
                >
                  {item.label}
                </button>
              ) : (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`menu-card-nav-link${isActive ? " is-active" : ""}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <button
            ref={toggleBtnRef}
            type="button"
            className="menu-card-toggle"
            aria-expanded={isExpanded}
            aria-controls="expanded-menu-dialog"
            onClick={() => onToggleExpanded(!isExpanded)}
          >
            {isExpanded ? "Close" : "Expand"}
          </button>
        </div>

        <div className="menu-card-foot">
          <div className="menu-card-availability">
            <span className="menu-count-badge" aria-hidden="true">
              {HOME_PROJECTS.length}
            </span>
            <span className="menu-foot-label">{SITE_META.status}</span>
          </div>

          <div className="menu-card-commissions">
            <span className="menu-foot-muted">Commissions</span>
            <a href={`mailto:${SITE_META.email}`} className="menu-foot-email">
              {SITE_META.email}
            </a>
          </div>
        </div>
      </aside>

      {/* Frame 13: Expanded 3-Column Menu Card Modal */}
      <dialog
        id="expanded-menu-dialog"
        ref={dialogRef}
        className="expanded-menu-dialog"
        aria-label="Expanded navigation and studio overview"
        onCancel={handleDialogCancel}
        onClick={handleBackdropClick}
      >
        <div className="expanded-menu-shell">
          <div className="expanded-top-bar">
            <div className="expanded-top-nav">
              <strong>{SITE_META.brand} — {SITE_META.role}</strong>
              {MAIN_NAV.map((item) => (
                <button
                  key={`exp-${item.id}`}
                  type="button"
                  onClick={() => {
                    onToggleExpanded(false);
                    onNavAction(item);
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="expanded-close-btn"
              onClick={() => onToggleExpanded(false)}
              autoFocus
            >
              Close [ESC]
            </button>
          </div>

          <div className="expanded-columns">
            {/* Left Column: Minimal placeholder slot for future content */}
            <section className="expanded-col" aria-label="Future content slot">
              <div className="expanded-col-label">01 // Curated Slot</div>
              <div className="placeholder-slot">
                <span>RESERVED SPACE</span>
                <p>Minimal placeholder slot for upcoming feature notes or spotlight media.</p>
              </div>
            </section>

            {/* Middle Column: About Me */}
            <section className="expanded-col" aria-label="About Me">
              <div className="expanded-col-label">02 // About Me</div>
              <h2 className="about-headline">{ABOUT_ME.headline}</h2>
              {ABOUT_ME.paragraphs.map((p, idx) => (
                <p key={idx} className="about-paragraph">
                  {p}
                </p>
              ))}
              <div className="about-tags">
                {ABOUT_ME.capabilities.map((cap) => (
                  <span key={cap} className="about-tag">
                    {cap}
                  </span>
                ))}
              </div>
            </section>

            {/* Right Column: Labs & Archive Links + Preview Cards */}
            <section className="expanded-col" aria-label="Labs and Archive">
              <div className="expanded-col-label">03 // Labs &amp; Archive</div>
              <div className="expanded-links-pair">
                <Link
                  href="/labs"
                  className="expanded-route-btn"
                  onClick={() => onToggleExpanded(false)}
                >
                  <span>Labs</span>
                  <span>→</span>
                </Link>
                <Link
                  href="/archive"
                  className="expanded-route-btn secondary"
                  onClick={() => onToggleExpanded(false)}
                >
                  <span>Archive</span>
                  <span>→</span>
                </Link>
              </div>

              <div className="expanded-lab-cards">
                {previewLabs.map((exp) => (
                  <Link
                    key={exp.id}
                    href="/labs"
                    className="expanded-lab-preview"
                    onClick={() => onToggleExpanded(false)}
                  >
                    <img src={exp.image} alt={exp.title} />
                    <div>
                      <span>{exp.tag}</span>
                      <h4>{exp.title}</h4>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </div>
      </dialog>
    </>
  );
}
