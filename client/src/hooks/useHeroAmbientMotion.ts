/** Parallax de ponteiro do hero: amplitude mínima, sem re-render do React. */
import { useEffect, type RefObject } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/** Deslocamento máximo do background, em px. Deliberadamente pequeno. */
const MAX_SHIFT_X = 8;
const MAX_SHIFT_Y = 6;

export function useHeroAmbientMotion(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const hero = ref.current;
    if (!hero || prefersReducedMotion()) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let frame = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const render = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      hero.style.setProperty("--hero-shift-x", `${currentX.toFixed(2)}px`);
      hero.style.setProperty("--hero-shift-y", `${currentY.toFixed(2)}px`);
      if (
        Math.abs(targetX - currentX) > 0.05 ||
        Math.abs(targetY - currentY) > 0.05
      ) {
        frame = window.requestAnimationFrame(render);
      } else {
        frame = 0;
      }
    };

    const request = () => {
      if (!frame) frame = window.requestAnimationFrame(render);
    };

    const onMove = (event: PointerEvent) => {
      const bounds = hero.getBoundingClientRect();
      targetX =
        ((event.clientX - bounds.left) / bounds.width - 0.5) * 2 * MAX_SHIFT_X;
      targetY =
        ((event.clientY - bounds.top) / bounds.height - 0.5) * 2 * MAX_SHIFT_Y;
      request();
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      request();
    };

    hero.addEventListener("pointermove", onMove, { passive: true });
    hero.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
    };
  }, [ref]);
}
