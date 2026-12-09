"use client";

import { useEffect } from "react";
import { animate, createAnimatable, utils } from "animejs";

export default function HoverFX() {
  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const fine = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    if (reduce || !fine) return undefined;

    const cleanups = [];

    function on(el, type, handler) {
      el.addEventListener(type, handler);
      cleanups.push(() => el.removeEventListener(type, handler));
    }

    // Project cards: tilt toward pointer + spotlight + lift
    utils.$(".projectCard").forEach((card) => {
      const tilt = createAnimatable(card, {
        rotateX: { unit: "deg", duration: 400, ease: "out(3)" },
        rotateY: { unit: "deg", duration: 400, ease: "out(3)" },
        scale: { duration: 500, ease: "out(3)" }
      });

      on(card, "pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;

        tilt.rotateX(-py * 6);
        tilt.rotateY(px * 8);
        card.style.setProperty("--mx", `${(px + 0.5) * 100}%`);
        card.style.setProperty("--my", `${(py + 0.5) * 100}%`);
      });

      on(card, "pointerenter", () => tilt.scale(1.012));

      on(card, "pointerleave", () => {
        tilt.rotateX(0);
        tilt.rotateY(0);
        tilt.scale(1);
      });
    });

    // Magnetic buttons and primary project link
    utils
      .$(".primaryButton, .secondaryButton, .projectActions > a:first-child")
      .forEach((button) => {
        const magnet = createAnimatable(button, {
          x: { duration: 400, ease: "out(3)" },
          y: { duration: 400, ease: "out(3)" }
        });

        on(button, "pointermove", (event) => {
          const rect = button.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;

          magnet.x((event.clientX - cx) * 0.3);
          magnet.y((event.clientY - cy) * 0.3);
        });

        on(button, "pointerleave", () => {
          magnet.x(0);
          magnet.y(0);
        });
      });

    // Skill tiles: lift + staggered list reveal
    utils.$(".skillsGrid article").forEach((tile) => {
      const items = tile.querySelectorAll("li");

      on(tile, "pointerenter", () => {
        animate(tile, { translateY: -8, duration: 450, ease: "out(3)" });
        animate(items, {
          translateX: [8, 0],
          opacity: [0.55, 1],
          delay: (el, i) => i * 45,
          duration: 500,
          ease: "out(3)"
        });
      });

      on(tile, "pointerleave", () => {
        animate(tile, { translateY: 0, duration: 450, ease: "out(3)" });
      });
    });

    // Contact links: diagonal arrow slide
    utils.$(".contactLinks a").forEach((link) => {
      const arrow = link.querySelector("i");

      if (!arrow) return;

      on(link, "pointerenter", () =>
        animate(arrow, {
          translateX: 6,
          translateY: -6,
          duration: 400,
          ease: "out(3)"
        })
      );

      on(link, "pointerleave", () =>
        animate(arrow, {
          translateX: 0,
          translateY: 0,
          duration: 400,
          ease: "out(3)"
        })
      );
    });

    // Case-study panels: cursor-following glow
    utils.$(".caseGrid article").forEach((panel) => {
      on(panel, "pointermove", (event) => {
        const rect = panel.getBoundingClientRect();

        panel.style.setProperty(
          "--mx",
          `${((event.clientX - rect.left) / rect.width) * 100}%`
        );
        panel.style.setProperty(
          "--my",
          `${((event.clientY - rect.top) / rect.height) * 100}%`
        );
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
