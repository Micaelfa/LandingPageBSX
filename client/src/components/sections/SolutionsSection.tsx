/** Soluções: arquitetura de competências em formato editorial 01–06.
 *  Índice sticky à esquerda, blocos de conteúdo à direita, progressão pelo scroll —
 *  sem pin, para não competir com a experiência de assinatura da Arquitetura. */
import { useLayoutEffect, useRef, useState, type ReactElement } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { solutions } from "@/lib/siteData";
import { trackEvent } from "@/lib/tracking";
import { DUR, EASE } from "@/lib/motion";
import { WhatsAppButton } from "@/components/brand/WhatsAppButton";

gsap.registerPlugin(ScrollTrigger);

/** Marcas abstratas: traço fino, sem números, sem dashboards fictícios. */
function SolutionMark({ id }: { id: string }) {
  const line = "rgba(209, 230, 220, 0.26)";
  const shapes: Record<string, ReactElement> = {
    // Progressão: uma curva que sobe sobre uma base discreta.
    performance: (
      <>
        <path d="M6 88 H154" stroke={line} />
        <path
          d="M14 76 L46 62 L78 66 L110 38 L146 18"
          stroke="var(--bsx-green-bright)"
          data-solution-accent
        />
        <circle
          cx="146"
          cy="18"
          r="3.5"
          fill="var(--bsx-green-bright)"
          data-solution-accent
        />
        {[14, 46, 78, 110, 146].map(x => (
          <path key={x} d={`M${x} 88 V83`} stroke={line} />
        ))}
      </>
    ),
    // Forma reconhecível: dois volumes que se sobrepõem até virar um só.
    branding: (
      <>
        <rect x="26" y="24" width="56" height="56" stroke={line} />
        <circle cx="104" cy="52" r="28" stroke={line} />
        <path
          d="M78 24 V80"
          stroke="var(--bsx-green-bright)"
          data-solution-accent
        />
      </>
    ),
    // Interface: moldura, cabeçalho e um caminho de leitura.
    web: (
      <>
        <rect x="12" y="16" width="136" height="70" stroke={line} />
        <path d="M12 32 H148" stroke={line} />
        <path d="M26 46 H86 M26 58 H72" stroke={line} />
        <rect
          x="26"
          y="66"
          width="40"
          height="10"
          stroke="var(--bsx-green-bright)"
          data-solution-accent
        />
      </>
    ),
    // Editorial: uma mensagem que se repete com consistência.
    conteudo: (
      <>
        <path
          d="M18 26 H120 M18 40 H142 M18 54 H98 M18 68 H130"
          stroke={line}
        />
        <path
          d="M18 82 H68"
          stroke="var(--bsx-green-bright)"
          data-solution-accent
        />
      </>
    ),
    // Pipeline: contatos que avançam por etapas.
    crm: (
      <>
        <path d="M22 52 H138" stroke={line} />
        {[22, 68, 114].map(x => (
          <circle key={x} cx={x} cy="52" r="6" stroke={line} />
        ))}
        <circle
          cx="138"
          cy="52"
          r="6"
          fill="var(--bsx-green-bright)"
          data-solution-accent
        />
        <path
          d="M22 52 H68"
          stroke="var(--bsx-green-bright)"
          data-solution-accent
        />
        <path d="M22 30 V74 M68 34 V70 M114 38 V66" stroke={line} />
      </>
    ),
    // Método: alternativas que convergem em uma decisão.
    consultoria: (
      <>
        <path d="M18 26 H70 L104 52 L70 78 H18" stroke={line} />
        <path
          d="M104 52 H146"
          stroke="var(--bsx-green-bright)"
          data-solution-accent
        />
        <circle
          cx="146"
          cy="52"
          r="4"
          fill="var(--bsx-green-bright)"
          data-solution-accent
        />
        <path d="M70 26 V78" stroke={line} />
      </>
    ),
  };

  return (
    <svg
      className="solution-mark"
      viewBox="0 0 160 100"
      fill="none"
      strokeWidth="1"
      aria-hidden="true"
      focusable="false"
    >
      {shapes[id]}
    </svg>
  );
}

export function SolutionsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const ctx = gsap.context(self => {
      const entries = self.selector!("[data-solution-entry]") as HTMLElement[];

      // Item ativo: vale também com motion reduzido — é só um estado, não uma animação.
      entries.forEach((entry, index) => {
        ScrollTrigger.create({
          trigger: entry,
          start: "top 62%",
          end: "bottom 38%",
          onEnter: () => setActive(index),
          onEnterBack: () => setActive(index),
        });
      });

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        entries.forEach(entry => {
          const headline = entry.querySelector("[data-solution-headline]");
          if (!headline) return;
          gsap.from(headline, {
            yPercent: 108,
            duration: DUR.slow,
            ease: EASE.out,
            scrollTrigger: { trigger: entry, start: "top 82%", once: true },
          });
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="solucoes"
      className="solutions-section"
      aria-labelledby="solutions-title"
      ref={sectionRef}
    >
      <div className="content-container">
        <header className="solutions-head">
          <p className="eyebrow">SOLUÇÕES BSX</p>
          <h2 id="solutions-title">
            As competências que fazem esse sistema funcionar.
          </h2>
          <p className="solutions-lead">
            Seis frentes executadas de forma integrada. Cada uma resolve uma
            parte específica do caminho entre a atenção do mercado e o avanço
            comercial.
          </p>
        </header>

        <div className="solutions-body">
          <nav className="solutions-index" aria-label="Índice de soluções">
            <ol>
              {solutions.map((solution, index) => (
                <li key={solution.id}>
                  <a
                    href={`#solucao-${solution.id}`}
                    className={active === index ? "is-active" : ""}
                    aria-current={active === index ? "true" : undefined}
                    onClick={() =>
                      trackEvent("solution_select", { solution: solution.id })
                    }
                  >
                    <span className="solutions-index-num">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="solutions-index-label">
                      {solution.label}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
            <p className="solutions-counter" aria-hidden="true">
              <b>{String(active + 1).padStart(2, "0")}</b> / 06
            </p>
          </nav>

          <div className="solutions-entries">
            {solutions.map((solution, index) => (
              <article
                className={`solution-entry${active === index ? " is-active" : ""}`}
                id={`solucao-${solution.id}`}
                key={solution.id}
                data-solution-entry
              >
                <div className="solution-entry-main">
                  <p className="solution-entry-meta">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {solution.label}
                  </p>
                  <h3 className="solution-entry-headline">
                    <span data-solution-headline>{solution.headline}</span>
                  </h3>
                  <p className="solution-entry-summary">{solution.summary}</p>
                  <ul className="solution-capabilities">
                    {solution.capabilities.map(capability => (
                      <li key={capability}>{capability}</li>
                    ))}
                  </ul>
                </div>
                <div className="solution-entry-mark">
                  <SolutionMark id={solution.id} />
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="solutions-close">
          <p>
            Quando marketing, vendas e operação falam a mesma língua, o
            crescimento deixa de ser uma aposta.
          </p>
          <WhatsAppButton
            placement="solutions"
            event="solutions_cta"
            label="Quero conversar com a BSX"
            withArrow
          />
        </div>
      </div>
    </section>
  );
}
