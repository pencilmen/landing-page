"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectHoldSliderProps {
  projects: ProjectItem[];
  isOpen: boolean;
  initialIndex: number;
  onClose: () => void;
}

const SLIDE_CONFIG = {
  visibleSlidesRight: 12,
  visibleSlidesLeft: 2,
  offsetStep: 12,
  rotationStep: -7,
  scaleStep: 0.05,
  brightnessStep: 0.1,
  minBrightness: 0.25,
  wheelSensitivity: 0.005,
  touchSensitivity: 0.0075,
  maxWheelDelta: 200,
  smoothing: 0.085,
  snapDelay: 250,
  swapThreshold: 0.5,
};

/**
 * Fullscreen 3D tilted image slider ported from /labs for Home projects.
 * Revealed when the user clicks & holds (or locks via tap/Work) on Frame 12.
 */
export default function ProjectHoldSlider({
  projects,
  isOpen,
  initialIndex,
  onClose,
}: ProjectHoldSliderProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeSlideIdx, setActiveSlideIdx] = useState(initialIndex);

  const slideCount = SLIDE_CONFIG.visibleSlidesLeft + SLIDE_CONFIG.visibleSlidesRight + 2;
  const wrapOffset = gsap.utils.wrap(
    -(SLIDE_CONFIG.visibleSlidesLeft + 1),
    slideCount - (SLIDE_CONFIG.visibleSlidesLeft + 1)
  );
  const wrapProjectIndex = gsap.utils.wrap(0, projects.length);

  const stateRef = useRef({
    currentPosition: initialIndex,
    targetPosition: initialIndex,
    scrollDirection: 1,
    isDragging: false,
    dragStartX: 0,
    dragStartY: 0,
    lastTouchX: 0,
    lastTouchY: 0,
    snapTimeout: null as ReturnType<typeof setTimeout> | null,
  });

  useEffect(() => {
    stateRef.current.currentPosition = initialIndex;
    stateRef.current.targetPosition = initialIndex;
    setActiveSlideIdx(initialIndex);
  }, [initialIndex, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const renderSlides = () => {
      const isMobile = window.innerWidth < 768;
      const st = stateRef.current;

      slideRefs.current.forEach((slideEl, index) => {
        if (!slideEl) return;
        const offset = wrapOffset(index - st.currentPosition);
        const distance = Math.abs(offset);
        const blur = Math.min(12, Math.pow(distance, 1.15) * 4.5);
        const brightness = Math.max(
          SLIDE_CONFIG.minBrightness,
          1 - distance * SLIDE_CONFIG.brightnessStep
        );

        const opacity =
          offset < 0
            ? SLIDE_CONFIG.visibleSlidesLeft + 1 + offset
            : SLIDE_CONFIG.visibleSlidesRight + 1 - offset;
        const clampedOpacity = gsap.utils.clamp(0, 1, opacity);

        const travelOffset = offset * st.scrollDirection;
        const zIndex =
          travelOffset >= 0
            ? Math.round(1000 - travelOffset * 10)
            : travelOffset > -SLIDE_CONFIG.swapThreshold
              ? 1001
              : Math.round(500 + travelOffset * 10);

        const projectIdx = wrapProjectIndex(Math.round(st.currentPosition + offset));
        const item = projects[projectIdx];
        if (item) {
          const imgEl = slideEl.querySelector("img");
          const tagEl = slideEl.querySelector(".slide-tag");
          const titleEl = slideEl.querySelector(".slide-title");
          const descEl = slideEl.querySelector(".slide-desc");
          if (imgEl && imgEl.getAttribute("src") !== item.image) {
            imgEl.setAttribute("src", item.image);
            imgEl.setAttribute("alt", item.title);
          }
          if (tagEl) tagEl.textContent = `${item.tag} · ${item.year}`;
          if (titleEl) titleEl.textContent = item.title;
          if (descEl) descEl.textContent = item.desc;
        }

        slideEl.classList.toggle("is-focused", distance < 0.45);

        if (isMobile) {
          const mobileScale = Math.max(0.78, 1.05 - distance * 0.12);
          gsap.set(slideEl, {
            xPercent: 0,
            yPercent: offset * 20,
            rotation: offset * -2,
            scale: mobileScale,
            filter: `blur(${blur}px) brightness(${brightness})`,
            opacity: clampedOpacity,
            zIndex,
          });
        } else {
          gsap.set(slideEl, {
            xPercent: offset * SLIDE_CONFIG.offsetStep,
            yPercent: 0,
            rotation: offset * SLIDE_CONFIG.rotationStep,
            scale: 1 - distance * SLIDE_CONFIG.scaleStep,
            filter: `blur(${blur}px) brightness(${brightness})`,
            opacity: clampedOpacity,
            zIndex,
          });
        }
      });

      const focused = wrapProjectIndex(Math.round(st.currentPosition));
      setActiveSlideIdx(focused);
    };

    const tick = () => {
      const st = stateRef.current;
      const diff = st.targetPosition - st.currentPosition;
      if (Math.abs(diff) > 0.001) {
        st.currentPosition += diff * SLIDE_CONFIG.smoothing;
        renderSlides();
      }
    };

    renderSlides();
    gsap.ticker.add(tick);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        stateRef.current.scrollDirection = 1;
        stateRef.current.targetPosition += 1;
      }
      if (e.key === "ArrowLeft") {
        stateRef.current.scrollDirection = -1;
        stateRef.current.targetPosition -= 1;
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", renderSlides);

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", renderSlides);
    };
  }, [isOpen, projects, onClose, wrapOffset, wrapProjectIndex]);

  const moveSlider = (amount: number) => {
    if (amount === 0) return;
    const st = stateRef.current;
    st.scrollDirection = Math.sign(amount);
    st.targetPosition += amount;

    if (st.snapTimeout) clearTimeout(st.snapTimeout);
    st.snapTimeout = setTimeout(() => {
      const outgoing =
        st.scrollDirection > 0
          ? Math.floor(st.targetPosition)
          : Math.ceil(st.targetPosition);
      const dist = Math.abs(st.targetPosition - outgoing);
      st.targetPosition =
        dist < SLIDE_CONFIG.swapThreshold
          ? outgoing
          : outgoing + st.scrollDirection;
    }, SLIDE_CONFIG.snapDelay);
  };

  return (
    <div
      className={`slider-overlay-root${isOpen ? " is-open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Home projects image slider"
    >
      <div className="slider-hud-bar">
        <span>
          PROJECT SLIDER // {projects[activeSlideIdx]?.index} — {projects[activeSlideIdx]?.title}
        </span>
        <button type="button" className="slider-close-pill" onClick={onClose}>
          Release / Close [ESC]
        </button>
      </div>

      <div
        ref={stageRef}
        className="slider-stage"
        onWheel={(e) => {
          const dominantDelta =
            Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
          const clamped = gsap.utils.clamp(
            -SLIDE_CONFIG.maxWheelDelta,
            SLIDE_CONFIG.maxWheelDelta,
            dominantDelta
          );
          moveSlider(clamped * SLIDE_CONFIG.wheelSensitivity);
        }}
        onPointerDown={(e) => {
          stateRef.current.isDragging = true;
          stateRef.current.lastTouchX = e.clientX;
          stateRef.current.lastTouchY = e.clientY;
        }}
        onPointerMove={(e) => {
          if (!stateRef.current.isDragging) return;
          const dx = e.clientX - stateRef.current.lastTouchX;
          const dy = e.clientY - stateRef.current.lastTouchY;
          stateRef.current.lastTouchX = e.clientX;
          stateRef.current.lastTouchY = e.clientY;
          const isMobile = window.innerWidth < 768;
          const primaryDelta = isMobile ? dy : dx;
          moveSlider(-primaryDelta * SLIDE_CONFIG.touchSensitivity);
        }}
        onPointerUp={() => {
          stateRef.current.isDragging = false;
        }}
      >
        <div className="slides-track">
          {Array.from({ length: slideCount }).map((_, i) => (
            <div
              key={i}
              ref={(el) => {
                slideRefs.current[i] = el;
              }}
              className="slide-item is-focused"
            >
              <div className="slide-card">
                <div className="slide-img">
                  <img src={projects[0].image} alt={projects[0].title} draggable={false} />
                </div>
                <div className="slide-caption">
                  <span className="slide-tag" />
                  <h3 className="slide-title" />
                  <p className="slide-desc" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
