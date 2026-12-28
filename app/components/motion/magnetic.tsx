"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { prefersReducedMotion } from "../../../lib/utils";

gsap.registerPlugin(useGSAP);

/**
 * Pulls every `[data-magnetic]` element a little toward the cursor.
 * Renders nothing — attach `data-magnetic` to the element itself so
 * layout stays untouched.
 */
export function MagneticEffect() {
  useGSAP(() => {
    if (
      prefersReducedMotion() ||
      !window.matchMedia("(pointer: fine)").matches
    ) {
      return;
    }

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-magnetic]"),
    );

    const cleanups = elements.map((element) => {
      const xTo = gsap.quickTo(element, "x", {
        duration: 0.45,
        ease: "power3.out",
      });
      const yTo = gsap.quickTo(element, "y", {
        duration: 0.45,
        ease: "power3.out",
      });

      const handleMove = (event: PointerEvent) => {
        const bounds = element.getBoundingClientRect();
        xTo((event.clientX - (bounds.left + bounds.width / 2)) * 0.32);
        yTo((event.clientY - (bounds.top + bounds.height / 2)) * 0.42);
      };

      const handleLeave = () => {
        xTo(0);
        yTo(0);
      };

      element.addEventListener("pointermove", handleMove);
      element.addEventListener("pointerleave", handleLeave);

      return () => {
        element.removeEventListener("pointermove", handleMove);
        element.removeEventListener("pointerleave", handleLeave);
        gsap.set(element, { x: 0, y: 0 });
      };
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return null;
}
