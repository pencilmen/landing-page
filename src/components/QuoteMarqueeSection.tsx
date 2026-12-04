"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Lenis from "lenis";
import { LABS_EXPERIMENTS, RELOCATED_QUOTES } from "@/data/portfolio";

/**
 * Relocated 3-Paragraph Quote Statement & Continuous Velocity-Reactive Image Marquee.
 * Now lives inside the /labs section per the updated portfolio architecture.
 */
export default function QuoteMarqueeSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const trackEl = trackRef.current;
    if (!trackEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const lenis = new Lenis();
    let targetVelocity = 0;
    let smoothVelocity = 0;
    let marqueeX = 0;

    lenis.on("scroll", (e: { velocity: number }) => {
      targetVelocity = Math.abs(e.velocity) * 0.02;
    });

    let cachedHalfWidth = trackEl.scrollWidth / 2;
    const onResize = () => {
      if (trackEl) cachedHalfWidth = trackEl.scrollWidth / 2;
    };
    window.addEventListener("resize", onResize);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
      if (prefersReducedMotion || cachedHalfWidth <= 0) return;

      smoothVelocity += (targetVelocity - smoothVelocity) * 0.5;
      const speed = 0.45 + smoothVelocity * 9;
      marqueeX -= speed;

      if (marqueeX <= -cachedHalfWidth) {
        marqueeX = 0;
      }

      gsap.set(trackEl, { x: marqueeX });
      targetVelocity *= 0.9;
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("resize", onResize);
      lenis.destroy();
    };
  }, []);

  const marqueeItems = [...LABS_EXPERIMENTS, ...LABS_EXPERIMENTS];

  return (
    <section
      className="labs-quotes-sticky"
      style={{ height: "auto", paddingBlock: "4rem" }}
      aria-label="Design philosophy and showcase marquee"
    >
      <div className="quotes-grid">
        {RELOCATED_QUOTES.map((quote, idx) => (
          <div key={idx} className="quote-card">
            <p>{quote}</p>
          </div>
        ))}
      </div>

      <div className="marquee-band" aria-hidden="true">
        <div ref={trackRef} className="marquee-track">
          {marqueeItems.map((item, idx) => (
            <div key={`${item.id}-${idx}`} className="marquee-item">
              <img src={item.image} alt="" draggable={false} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
