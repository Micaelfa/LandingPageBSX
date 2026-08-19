/** Hero corporativo: autoridade antes de espetáculo — máscara tipográfica, fundo tratado e um próximo passo claro. */
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { trackEvent } from "@/lib/tracking";
import { WhatsAppButton } from "@/components/brand/WhatsAppButton";
import { useHeroAmbientMotion } from "@/hooks/useHeroAmbientMotion";
import { useHeroMotion } from "@/hooks/useHeroMotion";

const HEADLINE = [
  "Empresas que crescem",
  "com direção não",
  "dependem do improviso.",
];

export function ClassicHero() {
  const sectionRef = useRef<HTMLElement>(null);
  useHeroMotion(sectionRef);
  useHeroAmbientMotion(sectionRef);

  return (
    <section
      id="home"
      className="hero-section"
      aria-labelledby="hero-title"
      ref={sectionRef}
    >
      <div className="hero-media" aria-hidden="true">
        <div className="hero-image" data-hero="image" />
        <div className="hero-scrim" />
      </div>

      <div className="hero-inner">
        <div className="hero-content">
          <p className="eyebrow hero-eyebrow" data-hero="eyebrow">
            ESTRATÉGIA • PERFORMANCE • TECNOLOGIA
          </p>

          <h1 id="hero-title" className="hero-title">
            {HEADLINE.map((line, index) => (
              <span className="hero-line" key={line}>
                <span
                  className={`hero-word${index === HEADLINE.length - 1 ? " is-accent" : ""}`}
                  data-hero="line"
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p className="hero-copy" data-hero="copy">
            A BSX integra posicionamento, mídia, tecnologia e processo comercial
            para transformar presença digital em uma operação de crescimento
            sustentável.
          </p>

          <div className="hero-actions" data-hero="actions">
            <WhatsAppButton
              placement="hero"
              label="Quero conversar com a BSX"
              event="hero_primary_cta"
              withArrow
            />
            <a
              className="ghost-button"
              href="#arquitetura"
              onClick={() =>
                trackEvent("hero_secondary_cta", { origin: "hero" })
              }
            >
              <span>Ver como a BSX atua</span>
              <ArrowRight aria-hidden="true" size={16} />
            </a>
          </div>
        </div>
      </div>

      <div className="hero-foot" aria-hidden="true">
        <span className="hero-hint" data-hero="hint">
          <span className="hero-hint-rule" />
          ARQUITETURA DE CRESCIMENTO
        </span>
      </div>
    </section>
  );
}
