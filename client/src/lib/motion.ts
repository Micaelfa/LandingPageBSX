/** Sistema de motion BSX: tokens únicos de duração e easing para toda a página. */

/** Durações em segundos (GSAP). */
export const DUR = {
  fast: 0.2,
  normal: 0.45,
  slow: 0.8,
  cinematic: 1.1,
} as const;

/** Easing padrão da marca — equivale a cubic-bezier(0.22, 1, 0.36, 1). */
export const EASE = {
  out: "power3.out",
  inOut: "power2.inOut",
  linear: "none",
} as const;

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
