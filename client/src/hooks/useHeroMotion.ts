/** Entrada cinematográfica do hero e resposta discreta ao scroll (GSAP). */
import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DUR, EASE } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

export function useHeroMotion(ref: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;

    const ctx = gsap.context(self => {
      const header = document.querySelector<HTMLElement>(".site-header");
      const reveal = self.selector!("[data-hero]") as HTMLElement[];

      const mm = gsap.matchMedia();

      // ---- Sem motion: tudo visível, nada anima ---------------------------
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(reveal, { clearProps: "all", opacity: 1, yPercent: 0, y: 0 });
        if (header) gsap.set(header, { clearProps: "all" });
      });

      // ---- Entrada + resposta ao scroll -----------------------------------
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: EASE.out } });

        tl.fromTo(
          '[data-hero="image"]',
          { scale: 1.09, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.5, ease: "power2.out" },
          0
        );

        if (header) {
          tl.fromTo(
            header,
            { yPercent: -100, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: DUR.slow },
            0.15
          );
        }

        tl.fromTo(
          '[data-hero="eyebrow"]',
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: DUR.slow },
          0.25
        )
          .fromTo(
            '[data-hero="line"]',
            { yPercent: 118 },
            { yPercent: 0, duration: 1, stagger: 0.1 },
            0.35
          )
          .fromTo(
            '[data-hero="copy"]',
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: DUR.slow },
            0.7
          )
          .fromTo(
            '[data-hero="actions"]',
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: DUR.slow },
            0.82
          )
          .fromTo(
            '[data-hero="hint"]',
            { opacity: 0 },
            { opacity: 1, duration: DUR.cinematic },
            1
          );

        // Saída discreta: o conteúdo recua, o fundo ganha profundidade.
        const scrollTween = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
        scrollTween
          .to(
            ".hero-inner",
            { yPercent: -9, opacity: 0.18, ease: EASE.linear },
            0
          )
          .to(".hero-media", { scale: 1.07, ease: EASE.linear }, 0)
          .to(
            ".hero-foot",
            { opacity: 0, ease: EASE.linear, duration: 0.3 },
            0
          );

        return () => {
          tl.kill();
          scrollTween.kill();
        };
      });
    }, root);

    return () => ctx.revert();
  }, [ref]);
}
