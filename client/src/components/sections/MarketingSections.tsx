/** Corporate editorial dark: manifesto como pausa visual e a Arquitetura de Crescimento como experiência de assinatura. */
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, BarChart3, MessageCircle, Search } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { architectureSteps, solutionCards } from "@/lib/siteData";
import { trackEvent } from "@/lib/tracking";
import { DUR, EASE } from "@/lib/motion";
import { WhatsAppButton } from "@/components/brand/WhatsAppButton";

gsap.registerPlugin(ScrollTrigger);

/* ========================================================================== */
/*  MANIFESTO — pausa entre o hero e a arquitetura                            */
/* ========================================================================== */

const MANIFESTO = [
  {
    lines: ["Visibilidade sem estratégia", "gera movimento."],
    accent: false,
    highlight: null as string | null,
  },
  {
    lines: ["Estratégia bem executada", "gera crescimento."],
    accent: true,
    highlight: "crescimento",
  },
] as const;

/** Realça uma única palavra da frase — o verde marca a conclusão, não a frase inteira. */
function ManifestoLine({
  text,
  highlight,
}: {
  text: string;
  highlight: string | null;
}) {
  if (!highlight || !text.includes(highlight)) return <>{text}</>;
  const [before, after] = text.split(highlight);
  return (
    <>
      {before}
      <em className="manifesto-highlight">{highlight}</em>
      {after}
    </>
  );
}

export function ManifestoQuote() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-manifesto-line]", { opacity: 1, yPercent: 0 });
      });
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils
          .toArray<HTMLElement>("[data-manifesto-line]")
          .forEach(line => {
            gsap.fromTo(
              line,
              { opacity: 0.14, yPercent: 22 },
              {
                opacity: 1,
                yPercent: 0,
                ease: EASE.out,
                duration: DUR.slow,
                scrollTrigger: {
                  trigger: line,
                  start: "top 88%",
                  end: "top 52%",
                  scrub: 0.8,
                },
              }
            );
          });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      className="manifesto-section"
      aria-labelledby="manifesto-title"
      ref={sectionRef}
    >
      <div className="content-container manifesto-inner">
        <h2 className="visually-hidden" id="manifesto-title">
          Manifesto BSX
        </h2>
        {MANIFESTO.map((block, blockIndex) => (
          <p
            className={`manifesto-statement${block.accent ? " is-accent" : ""}`}
            key={block.lines[0]}
            style={{ "--manifesto-order": blockIndex } as CSSProperties}
          >
            {block.lines.map(line => (
              <span className="manifesto-line" key={line}>
                <span data-manifesto-line>
                  <ManifestoLine text={line} highlight={block.highlight} />
                </span>
              </span>
            ))}
          </p>
        ))}
      </div>
    </section>
  );
}

/* ========================================================================== */
/*  ARQUITETURA DE CRESCIMENTO — signature scroll experience                  */
/* ========================================================================== */

type NodeGeometry = {
  key: string;
  x: number;
  y: number;
  edgeX: number;
  edgeY: number;
  anchor: "start" | "end";
  labelX: number;
  labelY: number;
};

/** Geometria da composição, em coordenadas do viewBox 760×620. */
const NODES: NodeGeometry[] = [
  {
    key: "positioning",
    x: 110,
    y: 96,
    edgeX: 281,
    edgeY: 236,
    anchor: "start",
    labelX: 110,
    labelY: 40,
  },
  {
    key: "acquisition",
    x: 668,
    y: 250,
    edgeX: 461,
    edgeY: 284,
    anchor: "end",
    labelX: 668,
    labelY: 194,
  },
  {
    key: "operation",
    x: 196,
    y: 522,
    edgeX: 299,
    edgeY: 382,
    anchor: "start",
    labelX: 196,
    labelY: 566,
  },
];

/** Onde cada etapa "acontece" dentro do progresso do pin (0 → 1). */
const STEP_ANCHOR = [0.22, 0.48, 0.72, 0.95];

