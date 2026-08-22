/** Hero oficial da BSX (aprovado): vídeo cursor-scrub como ambiente visual do
 *  Hero, controlado pela posição do cursor no desktop. Reaproveita tipografia/
 *  CTA globais (.eyebrow, .hero-title, .hero-copy, .hero-actions, .ghost-button).
 *  Usado tanto em "/" (Home.tsx) quanto no checkpoint /lab/hero-v2 — uma única
 *  implementação, sem lógica duplicada. */
import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { trackEvent } from "@/lib/tracking";
import { WhatsAppButton } from "@/components/brand/WhatsAppButton";
import { AssetImage } from "@/components/media/AssetImage";
import {
  CursorScrubVideo,
  type CursorScrubDebugSnapshot,
} from "@/components/media/CursorScrubVideo";
import { useIsMobile } from "@/hooks/useMobile";
import { prefersReducedMotion } from "@/lib/motion";

const HEADLINE = [
  "Empresas que crescem",
  "com direção não",
  "dependem do improviso.",
];

const SRC = "/assets/interactive/bsx-system-scrub.mp4";
const POSTER = "/assets/interactive/bsx-system-poster.webp";

type HeroV2Props = {
  /** "lab" mantém os eventos de tracking isolados do funil real ao rodar no checkpoint. */
  variant?: "production" | "lab";
};

/** Estilos escopados a `.hero-v2-*` — classes exclusivas deste Hero, não
 *  colidem com nada em index.css. Mantidos co-localizados por serem
 *  específicos desta composição (vídeo full-bleed + overlay). */
const heroV2Styles = `
.hero-v2 {
  position: relative;
  height: 100svh;
  min-height: 640px;
  display: flex;
  align-items: center;
  overflow: hidden;
  isolation: isolate;
  background: var(--surface-base);
}
.hero-v2-media {
  position: absolute;
  inset: 0;
  z-index: 0;
}
.hero-v2-video,
.hero-v2-poster {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.hero-v2-overlay {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(
      ellipse 62% 60% at 20% 46%,
      rgba(2, 8, 6, 0.22),
      transparent 72%
    ),
    linear-gradient(
      100deg,
      rgba(2, 8, 6, 0.9) 0%,
      rgba(2, 8, 6, 0.68) 30%,
      rgba(2, 8, 6, 0.32) 52%,
      rgba(2, 8, 6, 0.1) 72%,
      rgba(2, 8, 6, 0) 88%
    ),
    linear-gradient(
      180deg,
      rgba(2, 8, 6, 0.55) 0%,
      transparent 22%,
      transparent 68%,
      rgba(2, 8, 6, 0.62) 100%
    );
}
.hero-v2-inner {
  position: relative;
  z-index: 1;
  width: min(var(--shell-max), calc(100% - 64px));
  margin: 0 auto;
  padding-top: var(--header-h);
}
.hero-v2-content {
  max-width: 620px;
}
.hero-v2-foot {
  position: absolute;
  z-index: 1;
  left: 50%;
  bottom: clamp(20px, 4vh, 40px);
  width: min(var(--shell-max), calc(100% - 64px));
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
}
.hero-v2-hint {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--text-secondary);
  font-family: "Sora", sans-serif;
  font-size: 11px;
  letter-spacing: 0.06em;
  font-weight: 500;
  opacity: 1;
  transition: opacity var(--dur-cinematic) var(--ease-out);
}
.hero-v2-hint.is-discovered {
  opacity: 0;
}
.hero-v2-progress {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: var(--text-secondary);
  font-family: "Sora", sans-serif;
  font-size: 10px;
  letter-spacing: 0.18em;
  font-weight: 600;
}
.hero-v2-progress-track {
  position: relative;
  width: clamp(96px, 12vw, 160px);
  height: 1.5px;
  background: rgba(209, 230, 220, 0.24);
}
.hero-v2-progress-dot {
  --progress: 0;
  position: absolute;
  top: 50%;
  left: calc(var(--progress) * 100%);
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--bsx-green-bright);
  box-shadow: 0 0 0 4px rgba(0, 201, 111, 0.16);
  transform: translate(-50%, -50%);
}
@media (max-width: 900px) {
  .hero-v2-inner {
    width: calc(100% - 48px);
  }
  .hero-v2-foot {
    width: calc(100% - 48px);
  }
}
@media (max-width: 700px) {
  .hero-v2 {
    height: auto;
    min-height: 100svh;
  }
  .hero-v2-inner {
    width: calc(100% - 38px);
    padding-top: calc(var(--header-h) + 24px);
    padding-bottom: 96px;
  }
  .hero-v2-foot {
    width: calc(100% - 38px);
    bottom: 22px;
    flex-direction: column;
    align-items: flex-start;
    gap: 14px;
  }
  .hero-v2-overlay {
    background:
      linear-gradient(
        180deg,
        rgba(2, 8, 6, 0.55) 0%,
        rgba(2, 8, 6, 0.5) 40%,
        rgba(2, 8, 6, 0.72) 78%,
        rgba(2, 8, 6, 0.92) 100%
      );
  }
}
`;

