"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import AmbientBackdrop from "@/components/AmbientBackdrop";
import FastPreloader from "@/components/FastPreloader";
import MenuCardSystem from "@/components/MenuCardSystem";
import ProjectHoldSlider from "@/components/ProjectHoldSlider";
import {
  HOME_PROJECTS,
  NOW_LISTENING_TRACKS,
  SITE_META,
  type NavOption,
} from "@/data/portfolio";

export default function HomePage() {
  const router = useRouter();
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [menuExpanded, setMenuExpanded] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [clockLabel, setClockLabel] = useState("--:--:-- IST");
  const [highlightedProjectIdx, setHighlightedProjectIdx] = useState(0);
  const [sliderOpen, setSliderOpen] = useState(false);
  const [holdProgress, setHoldProgress] = useState(0);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const holdRafRef = useRef<number>(0);
  const holdStartRef = useRef<number>(0);
  const holdActiveRef = useRef(false);
  const lockedByHoldRef = useRef(false);

  // Live Ahmedabad IST clock
  useEffect(() => {
    const updateClock = () => {
      const fmt = new Intl.DateTimeFormat("en-IN", {
        timeZone: SITE_META.timezone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });
      setClockLabel(`${fmt.format(new Date())} IST`);
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 2200);
  }, []);

  const handleNavAction = useCallback(
    (item: NavOption) => {
      if (item.id === "home") {
        setSliderOpen(false);
        setMenuExpanded(false);
      } else if (item.id === "work") {
        setMenuExpanded(false);
        setSliderOpen(true);
      } else if (item.id === "about") {
        setSliderOpen(false);
        setMenuExpanded(true);
      } else if (item.id === "contact") {
        navigator.clipboard?.writeText(SITE_META.email).catch(() => {});
        showToast(`Email copied: ${SITE_META.email}`);
        window.location.href = item.href;
      } else {
        router.push(item.href);
      }
    },
    [router, showToast]
  );

  // Hold-to-Reveal trigger (380ms hold opens /labs-style project slider; releasing closes if opened by hold)
  const startHold = () => {
    if (sliderOpen) {
      setSliderOpen(false);
      return;
    }
    holdActiveRef.current = true;
    lockedByHoldRef.current = false;
    holdStartRef.current = performance.now();

    const step = (now: number) => {
      if (!holdActiveRef.current) return;
      const elapsed = now - holdStartRef.current;
      const pct = Math.min(1, elapsed / 380);
      setHoldProgress(pct);
      if (pct >= 1) {
        lockedByHoldRef.current = true;
        setSliderOpen(true);
      } else {
        holdRafRef.current = requestAnimationFrame(step);
      }
    };
    holdRafRef.current = requestAnimationFrame(step);
  };

  const endHold = () => {
    if (!holdActiveRef.current) return;
    holdActiveRef.current = false;
    cancelAnimationFrame(holdRafRef.current);

    if (lockedByHoldRef.current) {
      // Releasing returns cleanly to Home screen per Figma hold spec
      setSliderOpen(false);
    }
    setHoldProgress(0);
  };

  const currentTrack = NOW_LISTENING_TRACKS[trackIndex];

  return (
    <main className="home-shell">
      <FastPreloader onComplete={() => setPreloaderDone(true)} />
      <AmbientBackdrop />

      {/* Frame 12 Top HUD */}
      <header className="hud-top">
        <MenuCardSystem
          activeRoute={menuExpanded ? "about" : sliderOpen ? "work" : "home"}
          isExpanded={menuExpanded}
          onToggleExpanded={setMenuExpanded}
          onNavAction={handleNavAction}
        />

        {/* Top-Center Music Widget backed by static JSON tracklist */}
        <div className="music-widget-wrap">
          <button
            type="button"
            className="music-widget"
            onClick={() =>
              setTrackIndex((i) => (i + 1) % NOW_LISTENING_TRACKS.length)
            }
            aria-label={`Now listening: ${currentTrack.title} by ${currentTrack.artist}. Click to cycle track.`}
            title="Click to cycle track"
          >
            <span className="music-eq" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="music-label">Listening</span>
            <span className="music-track">
              {currentTrack.title} — {currentTrack.artist}
            </span>
          </button>
        </div>

        <div className="hud-clock" aria-label="Local studio time">
          {SITE_META.location} · {clockLabel}
        </div>
      </header>

      {/* Frame 12 Center: Home Projects List */}
      <section id="work" className="home-projects-band" aria-label="Selected projects">
        <div className="projects-band-header">
          <span>Selected Work ({HOME_PROJECTS.length})</span>
          <span>Click any project or hold trigger below</span>
        </div>

        <div className="projects-table" role="list">
          {HOME_PROJECTS.map((proj, idx) => (
            <button
              key={proj.id}
              type="button"
              role="listitem"
              className={`project-row${highlightedProjectIdx === idx ? " is-highlighted" : ""}`}
              onMouseEnter={() => setHighlightedProjectIdx(idx)}
              onFocus={() => setHighlightedProjectIdx(idx)}
              onClick={() => {
                setHighlightedProjectIdx(idx);
                setSliderOpen(true);
              }}
            >
              <span className="project-row-idx">{proj.index}</span>
              <span className="project-row-title">{proj.title}</span>
              <span className="project-row-cat">{proj.category}</span>
              <span className="project-row-year">{proj.year}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Frame 12 Bottom Bar + Click-and-Hold /labs-style Slider Trigger */}
      <footer className="hud-bottom">
        <div className="hud-bottom-hint">
          {preloaderDone
            ? "HOLD TRIGGER FOR /LABS SLIDER · CLICK A PROJECT TO LOCK OPEN"
            : "INITIALIZING INTERFACE"}
        </div>

        <button
          type="button"
          className="hold-trigger-btn"
          onPointerDown={startHold}
          onPointerUp={endHold}
          onPointerLeave={endHold}
          onPointerCancel={endHold}
          onKeyDown={(e) => {
            if (e.key === " " || e.key === "Enter") {
              e.preventDefault();
              setSliderOpen((open) => !open);
            }
          }}
          aria-label="Click and hold to view Home projects slider"
        >
          <span
            className="hold-progress-fill"
            style={{ transform: `scaleX(${holdProgress})` }}
            aria-hidden="true"
          />
          <span>Click &amp; Hold</span>
          <span className="hold-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      </footer>

      {/* /labs-style 3D Tilted Slider for Home Projects */}
      <ProjectHoldSlider
        projects={HOME_PROJECTS}
        isOpen={sliderOpen}
        initialIndex={highlightedProjectIdx}
        onClose={() => setSliderOpen(false)}
      />

      {toastMsg && (
        <div className="hud-toast" role="status">
          {toastMsg}
        </div>
      )}
    </main>
  );
}