function useMatchMedia(query: string) {
  const [matches, setMatches] = useState(false);
  useLayoutEffect(() => {
    const mql = window.matchMedia(query);
    const update = () => setMatches(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, [query]);
  return matches;
}

export function ArchitectureSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const completedRef = useRef(false);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  const isPinned = useMatchMedia(
    "(min-width: 981px) and (prefers-reduced-motion: no-preference)"
  );

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const ctx = gsap.context(self => {
      const q = self.selector!;
      const mm = gsap.matchMedia();

      /* ---- Sem motion: tudo conectado, tudo legível --------------------- */
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(q("[data-arch-wire]"), { strokeDashoffset: 0, opacity: 1 });
        gsap.set(q("[data-arch-node]"), { opacity: 1 });
        gsap.set(q("[data-arch-block]"), { opacity: 1, y: 0 });
        gsap.set(q("[data-arch-system]"), { opacity: 1, scale: 1 });
      });

      /* ---- Desktop: pin + scrub ---------------------------------------- */
      mm.add(
        "(min-width: 981px) and (prefers-reduced-motion: no-preference)",
        () => {
          const stage = q(".arch-stage")[0] as HTMLElement;
          const blocks = q("[data-arch-block]") as HTMLElement[];
          const wires = q("[data-arch-wire]") as SVGPathElement[];
          const nodes = q("[data-arch-node]") as SVGGElement[];

          gsap.set(wires, { strokeDashoffset: 1 });
          gsap.set(nodes, { opacity: 0.28 });
          gsap.set(blocks, { opacity: 0, y: 26 });
          gsap.set(blocks[0], { opacity: 0, y: 26 });

          const tl = gsap.timeline({
            defaults: { ease: EASE.linear },
            scrollTrigger: {
              id: "bsx-architecture",
              trigger: root,
              start: "top top",
              end: () => `+=${window.innerHeight * 2.7}`,
              pin: stage,
              pinSpacing: true,
              scrub: 0.7,
              onUpdate: instance => {
                const p = instance.progress;
                const next = p < 0.33 ? 0 : p < 0.59 ? 1 : p < 0.84 ? 2 : 3;
                setActiveStep(current => (current === next ? current : next));
                if (p > 0.94 && !completedRef.current) {
                  completedRef.current = true;
                  trackEvent("architecture_complete", { origin: "scroll" });
                }
              },
            },
          });
          triggerRef.current =
            ScrollTrigger.getById("bsx-architecture") ?? null;

          // 0 → 0.10 : o sistema entra
          tl.fromTo(
            "[data-arch-system]",
            { opacity: 0, scale: 0.94 },
            { opacity: 1, scale: 1, duration: 0.08 },
            0
          );

          // Cada etapa: bloco de texto + linha desenhando + nó ativando.
          // Cada mensagem permanece legível durante a maior parte da sua janela.
          const segments = [
            { enter: 0.08, exit: null as number | null, index: 0 },
            { enter: 0.34, exit: 0.32, index: 1 },
            { enter: 0.6, exit: 0.58, index: 2 },
          ];

          segments.forEach(segment => {
            if (segment.exit !== null) {
              tl.to(
                blocks[segment.index - 1],
                { opacity: 0, y: -22, duration: 0.05 },
                segment.exit
              );
            }
            tl.to(
              blocks[segment.index],
              { opacity: 1, y: 0, duration: 0.08 },
              segment.enter
            );
            tl.to(
              wires[segment.index],
              { strokeDashoffset: 0, duration: 0.15 },
              segment.enter + 0.01
            );
            tl.to(
              nodes[segment.index],
              { opacity: 1, duration: 0.07 },
              segment.enter + 0.02
            );
          });

          // Fechamento: mensagem de sistema completo
          tl.to(blocks[2], { opacity: 0, y: -22, duration: 0.05 }, 0.83)
            .to(blocks[3], { opacity: 1, y: 0, duration: 0.08 }, 0.85)
            .fromTo(
              "[data-arch-pulse]",
              { opacity: 0.45, scale: 1 },
              { opacity: 0, scale: 1.3, duration: 0.12 },
              0.86
            );

          return () => {
            tl.scrollTrigger?.kill();
            tl.kill();
            triggerRef.current = null;
          };
        }
      );

      /* ---- Mobile: sem pin, progressão por entrada no viewport ---------- */
      mm.add(
        "(max-width: 980px) and (prefers-reduced-motion: no-preference)",
        () => {
          const steps = q(".arch-m-step") as HTMLElement[];
          steps.forEach((step, index) => {
            gsap.fromTo(
              step,
              { opacity: 0.25, y: 24 },
              {
                opacity: 1,
                y: 0,
                duration: DUR.slow,
                ease: EASE.out,
                scrollTrigger: {
                  trigger: step,
                  start: "top 82%",
                  end: "top 46%",
                  scrub: 0.6,
                  onEnter: () => {
                    if (index === steps.length - 1 && !completedRef.current) {
                      completedRef.current = true;
                      trackEvent("architecture_complete", { origin: "mobile" });
                    }
                  },
                },
              }
            );
            const rail = step.querySelector<HTMLElement>(".arch-m-rail-fill");
            if (rail) {
              gsap.fromTo(
                rail,
                { scaleY: 0 },
                {
                  scaleY: 1,
                  ease: EASE.linear,
                  scrollTrigger: {
                    trigger: step,
                    start: "top 78%",
                    end: "bottom 60%",
                    scrub: 0.6,
                  },
                }
              );
            }
          });
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  /** Clicar em um nó reposiciona o scroll — a progressão continua íntegra. */
  const selectStep = (index: number) => {
    trackEvent("architecture_node", {
      pillar: architectureSteps[index].label.toLowerCase(),
    });
    const trigger =
      triggerRef.current ?? ScrollTrigger.getById("bsx-architecture");
    if (!trigger) return;
    const target =
      trigger.start + (trigger.end - trigger.start) * STEP_ANCHOR[index];
    window.scrollTo({ top: target, behavior: "smooth" });
  };

  return (
    <section
      id="arquitetura"
      className="architecture-section"
      aria-labelledby="architecture-title"
      ref={sectionRef}
    >
      <div className="arch-stage">
        <div className="content-container arch-layout">
          <div className="arch-copy">
            <p className="eyebrow">ARQUITETURA DE CRESCIMENTO</p>
            <h2 className="visually-hidden" id="architecture-title">
              Arquitetura de crescimento da BSX: posicionamento, aquisição e
              operação
            </h2>

            <div className="arch-blocks">
              {architectureSteps.map((step, index) => (
                <article
                  className="arch-block"
                  data-arch-block
                  key={step.label}
                  aria-hidden={isPinned && activeStep !== index}
                >
                  <p className="arch-index">
                    0{index + 1}
                    <span>/ 03</span>
                  </p>
                  <p className="arch-title">{step.title}</p>
                  <p className="arch-copy-text">{step.copy}</p>
                  <p className="arch-micro">{step.microcopy}</p>
                </article>
              ))}

              <article
                className="arch-block arch-block-final"
                data-arch-block
                aria-hidden={isPinned && activeStep !== 3}
              >
                <p className="arch-final-pillars">
                  <span>Posicionamento.</span>
                  <span>Aquisição.</span>
                  <span>Operação.</span>
                </p>
                <p className="arch-title">Um sistema. Uma direção.</p>
                <p className="arch-copy-text">
                  As três frentes deixam de competir por atenção e passam a
                  sustentar a mesma decisão comercial.
                </p>
                <a
                  className="ghost-button arch-cta"
                  href="#contato"
                  onClick={() =>
                    trackEvent("architecture_cta", { origin: "architecture" })
                  }
                >
                  <span>Quero esse sistema na minha empresa</span>
                  <ArrowRight aria-hidden="true" size={16} />
                </a>
              </article>
            </div>

            <ol className="arch-progress" aria-label="Etapas da arquitetura">
              {architectureSteps.map((step, index) => (
                <li key={step.label}>
                  <button
                    type="button"
                    className={activeStep === index ? "is-active" : ""}
                    onClick={() => selectStep(index)}
                    aria-current={activeStep === index ? "step" : undefined}
                  >
                    <span className="arch-progress-rule" aria-hidden="true" />
                    {step.label}
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <div className="arch-visual" data-arch-system aria-hidden="true">
            <svg viewBox="0 0 760 620" className="arch-svg" role="presentation">
              <defs>
                <radialGradient id="archCore" cx="34%" cy="28%" r="78%">
                  <stop offset="0%" stopColor="#0e1a14" />
                  <stop offset="100%" stopColor="#020806" />
                </radialGradient>
              </defs>

              {/* Anel único de contexto — nada de camadas concêntricas */}
              <circle
                cx="360"
                cy="300"
                r="252"
                fill="none"
                stroke="rgba(209,230,220,0.07)"
                strokeDasharray="2 9"
              />

              {/* Linhas que realmente se desenham */}
              {NODES.map(node => (
                <path
                  key={node.key}
                  data-arch-wire
                  d={`M ${node.x} ${node.y} L ${node.edgeX} ${node.edgeY}`}
                  pathLength={1}
                  fill="none"
                  stroke="rgba(0,201,111,0.62)"
                  strokeWidth="1.25"
                  strokeDasharray="1 1"
                  strokeDashoffset={1}
                />
              ))}

              {/* Núcleo */}
              <circle
                data-arch-pulse
                cx="360"
                cy="300"
                r="96"
                fill="none"
                stroke="rgba(0,201,111,0.5)"
                strokeWidth="1"
                opacity="0"
                style={{ transformOrigin: "360px 300px" }}
              />
              <circle
                cx="360"
                cy="300"
                r="96"
                fill="url(#archCore)"
                stroke="rgba(0,158,76,0.42)"
                strokeWidth="1"
              />
              <circle
                cx="360"
                cy="300"
                r="81"
                fill="none"
                stroke="rgba(209,230,220,0.08)"
              />
              <text
                x="360"
                y="296"
                className="arch-core-mark"
                textAnchor="middle"
              >
                BSX
              </text>
              <text
                x="360"
                y="322"
                className="arch-core-sub"
                textAnchor="middle"
              >
                CRESCIMENTO
              </text>
              <text
                x="360"
                y="334"
                className="arch-core-sub"
                textAnchor="middle"
              >
                COM DIREÇÃO
              </text>

              {/* Nós */}
              {NODES.map((node, index) => (
                <g key={node.key} data-arch-node opacity={0.28}>
                  <circle cx={node.x} cy={node.y} r="4.5" fill="#00c96f" />
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="13"
                    fill="none"
                    stroke="rgba(0,201,111,0.3)"
                  />
                  <text
                    x={node.labelX}
                    y={node.labelY}
                    textAnchor={node.anchor}
                    className="arch-node-index"
                  >
                    0{index + 1}
                  </text>
                  <text
                    x={node.labelX}
                    y={node.labelY + 19}
                    textAnchor={node.anchor}
                    className="arch-node-label"
                  >
                    {architectureSteps[index].label}
                  </text>
                  <line
                    x1={node.labelX}
                    y1={node.labelY + 30}
                    x2={node.x}
                    y2={node.y}
                    stroke="rgba(209,230,220,0.16)"
                    strokeWidth="1"
                  />
                </g>
              ))}
            </svg>
          </div>
        </div>
      </div>

      {/* Versão empilhada: mobile e prefers-reduced-motion */}
      <div className="arch-mobile">
        <div className="content-container">
          <p className="eyebrow">ARQUITETURA DE CRESCIMENTO</p>
          <p className="arch-mobile-lead">
            Posicionamento, aquisição e operação conectados em um único sistema.
          </p>
          {architectureSteps.map((step, index) => (
            <article className="arch-m-step" key={step.label}>
              <div className="arch-m-rail" aria-hidden="true">
                <span className="arch-m-dot" />
                <span className="arch-m-rail-track">
                  <span className="arch-m-rail-fill" />
                </span>
              </div>
              <div className="arch-m-body">
                <p className="arch-index">
                  0{index + 1}
                  <span>/ 03</span>
                </p>
                <p className="arch-title">{step.title}</p>
                <p className="arch-copy-text">{step.copy}</p>
                <p className="arch-micro">{step.microcopy}</p>
              </div>
            </article>
          ))}
          <div className="arch-m-final">
            <p className="arch-title">Um sistema. Uma direção.</p>
            <a
              className="ghost-button arch-cta"
              href="#contato"
              onClick={() =>
                trackEvent("architecture_cta", {
                  origin: "architecture_mobile",
                })
              }
            >
              <span>Quero esse sistema na minha empresa</span>
              <ArrowRight aria-hidden="true" size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SolutionsSection() {
  return (
    <section
      id="solucoes"
      className="solutions-section"
      aria-labelledby="solutions-title"
    >
      <div className="solutions-texture" aria-hidden="true" />
      <div className="content-container">
        <div className="solutions-intro" data-reveal>
          <p className="eyebrow">SOLUÇÕES BSX</p>
          <h2 id="solutions-title">
            Da presença digital à operação que converte.
          </h2>
          <p>
            Soluções integradas para atrair a demanda certa, fortalecer sua
            marca e transformar cada oportunidade em avanço comercial.
          </p>
        </div>
        <div className="solutions-grid">
          {solutionCards.map(card => {
            const Icon = card.icon;
            return (
              <article className="solution-card" data-reveal key={card.title}>
                <span className="solution-icon">
                  <Icon size={28} strokeWidth={1.65} />
                </span>
                <h3>{card.title}</h3>
                <ul>
                  {card.items.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
        <div className="solutions-cta" data-reveal>
          <p>
            Quando marketing, vendas e operação falam a mesma língua, o
            crescimento deixa de ser uma aposta.
          </p>
          <WhatsAppButton placement="solutions" />
        </div>
      </div>
      <div className="section-divider" aria-hidden="true" />
    </section>
  );
}

export function WhySection() {
  return (
    <section id="sobre" className="why-section" aria-labelledby="why-title">
      <div className="content-container why-grid">
        <div className="why-copy" data-reveal>
          <p className="eyebrow">POR QUE BSX</p>
          <h2 id="why-title">
            Você não precisa de mais ações soltas. Precisa de uma operação
            conectada.
          </h2>
          <p>
            Quando comunicação, mídia e atendimento trabalham em direções
            diferentes, o investimento cresce e a previsibilidade desaparece.
          </p>
          <p>
            A BSX organiza a jornada completa: posicionamento, aquisição,
            relacionamento e processo comercial. Assim, cada frente reforça a
            próxima.
          </p>
          <p>
            O resultado é um marketing mais claro para sua equipe, mais
            relevante para seu público e muito mais alinhado aos objetivos do
            negócio.
          </p>
          <p>
            Não se trata de fazer mais. Trata-se de fazer o que move sua empresa
            na direção certa.
          </p>
        </div>
        <div className="why-visual" data-reveal>
          <img
            src="/manus-storage/bsx-marketing-bg02_4b657b26.webp"
            alt="Profissional utilizando notebook com sinais de performance e comunicação"
            loading="lazy"
          />
          <div className="metric-chip chip-like">
            <Search size={15} />
            <span>+88</span>
          </div>
          <div className="metric-chip chip-group">
            <BarChart3 size={15} />
            <span>+18</span>
          </div>
          <div className="metric-chip chip-message">
            <MessageCircle size={15} />
            <span>novo</span>
          </div>
        </div>
      </div>
    </section>
  );
}
