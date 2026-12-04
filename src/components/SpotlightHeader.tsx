"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

/**
 * Relocated Interactive Variable-Font Spotlight Header ("Make Your Mark Don't Bother").
 * Uses Big Shoulder Display variable font weight interpolation (100 <-> 900) driven by
 * cursor proximity with zero forced reflow or text-shadow rasterization lag.
 */
export default function SpotlightHeader() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const spotlight = sectionRef.current;
    const title = titleRef.current;
    if (!spotlight || !title) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let splitTitle: SplitText | null = null;
    let rafActive = false;
    let cleanupListeners: (() => void) | null = null;

    const init = () => {
      if (!spotlight || !title) return;

      const CONFIG = {
        proximityRadius: 300,
        smoothing: 0.12,
      };

      const rootStyles = getComputedStyle(document.documentElement);
      const getFontWeight = (name: string) =>
        parseFloat(rootStyles.getPropertyValue(`--font-weight-${name}`)) ||
        (name === "thin" ? 100 : name === "medium" ? 500 : 900);

      const WEIGHT_THIN = getFontWeight("thin");
      const WEIGHT_BLACK = getFontWeight("black");
      const WEIGHT_MIDPOINT = (WEIGHT_THIN + WEIGHT_BLACK) / 2;

      splitTitle = SplitText.create(title, {
        type: "lines, words, chars",
        linesClass: "spotlight-line",
        charsClass: "char",
      });

      title.classList.add("is-split");

      const characters = splitTitle.chars.map((element) => {
        const weightName =
          (element.closest("[data-weight]") as HTMLElement | null)?.dataset
            .weight ?? "black";
        const baseWeight = getFontWeight(weightName);

        return {
          element: element as HTMLElement,
          baseWeight,
          hoverWeight: baseWeight > WEIGHT_MIDPOINT ? WEIGHT_THIN : WEIGHT_BLACK,
          currentWeight: baseWeight,
          targetWeight: baseWeight,
          renderWeight: baseWeight,
          isGlowing: false,
          shouldGlow: false,
          centerX: 0,
          centerY: 0,
        };
      });

      let needsAnimation = false;

      const cacheCharacterCenters = () => {
        for (let i = 0; i < characters.length; i++) {
          const character = characters[i];
          const rect = character.element.getBoundingClientRect();
          character.centerX = rect.left + rect.width / 2 + window.scrollX;
          character.centerY = rect.top + rect.height / 2 + window.scrollY;
        }
      };

      const handlePointerMove = (event: PointerEvent) => {
        if (prefersReducedMotion) return;
        const pageX = event.clientX + window.scrollX;
        const pageY = event.clientY + window.scrollY;
        const radiusSq = CONFIG.proximityRadius * CONFIG.proximityRadius;

        for (let i = 0; i < characters.length; i++) {
          const character = characters[i];
          const dx = pageX - character.centerX;
          const dy = pageY - character.centerY;
          const distSq = dx * dx + dy * dy;

          if (distSq >= radiusSq) {
            character.targetWeight = character.baseWeight;
            character.shouldGlow = false;
          } else {
            const proximity = 1 - Math.sqrt(distSq) / CONFIG.proximityRadius;
            character.targetWeight = Math.round(
              character.baseWeight +
                (character.hoverWeight - character.baseWeight) * proximity
            );
            character.shouldGlow = proximity > 0.15;
          }
        }
        needsAnimation = true;
      };

      const resetFontWeights = () => {
        for (let i = 0; i < characters.length; i++) {
          characters[i].targetWeight = characters[i].baseWeight;
          characters[i].shouldGlow = false;
        }
        needsAnimation = true;
      };

      const animateFontWeights = () => {
        if (!needsAnimation) return;
        const delta = gsap.ticker.deltaRatio();
        const smoothingFactor = 1 - Math.pow(1 - CONFIG.smoothing, delta);
        let anyPending = false;

        for (let i = 0; i < characters.length; i++) {
          const character = characters[i];
          const diff = character.targetWeight - character.currentWeight;

          if (Math.abs(diff) >= 0.5) {
            anyPending = true;
            character.currentWeight += diff * smoothingFactor;
            const rounded = Math.round(character.currentWeight);
            if (rounded !== character.renderWeight) {
              character.renderWeight = rounded;
              character.element.style.fontWeight = String(rounded);
            }
          } else if (character.currentWeight !== character.targetWeight) {
            character.currentWeight = character.targetWeight;
            if (character.renderWeight !== character.targetWeight) {
              character.renderWeight = character.targetWeight;
              character.element.style.fontWeight = String(character.targetWeight);
            }
          }

          if (character.shouldGlow !== character.isGlowing) {
            character.isGlowing = character.shouldGlow;
            character.element.classList.toggle("char-glow", character.isGlowing);
          }
        }

        needsAnimation = anyPending;
      };

      cacheCharacterCenters();
      gsap.ticker.add(animateFontWeights);
      rafActive = true;

      spotlight.addEventListener("pointermove", handlePointerMove, {
        passive: true,
      });
      spotlight.addEventListener("pointerleave", resetFontWeights);
      window.addEventListener("resize", cacheCharacterCenters);

      cleanupListeners = () => {
        if (rafActive) gsap.ticker.remove(animateFontWeights);
        spotlight.removeEventListener("pointermove", handlePointerMove);
        spotlight.removeEventListener("pointerleave", resetFontWeights);
        window.removeEventListener("resize", cacheCharacterCenters);
      };
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(init);
    } else {
      init();
    }

    return () => {
      cleanupListeners?.();
      splitTitle?.revert();
      title?.classList.remove("is-split");
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="labs-spotlight-section"
      aria-label="Interactive typographic statement"
    >
      <h2 ref={titleRef} className="spotlight-title">
        Make Your Mark{" "}
        <span data-weight="medium">Don&apos;t</span>{" "}
        <span data-weight="thin">Bother</span>
      </h2>
    </section>
  );
}
