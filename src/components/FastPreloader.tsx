"use client";

import { useEffect, useRef, useState } from "react";

interface FastPreloaderProps {
  onComplete: () => void;
}

export default function FastPreloader({ onComplete }: FastPreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    // Skip quickly if already seen in this browser session
    if (sessionStorage.getItem("neel-preloader-seen") === "1") {
      setDismissed(true);
      onCompleteRef.current();
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setProgress(100);
      setReady(true);
    }

    const stepTimers = [
      setTimeout(() => setProgress(38), 160),
      setTimeout(() => setProgress(76), 360),
      setTimeout(() => {
        setProgress(100);
        setReady(true);
      }, 620),
    ];

    // Auto-enter smoothly after 1.6s if user doesn't click sooner
    const autoDismiss = setTimeout(() => {
      sessionStorage.setItem("neel-preloader-seen", "1");
      setDismissed(true);
      onCompleteRef.current();
    }, 1600);

    return () => {
      stepTimers.forEach(clearTimeout);
      clearTimeout(autoDismiss);
    };
  }, []);

  const handleEnter = () => {
    sessionStorage.setItem("neel-preloader-seen", "1");
    setDismissed(true);
    onCompleteRef.current();
  };

  if (dismissed) return null;

  return (
    <div className="preloader-overlay" role="status" aria-label="Loading portfolio">
      <div className="preloader-row">
        <span>SYSTEM // INIT</span>
        <span>AHMEDABAD, IN</span>
      </div>

      <div className="preloader-center">
        <button
          type="button"
          className="preloader-ring-btn"
          onClick={handleEnter}
          aria-label={ready ? "Enter portfolio" : "Skip loader and enter portfolio"}
        >
          {ready ? "Enter" : `${progress}%`}
        </button>
        <div className="preloader-bar-track" aria-hidden="true">
          <div className="preloader-bar-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="preloader-row">
        <span>PHASE 01 — VISUAL ARCHITECTURE</span>
        <span>NEEL PORTFOLIO</span>
      </div>
    </div>
  );
}
