"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";

interface FastPreloaderProps {
  onComplete: () => void;
}

const SVG_CIRCUMFERENCE = 974;

export default function FastPreloader({ onComplete }: FastPreloaderProps) {
  const [ready, setReady] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [phaseLabel, setPhaseLabel] = useState<"idle" | "enter" | "granted">("idle");

  const rootRef = useRef<HTMLDivElement | null>(null);
  const preloaderRef = useRef<HTMLDivElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const revealerRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const trackCircleRef = useRef<SVGCircleElement | null>(null);
  const progressCircleRef = useRef<SVGCircleElement | null>(null);
  const logoRef = useRef<HTMLSpanElement | null>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    gsap.registerPlugin(CustomEase);
    CustomEase.create("hop", "0.9,0,0.1,1");
    CustomEase.create("glide", "0.8,0,0.2,1");

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      if (trackCircleRef.current) trackCircleRef.current.style.strokeDashoffset = "0";
      if (progressCircleRef.current) progressCircleRef.current.style.strokeDashoffset = "0";
      setPhaseLabel("enter");
      setReady(true);
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.15 });

      tl.to(".preloader .p-line-inner", {
        y: "0%",
        duration: 0.55,
        ease: "power3.out",
        stagger: 0.06,
      })
        .to(
          trackCircleRef.current,
          {
            strokeDashoffset: 0,
            duration: 1.1,
            ease: "hop",
          },
          "<"
        )
        .to(
          svgRef.current,
          {
            rotation: 270,
            duration: 1.1,
            ease: "hop",
          },
          "<"
        );

      const stops = [0.25, 0.52, 0.78, 1];
      stops.forEach((stop, i) => {
        tl.to(progressCircleRef.current, {
          strokeDashoffset: SVG_CIRCUMFERENCE - SVG_CIRCUMFERENCE * stop,
          duration: 0.34,
          ease: "glide",
          delay: i === 0 ? 0.08 : 0.1,
        });
      });

      tl.to(logoRef.current, { opacity: 0, duration: 0.25, ease: "power1.out" }, "-=0.1")
        .to(
          ".pre-loader-button-container",
          { scale: 0.9, duration: 0.7, ease: "hop" },
          "-=0.25"
        )
        .add(() => {
          setPhaseLabel("enter");
          setReady(true);
        }, "-=0.25");
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleEnter = () => {
    if (!ready) return;
    setReady(false);
    setPhaseLabel("granted");

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setDismissed(true);
      onCompleteRef.current();
      return;
    }

    const exitTl = gsap.timeline();
    exitTl
      .to(preloaderRef.current, {
        scale: 0.75,
        duration: 0.9,
        ease: "hop",
      })
      .to(
        [trackCircleRef.current, progressCircleRef.current],
        {
          strokeDashoffset: -SVG_CIRCUMFERENCE,
          duration: 1.05,
          ease: "hop",
        },
        "<"
      )
      .to(preloaderRef.current, {
        clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)",
        duration: 0.95,
        ease: "hop",
      })
      .to(
        revealerRef.current,
        {
          clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)",
          duration: 0.95,
          ease: "hop",
        },
        "-=0.85"
      )
      .add(() => {
        setDismissed(true);
        onCompleteRef.current();
      });
  };

  if (dismissed) return null;

  return (
    <div ref={rootRef} className="preloader-root" role="dialog" aria-modal="true" aria-label="System terminal preloader">
      {/* Background white SYSTEM grid revealed when black preloader scales down */}
      <div ref={backdropRef} className="preloader-backdrop" aria-hidden="true">
        <div className="pb-row">
          <div className="pb-col"><p>SYSTEM</p></div>
          <div className="pb-col"><p>SYSTEM</p></div>
          <div className="pb-col"><p>SYSTEM</p></div>
          <div className="pb-col"><p>SYSTEM</p></div>
          <div className="pb-col"><p>SYSTEM</p></div>
        </div>
        <div className="pb-row">
          <div className="pb-col"><p>SYSTEM</p></div>
          <div className="pb-col"><p>SYSTEM</p></div>
          <div className="pb-col"><p>SYSTEM</p></div>
          <div className="pb-col"><p>SYSTEM</p></div>
          <div className="pb-col"><p>SYSTEM</p></div>
        </div>
      </div>

      {/* Wipe revealer curtain */}
      <div ref={revealerRef} className="preloader-revealer" aria-hidden="true" />

      {/* Black terminal overlay */}
      <div ref={preloaderRef} className="preloader">
        <div className="p-row">
          <p className="p-line-mask"><span className="p-line-inner">LOADING</span></p>
        </div>

        <div className="p-row">
          <div className="p-col">
            <div className="p-sub-col">
              <p className="p-line-mask"><span className="p-line-inner">PHASE 1</span></p>
              <p className="p-line-mask"><span className="p-line-inner">SEQUENCING</span></p>
            </div>
            <div className="p-sub-col">
              <p className="p-line-mask"><span className="p-line-inner">PHASE 2</span></p>
              <p className="p-line-mask"><span className="p-line-inner">SEQUENCING</span></p>
            </div>
          </div>
          <div className="p-col">
            <p className="p-line-mask"><span className="p-line-inner">PHASE 3</span></p>
          </div>
        </div>

        <button
          type="button"
          className={`pre-loader-button-container${ready ? " is-ready" : ""}`}
          onClick={handleEnter}
          disabled={!ready && phaseLabel !== "granted"}
          aria-label={
            phaseLabel === "granted"
              ? "Access Granted"
              : ready
              ? "Enter portfolio"
              : "Loading system sequence"
          }
        >
          <div className="pbc-svg-strokes" aria-hidden="true">
            <svg ref={svgRef} viewBox="0 0 320 320" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle
                ref={trackCircleRef}
                className="stroke-track"
                cx="160"
                cy="160"
                r="155"
                stroke="#404040"
                strokeWidth="2"
                strokeDasharray={SVG_CIRCUMFERENCE}
                strokeDashoffset={SVG_CIRCUMFERENCE}
              />
              <circle
                ref={progressCircleRef}
                className="stroke-progress"
                cx="160"
                cy="160"
                r="155"
                stroke="#00F0FF"
                strokeWidth="2.5"
                strokeDasharray={SVG_CIRCUMFERENCE}
                strokeDashoffset={SVG_CIRCUMFERENCE}
              />
            </svg>
          </div>

          <span ref={logoRef} id="pbc-logo" aria-hidden="true">
            NEEL
          </span>

          <span className={`pbc-status-label${phaseLabel === "enter" ? " is-visible" : ""}`}>
            ENTER
          </span>
          <span className={`pbc-status-label${phaseLabel === "granted" ? " is-visible" : ""}`}>
            ACCESS GRANTED
          </span>
        </button>
      </div>
    </div>
  );
}
