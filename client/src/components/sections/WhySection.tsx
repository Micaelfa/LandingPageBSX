/** Por que BSX: o que acontece depois que o lead chega.
 *  Jornada editorial ATENÇÃO → RELACIONAMENTO com ativação progressiva, sem pin. */
import { useLayoutEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { journeyStages } from "@/lib/siteData";
import { trackEvent } from "@/lib/tracking";
import { DUR, EASE } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

export function WhySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const ctx = gsap.context(self => {
      const rows = self.selector!("[data-journey-row]") as HTMLElement[];

      // Uma etapa alcançada continua alcançada até o usuário voltar acima dela.
      // Classe no DOM em vez de estado React: sem re-render por linha.
      rows.forEach(row => {
        ScrollTrigger.create({
          trigger: row,
          start: "top 80%",
          end: "max",
          toggleClass: { targets: row, className: "is-reached" },
        });
      });

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-why-line]").forEach(line => {
          gsap.from(line, {
            yPercent: 110,
            duration: DUR.slow,
            ease: EASE.out,
            scrollTrigger: { trigger: line, start: "top 88%", once: true },
          });
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="sobre"
      className="why-section"
      aria-labelledby="why-title"
      ref={sectionRef}
    >
      <div className="content-container">
        <header className="why-head">
          <p className="eyebrow">POR QUE BSX</p>
          <h2 id="why-title">
            <span className="why-title-line">
              <span data-why-line>Marketing não termina no lead.</span>
            </span>
          </h2>
          <p className="why-lead">
            Quando comunicação, mídia e atendimento trabalham em direções
            diferentes, o investimento cresce e a previsibilidade desaparece. A
            BSX organiza a jornada inteira — não só a entrada dela.
          </p>
        </header>

        <ol className="why-journey" aria-label="Jornada do cliente">
          {journeyStages.map((stage, index) => (
            <li className="why-stage" key={stage.stage} data-journey-row>
              <span className="why-stage-index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="why-stage-name">{stage.stage}</span>
              <span className="why-stage-rule" aria-hidden="true">
                <span className="why-stage-rule-fill" />
              </span>
              <span className="why-stage-note">{stage.note}</span>
            </li>
          ))}
        </ol>

        <div className="why-statement">
          <p className="why-statement-quiet">
            <span className="why-title-line">
              <span data-why-line>Leads não são resultado.</span>
            </span>
          </p>
          <p className="why-statement-loud">
            <span className="why-title-line">
              <span data-why-line>Resultado acontece quando</span>
            </span>
            <span className="why-title-line">
              <span data-why-line>
                marketing encontra <em>operação</em>.
              </span>
            </span>
          </p>
        </div>

        <div className="why-action">
          <a
            className="ghost-button"
            href="#contato"
            onClick={() => trackEvent("why_cta", { origin: "why" })}
          >
            <span>Quero conectar marketing e operação</span>
            <ArrowRight aria-hidden="true" size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
