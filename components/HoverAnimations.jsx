"use client";

import { useEffect } from "react";
import {
  animate,
  createAnimatable,
  createScope,
  stagger
} from "animejs";

function getPoint(event, element) {
  const rect = element.getBoundingClientRect();

  return {
    x: (event.clientX - rect.left) / rect.width,
    y: (event.clientY - rect.top) / rect.height
  };
}

function addListener(element, type, handler, cleanups) {
  element.addEventListener(type, handler);
  cleanups.push(() => element.removeEventListener(type, handler));
}

export default function HoverAnimations() {
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const isTouch = window.matchMedia("(pointer: coarse)").matches;

    if (reduceMotion || isTouch) {
      return undefined;
    }

    const scope = createScope({ root: document.body }).add(() => {
      const cleanups = [];

      // Project cards: magnetic lift + pointer spotlight + image depth.
      document.querySelectorAll(".projectCard").forEach((card) => {
        const image = card.querySelector(".projectImage");
        const title = card.querySelector(".projectContent h3");
        const tags = card.querySelectorAll(".projectContent li");
        const action = card.querySelector(".projectActions a:first-child");

        const cardMotion = createAnimatable(card, {
          x: { duration: 420, ease: "out(3)" },
          y: { duration: 420, ease: "out(3)" },
          rotateX: { duration: 420, ease: "out(3)" },
          rotateY: { duration: 420, ease: "out(3)" },
          scale: { duration: 420, ease: "out(3)" }
        });

        const imageMotion = image
          ? createAnimatable(image, {
              scale: { duration: 520, ease: "out(4)" },
              rotateZ: { duration: 520, ease: "out(4)" },
              y: { duration: 520, ease: "out(4)" }
            })
          : null;

        function enter() {
          card.classList.add("isHovering");

          cardMotion.scale(1.012);
          imageMotion?.scale(1.035);
          imageMotion?.y(-6);

          if (title) {
            animate(title, {
              color: "#64b5ff",
              duration: 260,
              ease: "out(3)"
            });
          }

          if (action) {
            animate(action, {
              x: [0, 4, 0],
              duration: 420,
              ease: "out(4)"
            });
          }

          if (tags.length) {
            animate(tags, {
              y: [8, 0],
              opacity: [0.62, 1],
              delay: stagger(22),
              duration: 360,
              ease: "out(3)"
            });
          }
        }

        function move(event) {
          const point = getPoint(event, card);
          const x = point.x - 0.5;
          const y = point.y - 0.5;

          card.style.setProperty("--spot-x", `${point.x * 100}%`);
          card.style.setProperty("--spot-y", `${point.y * 100}%`);

          cardMotion.x(x * 12);
          cardMotion.y(-8 + y * 7);
          cardMotion.rotateY(x * 4.5);
          cardMotion.rotateX(y * -3.5);

          imageMotion?.rotateZ(x * 0.8);
        }

        function leave() {
          card.classList.remove("isHovering");

          cardMotion.x(0);
          cardMotion.y(0);
          cardMotion.rotateX(0);
          cardMotion.rotateY(0);
          cardMotion.scale(1);

          imageMotion?.scale(1);
          imageMotion?.rotateZ(0);
          imageMotion?.y(0);

          if (title) {
            animate(title, {
              color: "var(--ink)",
              duration: 360,
              ease: "out(3)"
            });
          }
        }

        addListener(card, "pointerenter", enter, cleanups);
        addListener(card, "pointermove", move, cleanups);
        addListener(card, "pointerleave", leave, cleanups);
      });

      // Skill cards: subtle lift + staggered skill reveal.
      document.querySelectorAll(".skillsGrid article").forEach((card) => {
        const items = card.querySelectorAll("li");
        const number = card.querySelector("span");

        function enter() {
          card.classList.add("isSkillHovering");

          animate(card, {
            y: -10,
            scale: 1.018,
            duration: 320,
            ease: "out(3)"
          });

          if (number) {
            animate(number, {
              scale: [1, 1.2, 1],
              color: "#30d158",
              duration: 420,
              ease: "out(4)"
            });
          }

          if (items.length) {
            animate(items, {
              x: [8, 0],
              opacity: [0.55, 1],
              delay: stagger(25),
              duration: 320,
              ease: "out(3)"
            });
          }
        }

        function leave() {
          card.classList.remove("isSkillHovering");

          animate(card, {
            y: 0,
            scale: 1,
            duration: 420,
            ease: "out(3)"
          });
        }

        addListener(card, "pointerenter", enter, cleanups);
        addListener(card, "pointerleave", leave, cleanups);
      });

      // Direction rows: active blue line + number pulse.
      document.querySelectorAll(".directionList article").forEach((row) => {
        const number = row.querySelector("span");
        const heading = row.querySelector("h3");

        function enter() {
          row.classList.add("isDirectionHovering");

          if (number) {
            animate(number, {
              scale: [1, 1.22, 1],
              color: "#30d158",
              duration: 420,
              ease: "out(4)"
            });
          }

          if (heading) {
            animate(heading, {
              x: document.documentElement.dir === "rtl" ? -8 : 8,
              color: "#64b5ff",
              duration: 280,
              ease: "out(3)"
            });
          }
        }

        function leave() {
          row.classList.remove("isDirectionHovering");

          if (heading) {
            animate(heading, {
              x: 0,
              color: "var(--ink)",
              duration: 360,
              ease: "out(3)"
            });
          }
        }

        addListener(row, "pointerenter", enter, cleanups);
        addListener(row, "pointerleave", leave, cleanups);
      });

      // Contact links: magnetic button movement.
      document.querySelectorAll(".contactLinks a").forEach((link) => {
        const linkMotion = createAnimatable(link, {
          x: { duration: 280, ease: "out(3)" },
          y: { duration: 280, ease: "out(3)" },
          scale: { duration: 280, ease: "out(3)" }
        });

        function enter() {
          link.classList.add("isContactHovering");
          linkMotion.scale(1.018);
        }

        function move(event) {
          const point = getPoint(event, link);
          const x = point.x - 0.5;
          const y = point.y - 0.5;

          link.style.setProperty("--contact-x", `${point.x * 100}%`);
          link.style.setProperty("--contact-y", `${point.y * 100}%`);

          linkMotion.x(x * 8);
          linkMotion.y(y * 6);
        }

        function leave() {
          link.classList.remove("isContactHovering");

          linkMotion.x(0);
          linkMotion.y(0);
          linkMotion.scale(1);
        }

        addListener(link, "pointerenter", enter, cleanups);
        addListener(link, "pointermove", move, cleanups);
        addListener(link, "pointerleave", leave, cleanups);
      });

      // Header logo: tiny premium pulse, not flashy.
      document.querySelectorAll(".brand").forEach((brand) => {
        const logo = brand.querySelector(".brandLogo");
        const node = brand.querySelector(".brandLogo circle");

        function enter() {
          if (logo) {
            animate(logo, {
              rotate: [-2, 2, 0],
              scale: 1.04,
              duration: 520,
              ease: "out(4)"
            });
          }

          if (node) {
            animate(node, {
              scale: [1, 1.25, 1],
              duration: 520,
              ease: "out(4)"
            });
          }
        }

        function leave() {
          if (logo) {
            animate(logo, {
              rotate: 0,
              scale: 1,
              duration: 360,
              ease: "out(3)"
            });
          }
        }

        addListener(brand, "pointerenter", enter, cleanups);
        addListener(brand, "pointerleave", leave, cleanups);
      });

      // Small buttons: clean Apple-like press/lift.
      document
        .querySelectorAll(
          ".primaryButton, .secondaryButton, .projectActions a, .languageButton"
        )
        .forEach((button) => {
          function enter() {
            animate(button, {
              y: -2,
              scale: 1.025,
              duration: 240,
              ease: "out(3)"
            });
          }

          function leave() {
            animate(button, {
              y: 0,
              scale: 1,
              duration: 320,
              ease: "out(3)"
            });
          }

          addListener(button, "pointerenter", enter, cleanups);
          addListener(button, "pointerleave", leave, cleanups);
        });

      return () => {
        cleanups.forEach((cleanup) => cleanup());
      };
    });

    return () => {
      scope.revert();
    };
  }, []);

  return null;
}
