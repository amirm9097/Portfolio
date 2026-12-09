"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE_SELECTOR = [
  "a",
  "button",
  "input",
  "textarea",
  "select",
  '[role="button"]',
  ".projectCard",
  ".skillsGrid article",
  ".directionList article",
  ".contactLinks a",
  ".storyCanvas"
].join(",");

function getPointerState(target) {
  const interactive = target?.closest?.(INTERACTIVE_SELECTOR);

  if (!interactive) return "default";

  if (interactive.matches("input, textarea, select")) {
    return "text";
  }

  if (interactive.classList.contains("storyCanvas")) {
    return "f5";
  }

  if (interactive.classList.contains("projectCard")) {
    return "project";
  }

  return "interactive";
}

export default function CustomPointer() {
  const layerRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) {
      return undefined;
    }

    const layer = layerRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;

    if (!layer || !dot || !ring) {
      return undefined;
    }

    document.body.classList.add("customPointerEnabled");

    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight / 2;
    let ringX = pointerX;
    let ringY = pointerY;
    let animationFrame = 0;

    function handlePointerMove(event) {
      pointerX = event.clientX;
      pointerY = event.clientY;

      dot.style.transform = [
        `translate3d(${pointerX}px, ${pointerY}px, 0)`,
        "translate(-50%, -50%)"
      ].join(" ");

      layer.dataset.state = getPointerState(event.target);
      layer.classList.add("isVisible");
    }

    function handlePointerDown() {
      layer.classList.add("isPressed");
    }

    function handlePointerUp() {
      layer.classList.remove("isPressed");
    }

    function handleEnter() {
      layer.classList.add("isVisible");
    }

    function handleLeave() {
      layer.classList.remove("isVisible");
    }

    function animateRing() {
      ringX += (pointerX - ringX) * 0.18;
      ringY += (pointerY - ringY) * 0.18;

      ring.style.transform = [
        `translate3d(${ringX}px, ${ringY}px, 0)`,
        "translate(-50%, -50%)"
      ].join(" ");

      animationFrame = requestAnimationFrame(animateRing);
    }

    animationFrame = requestAnimationFrame(animateRing);

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true
    });
    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointerup", handlePointerUp);
    document.addEventListener("mouseenter", handleEnter);
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      cancelAnimationFrame(animationFrame);

      document.body.classList.remove("customPointerEnabled");

      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("mouseenter", handleEnter);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <div
      ref={layerRef}
      className="customPointer"
      data-state="default"
      aria-hidden="true"
    >
      <span ref={ringRef} className="customPointerRing" />
      <span ref={dotRef} className="customPointerDot" />
    </div>
  );
}