export function HeroV2({ variant = "production" }: HeroV2Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const hintRef = useRef<HTMLSpanElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const isMobile = useIsMobile();

  const placement = variant === "lab" ? "hero_v2_lab" : "hero";
  const primaryEvent = variant === "lab" ? "hero_v2_primary_cta" : "hero_primary_cta";
  const secondaryEvent =
    variant === "lab" ? "hero_v2_secondary_cta" : "hero_secondary_cta";

  // Descoberta: primeiro movimento real do cursor sobre o Hero esmaece a
  // instrução. Feito via classList direto (sem useState) — não deve
  // re-renderizar o Hero a cada frame.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion() || isMobile) return;
    const onFirstMove = () => hintRef.current?.classList.add("is-discovered");
    section.addEventListener("pointermove", onFirstMove, {
      once: true,
      passive: true,
    });
    return () => section.removeEventListener("pointermove", onFirstMove);
  }, [isMobile]);

  // Indicador de progresso: escrito direto no DOM via ref a cada frame do
  // CursorScrubVideo, sem passar por estado do React.
  const handleDebugFrame = (snapshot: CursorScrubDebugSnapshot) => {
    dotRef.current?.style.setProperty("--progress", snapshot.target.toFixed(4));
  };

  return (
    <section
      id="home"
      className="hero-v2"
      aria-labelledby="hero-v2-title"
      ref={sectionRef}
    >
      <style>{heroV2Styles}</style>

      <div className="hero-v2-media" aria-hidden="true">
        {isMobile ? (
          <AssetImage src={POSTER} alt="" className="hero-v2-poster" />
        ) : (
          <CursorScrubVideo
            src={SRC}
            poster={POSTER}
            axis="horizontal"
            smoothing={0.22}
            tracking="viewport"
            className="hero-v2-video"
            onDebugFrame={handleDebugFrame}
          />
        )}
        <div className="hero-v2-overlay" />
      </div>

      <div className="hero-v2-inner">
        <div className="hero-v2-content">
          <p className="eyebrow">ESTRATÉGIA • PERFORMANCE • SAÚDE</p>

          <h1 id="hero-v2-title" className="hero-title">
            {HEADLINE.map((line, index) => (
              <span className="hero-line" key={line}>
                <span
                  className={`hero-word${index === HEADLINE.length - 1 ? " is-accent" : ""}`}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p className="hero-copy">
            A BSX integra posicionamento, mídia, tecnologia e processo comercial
            para transformar presença digital em uma operação de crescimento
            sustentável.
          </p>

          <div className="hero-actions">
            <WhatsAppButton
              placement={placement}
              label="Quero conversar com a BSX"
              event={primaryEvent}
              withArrow
            />
            <a
              className="ghost-button"
              href="#arquitetura"
              onClick={() => trackEvent(secondaryEvent, { origin: placement })}
            >
              <span>Ver como a BSX atua</span>
              <ArrowRight aria-hidden="true" size={16} />
            </a>
          </div>
        </div>
      </div>

      {!isMobile && (
        <div className="hero-v2-foot" aria-hidden="true">
          <span className="hero-v2-hint" ref={hintRef}>
            Mova o cursor para conectar o sistema
            <ArrowRight size={12} strokeWidth={2.4} />
          </span>

          <span className="hero-v2-progress">
            IMPROVISO
            <span className="hero-v2-progress-track">
              <span className="hero-v2-progress-dot" ref={dotRef} />
            </span>
            DIREÇÃO
          </span>
        </div>
      )}
    </section>
  );
}
