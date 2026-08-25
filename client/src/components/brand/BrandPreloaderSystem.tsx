/** Preloader de produção — "system convergence" com física de arremesso: MARKETING + OPERAÇÃO +
 *  RESULTADO se conectam a um ponto central em 3 pulsos sucessivos (sistema acorda → MARKETING+
 *  OPERAÇÃO são arremessados e absorvidos → RESULTADO é arremessado com mais força e absorvido),
 *  um silêncio visual muito curto, então o núcleo expande (clip-path circle) até cobrir a viewport
 *  e essa camada verde sobe revelando o Hero. Não usa logo — é uma assinatura de motion baseada na
 *  tese da BSX (marketing + operação → resultado), não uma equação literal na tela.
 *
 *  Motion aprovado visualmente via gravação real em /lab/preloader-system — NÃO alterar timing,
 *  cores, easing ou física de arremesso aqui sem nova aprovação. Este é o MESMO componente usado
 *  pela Home (client/src/pages/Home.tsx) e pelo lab (client/src/pages/PreloaderSystemLab.tsx);
 *  o lab só adiciona controles de replay/scrub por fora, nunca duplica a timeline.
 *
 *  Substitui o preloader de line-fragments (BrandPreloader.tsx, ainda em /lab/preloader, mantido
 *  intacto como referência histórica — não integrado a "/").
 */
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { EASE, prefersReducedMotion } from "@/lib/motion";

/** Seletor do container que envolve toda a Landing (Home.tsx e as páginas de lab usam a mesma
 *  classe) — recebe `inert` enquanto o preloader está ativo, para que Tab não foque CTAs/nav
 *  escondidos atrás do overlay. Acoplamento por classe é intencional: evita passar refs entre
 *  Home e o preloader só para isso. */
const SITE_ROOT_SELECTOR = ".site-shell";
/** Fail-safe: se a timeline do GSAP nunca completar (erro de browser, tab throttling, etc.),
 *  o preloader se auto-encerra e libera o site de qualquer forma. */
const SAFETY_TIMEOUT_MS = 4500;

type ConceptId = "marketing" | "operacao" | "resultado";

type ConceptSpec = {
  id: ConceptId;
  label: string;
  /** Posição do nó em fração da viewport (0–1). */
  xPct: number;
  yPct: number;
  /** Deslocamento do texto (px) para fora do nó, na direção oposta ao centro. */
  textOffset: { x: number; y: number };
  /** Sinal da leve curvatura arquitetônica do path até o centro. */
  bend: 1 | -1;
  /** Offset inicial (px) do fade-in do texto — bem sutil. */
  introOffset: { x: number; y: number };
};

const CONCEPTS: ConceptSpec[] = [
  { id: "marketing", label: "MARKETING", xPct: 0.3, yPct: 0.4, textOffset: { x: -64, y: 0 }, bend: 1, introOffset: { x: -8, y: 0 } },
  { id: "operacao", label: "OPERAÇÃO", xPct: 0.7, yPct: 0.4, textOffset: { x: 64, y: 0 }, bend: -1, introOffset: { x: 8, y: 0 } },
  { id: "resultado", label: "RESULTADO", xPct: 0.5, yPct: 0.68, textOffset: { x: 0, y: 24 }, bend: 1, introOffset: { x: 0, y: 8 } },
];

const CENTER_PCT = { x: 0.5, y: 0.48 };
const LINE_INACTIVE = "rgba(209, 230, 220, 0.28)";
const LINE_ACTIVE = "#009e4c";
const PULSE_COLOR = "#00c96f";
const CENTER_COLOR = "#00c96f";
const FILL_COLOR = "#009e4c";

const SESSION_KEY = "bsx_preloader_seen";

function shouldRun(forceReplay?: boolean): boolean {
  if (forceReplay) return true;
  if (typeof window === "undefined") return true;
  try {
    // ?preloader=1 só força replay em desenvolvimento — nunca em produção.
    if (import.meta.env.DEV && new URLSearchParams(window.location.search).get("preloader") === "1") {
      return true;
    }
    return sessionStorage.getItem(SESSION_KEY) !== "1";
  } catch {
    // sessionStorage indisponível (modo privado, política do navegador, etc.) — mostra o
    // preloader nesta montagem e segue normalmente; nunca trava o site por causa disso.
    return true;
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    // sessionStorage indisponível — não é crítico para o preloader funcionar.
  }
}

function bentPathD(from: { x: number; y: number }, to: { x: number; y: number }, bend: 1 | -1): string {
  const mx = (from.x + to.x) / 2;
  const my = (from.y + to.y) / 2;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const amt = Math.min(len * 0.055, 28) * bend;
  const cx = mx + nx * amt;
  const cy = my + ny * amt;
  return `M${from.x},${from.y} Q${cx},${cy} ${to.x},${to.y}`;
}

function useViewportSize() {
  const [size, setSize] = useState(() => ({
    w: typeof window !== "undefined" ? window.innerWidth : 1280,
    h: typeof window !== "undefined" ? window.innerHeight : 800,
  }));
  useLayoutEffect(() => {
    const onResize = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return size;
}

function computeGeometry(w: number, h: number) {
  const narrow = w < 640;
  const blend = narrow ? 0.6 : 1;
  const center = { x: w * CENTER_PCT.x, y: h * CENTER_PCT.y };
  const nodes = CONCEPTS.map(c => {
    const rawX = c.xPct * w;
    const rawY = c.yPct * h;
    const x = center.x + (rawX - center.x) * blend;
    const y = center.y + (rawY - center.y) * blend;
    return { ...c, x, y, dx: center.x - x, dy: center.y - y };
  });
  const diagonal = Math.hypot(w, h);
  return { center, nodes, diagonal, narrow };
}

export type BrandPreloaderSystemProps = {
  onComplete?: () => void;
  forceReplay?: boolean;
  reducedMotionOverride?: boolean;
  onTimelineReady?: (tl: gsap.core.Timeline) => void;
};

export function BrandPreloaderSystem({
  onComplete,
  forceReplay,
  reducedMotionOverride,
  onTimelineReady,
}: BrandPreloaderSystemProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const systemLayerRef = useRef<HTMLDivElement>(null);
  const greenLayerRef = useRef<HTMLDivElement>(null);
  const [active] = useState(() => shouldRun(forceReplay));
  const [finished, setFinished] = useState(false);
  const { w, h } = useViewportSize();
  const { center, nodes, diagonal, narrow } = computeGeometry(w, h);
  const centerRadius = narrow ? 5 : 6;
  const lineWidthInactive = narrow ? 1.5 : 1.75;
  const lineWidthActive = narrow ? 1.75 : 2.25;
  const pulseWidth = narrow ? 1.9 : 2.5;

  useLayoutEffect(() => {
    if (!active) {
      onComplete?.();
      return;
    }
    const root = rootRef.current;
    const systemLayer = systemLayerRef.current;
    const greenLayer = greenLayerRef.current;
    if (!root || !systemLayer || !greenLayer) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const siteRoot = document.querySelector(SITE_ROOT_SELECTOR);
    siteRoot?.setAttribute("inert", "");

    let hasFinished = false;
    const releaseSiteRoot = () => {
      document.body.style.overflow = previousOverflow;
      siteRoot?.removeAttribute("inert");
    };
    // Idempotente de propósito: pode ser chamada pelo onComplete do GSAP OU pelo
    // safety timeout (ver abaixo) — nunca deve rodar duas vezes nem lutar consigo mesma.
    const finish = () => {
      if (hasFinished) return;
      hasFinished = true;
      clearTimeout(safetyTimeoutId);
      releaseSiteRoot();
      markSeen();
      setFinished(true);
      onComplete?.();
    };

    // Fail-safe: se a timeline nunca chamar onComplete (erro de browser, tab
    // congelada, etc.), libera o site de qualquer forma depois de alguns segundos.
    const safetyTimeoutId = window.setTimeout(finish, SAFETY_TIMEOUT_MS);

    const radiusProxy = { r: centerRadius };
    const syncClip = () => {
      greenLayer.style.clipPath = `circle(${radiusProxy.r}px at ${center.x}px ${center.y}px)`;
    };
    syncClip();

    const ctx = gsap.context(() => {
      const reduced = reducedMotionOverride ?? prefersReducedMotion();

      const labelEls = Array.from(systemLayer.querySelectorAll<HTMLElement>("[data-label-id]"));
      const nodeEls = Array.from(systemLayer.querySelectorAll<SVGCircleElement>("[data-node-id]"));
      const lineEls = Array.from(systemLayer.querySelectorAll<SVGPathElement>("[data-line-id]"));
      const pulseEls = Array.from(systemLayer.querySelectorAll<SVGPathElement>("[data-pulse-id]"));
      const centerDot = systemLayer.querySelector<SVGCircleElement>('[data-role="center-dot"]');
      const centerHalo = systemLayer.querySelector<SVGCircleElement>('[data-role="center-halo"]');

      if (reduced || !centerDot || !centerHalo || lineEls.length === 0) {
        gsap.set(systemLayer, { autoAlpha: 0 });
        gsap.set(greenLayer, { autoAlpha: 1 });
        radiusProxy.r = centerRadius;
        syncClip();
        const tl = gsap.timeline({ onComplete: finish });
        onTimelineReady?.(tl);
        tl.to(radiusProxy, { r: diagonal, duration: 0.22, ease: "power2.inOut", onUpdate: syncClip }, 0).to(
          root,
          { yPercent: -100, duration: 0.22, ease: "power2.inOut" },
          0.16
        );
        return;
      }

      const lineLengths = lineEls.map(el => el.getTotalLength());
      const pulseDashLens = lineLengths.map(len => Math.min(30, len * 0.3));
      const byId = <T,>(els: T[]) =>
        Object.fromEntries(CONCEPTS.map((c, i) => [c.id, els[i]])) as Record<ConceptId, T>;
      const line = byId(lineEls);
      const pulse = byId(pulseEls);
      const node = byId(nodeEls);
      const label = byId(labelEls);
      const nodeById = byId(nodes);

      lineEls.forEach((el, i) => {
        gsap.set(el, {
          strokeDasharray: lineLengths[i],
          strokeDashoffset: lineLengths[i],
          stroke: LINE_INACTIVE,
          attr: { "stroke-width": lineWidthInactive },
        });
      });
      pulseEls.forEach((el, i) => {
        const len = lineLengths[i];
        const dashLen = pulseDashLens[i];
        // Padrão "cometa": um traço curto (dashLen) seguido de um vão maior que o path inteiro,
        // para nunca repetir — começa antes do início do path e termina depois do fim dele.
        gsap.set(el, {
          strokeDasharray: `${dashLen} ${len + dashLen}`,
          strokeDashoffset: len + dashLen,
          opacity: 0,
        });
      });
      labelEls.forEach(el => {
        const spec = CONCEPTS.find(c => c.id === el.dataset.labelId);
        gsap.set(el, {
          opacity: 0,
          x: spec?.introOffset.x ?? 0,
          y: spec?.introOffset.y ?? 0,
          scale: 1,
          transformOrigin: "50% 50%",
        });
      });
      gsap.set(nodeEls, { opacity: 0 });
      gsap.set(centerDot, { opacity: 0, scale: 0.6, transformOrigin: "50% 50%" });
      gsap.set(centerHalo, { opacity: 0 });
      // A green layer fica oculta e do tamanho exato do ponto central até o instante da
      // expansão — assim ela assume o lugar do centerDot sem nenhum "salto" visual.
      radiusProxy.r = centerRadius;
      syncClip();
      gsap.set(greenLayer, { autoAlpha: 0 });

      const glowProxy = { blur: 5, alpha: 0.16 };
      const syncGlow = () => {
        centerDot.style.filter = `drop-shadow(0 0 ${glowProxy.blur}px rgba(0, 201, 111, ${glowProxy.alpha}))`;
      };
      syncGlow();

      /** Um "beat" de arremesso: antecipação (comprime + recua) → lançamento (cresce, acelera,
       *  comprime, é absorvido) → energia percorre a linha → núcleo reage → linha retrai. */
      function throwBeat(
        tl: gsap.core.Timeline,
        id: ConceptId,
        t0: number,
        opts: { anticipation: number; travel: number; corePeak: number; glowPeak: number; amp: number }
      ) {
        const n = nodeById[id];
        const away = { x: (n.x - center.x) * 0.05, y: (n.y - center.y) * 0.05 };
        const anticipEnd = t0 + opts.anticipation;

        // Antecipação: comprime e recua ligeiramente na direção oposta ao centro.
        tl.to(label[id], { scale: 0.96, duration: opts.anticipation * 0.4, ease: "power1.out" }, t0).to(
          label[id],
          {
            scale: 1.1 + opts.amp,
            x: `+=${away.x}`,
            y: `+=${away.y}`,
            duration: opts.anticipation * 0.6,
            ease: "power1.out",
          },
          t0 + opts.anticipation * 0.4
        );

        // Lançamento: acelera forte, cresce, comprime, é absorvido pelo núcleo.
        const travelStart = anticipEnd;
        tl.to(
          label[id],
          {
            keyframes: [
              { x: n.dx * 0.32, y: n.dy * 0.32, scale: 1.18 + opts.amp, duration: opts.travel * 0.32, ease: "power2.in" },
              { x: n.dx * 0.68, y: n.dy * 0.68, scale: 0.88, duration: opts.travel * 0.25, ease: "power1.in" },
              { x: n.dx * 0.9, y: n.dy * 0.9, scale: 0.5, duration: opts.travel * 0.2, ease: "power1.in" },
              { x: n.dx, y: n.dy, scale: 0.14, opacity: 0, duration: opts.travel * 0.23, ease: "power1.in" },
            ],
          },
          travelStart
        );

        // A energia percorre a linha enquanto a palavra viaja. O comet já chegou ao fim do seu
        // trajeto no Pulso 1 (dashoffset em -dashLen) — precisa voltar ao início antes de
        // percorrer de novo, senão este tween anima de -dashLen para -dashLen (sem efeito).
        const idx = CONCEPTS.findIndex(c => c.id === id);
        tl.set(pulse[id], { strokeDashoffset: lineLengths[idx] + pulseDashLens[idx] }, travelStart)
          .to(pulse[id], { opacity: 1, duration: 0.05 }, travelStart)
          .to(pulse[id], { strokeDashoffset: -pulseDashLens[idx], duration: opts.travel * 0.7, ease: "none" }, travelStart)
          .to(pulse[id], { opacity: 0, duration: 0.08 }, travelStart + opts.travel * 0.72);

        // Núcleo recebe a energia no instante da absorção.
        const arrival = travelStart + opts.travel;
        tl.to(centerDot, { scale: opts.corePeak, duration: 0.08, ease: EASE.out }, arrival - 0.03)
          .to(centerDot, { scale: 1, duration: 0.14, ease: EASE.inOut }, arrival + 0.05)
          .to(glowProxy, { blur: 6 + opts.glowPeak, alpha: 0.16 + opts.glowPeak * 0.026, duration: 0.1, onUpdate: syncGlow }, arrival - 0.03)
          .to(glowProxy, { blur: 6, alpha: 0.2, duration: 0.16, onUpdate: syncGlow }, arrival + 0.12);

        // A linha consumida retrai — não some de uma vez.
        tl.to(line[id], { strokeDashoffset: lineLengths[CONCEPTS.findIndex(c => c.id === id)], duration: 0.16, ease: EASE.inOut }, arrival + 0.02).to(
          node[id],
          { opacity: 0, duration: 0.14 },
          arrival + 0.02
        );
      }

      const tl = gsap.timeline({ defaults: { ease: EASE.out }, onComplete: finish });
      onTimelineReady?.(tl);

      // 0.00–0.30 — estrutura aparece: labels, nós, linhas (mudas) e núcleo em repouso.
      tl.to(labelEls, { opacity: 1, x: 0, y: 0, duration: 0.26, stagger: 0.02 }, 0)
        .to(nodeEls, { opacity: 0.75, duration: 0.24 }, 0.03)
        .to(centerHalo, { opacity: 0.12, duration: 0.24 }, 0.04)
        .to(centerDot, { opacity: 1, scale: 1, duration: 0.24 }, 0.04)
        .to(lineEls, { strokeDashoffset: 0, duration: 0.22, ease: EASE.inOut, stagger: 0.02 }, 0.02)

        // 0.30–0.70 — PULSO 1: o sistema acorda. As 3 linhas acendem e a energia converge;
        // os labels reagem discretamente; o núcleo dá seu primeiro sinal de vida.
        .to(lineEls, { stroke: LINE_ACTIVE, attr: { "stroke-width": lineWidthActive }, duration: 0.16 }, 0.3)
        .to(pulseEls, { opacity: 1, duration: 0.05 }, 0.34)
        .to(pulseEls, { strokeDashoffset: (i: number) => -pulseDashLens[i], duration: 0.24, ease: "none", stagger: 0.03 }, 0.34)
        .to(pulseEls, { opacity: 0, duration: 0.08 }, 0.56)
        .to(labelEls, { scale: 1.05, duration: 0.16, ease: EASE.out }, 0.42)
        // Termina exatamente em 0.70 — não pode sobrepor o scale que a antecipação do
        // Pulso 2 começa a controlar no mesmo instante nos mesmos elementos.
        .to(labelEls, { scale: 1, opacity: 0.9, duration: 0.12, ease: EASE.inOut }, 0.58)
        .to(centerDot, { scale: 1.1, duration: 0.09, ease: EASE.out }, 0.46)
        .to(centerDot, { scale: 1, duration: 0.14, ease: EASE.inOut }, 0.55)
        .to(glowProxy, { blur: 8, alpha: 0.26, duration: 0.12, onUpdate: syncGlow }, 0.46)
        .to(glowProxy, { blur: 5, alpha: 0.18, duration: 0.16, onUpdate: syncGlow }, 0.6);

      // 0.70–1.30 — PULSO 2: MARKETING e OPERAÇÃO são arremessados e absorvidos juntos.
      // Chamadas diretas (não ".add()") — throwBeat escreve tweens na timeline agora, na
      // construção; ".add()" agendaria isso para tocar depois, durante o playback.
      throwBeat(tl, "marketing", 0.7, { anticipation: 0.14, travel: 0.42, corePeak: 1.24, glowPeak: 6.5, amp: 0 });
      throwBeat(tl, "operacao", 0.7, { anticipation: 0.14, travel: 0.42, corePeak: 1.24, glowPeak: 6.5, amp: 0 });

      // 1.30–1.48 — micro pausa: só RESULTADO e o núcleo continuam visíveis.
      // 1.48–1.90 — PULSO 3: RESULTADO, com um pouco mais de amplitude/peso.
      throwBeat(tl, "resultado", 1.48, { anticipation: 0.13, travel: 0.29, corePeak: 1.42, glowPeak: 9, amp: 0.03 });

      tl
        // 1.90–2.05 — silêncio visual: só o ponto central sobre o fundo.
        .to(glowProxy, { blur: 5, alpha: 0.2, duration: 0.15, onUpdate: syncGlow }, 1.9)

        // 2.05–2.42 — expansão verde: a green layer assume a posição/tamanho exatos do
        // centerDot e cresce até a diagonal da viewport — nunca parece um objeto novo.
        .set(greenLayer, { autoAlpha: 1 }, 2.04)
        .set(centerDot, { autoAlpha: 0 }, 2.05)
        .set(centerHalo, { autoAlpha: 0 }, 2.05)
        .to(radiusProxy, { r: diagonal, duration: 0.37, ease: "power4.inOut", onUpdate: syncClip }, 2.05)

        // 2.50–2.82 — o painel inteiro sobe revelando o Hero (já montado por baixo).
        .to(root, { yPercent: -100, duration: 0.32, ease: "power3.inOut" }, 2.5);
    }, root);

    return () => {
      ctx.revert();
      clearTimeout(safetyTimeoutId);
      // Se o componente for desmontado sem passar por finish() (hot-reload, o pai
      // remover o preloader por algum outro motivo), o site nunca pode ficar preso.
      releaseSiteRoot();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, center.x, center.y, diagonal]);

  // Depois que a timeline termina, desmonta o preloader por completo — nada de overlay
  // invisível, listeners ou timelines antigas sobrando na página.
  if (!active || finished) return null;

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label="Carregando BSX Marketing"
      style={{
        position: "fixed",
        inset: 0,
        // O maior z-index já usado no projeto é 30 (client/src/index.css) — 100 garante
        // folga sobre Header, Hero e qualquer overlay atual ou futuro da Landing.
        zIndex: 100,
        background: "var(--surface-base)",
        overflow: "hidden",
      }}
    >
      {/* MARKETING/OPERAÇÃO/RESULTADO são decoração de motion, não conteúdo — a marcação
          role="status"/aria-label acima já é o que leitores de tela devem anunciar. */}
      <div ref={systemLayerRef} aria-hidden="true" style={{ position: "absolute", inset: 0 }}>
        <svg
          width={w}
          height={h}
          viewBox={`0 0 ${w} ${h}`}
          aria-hidden="true"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        >
          <g fill="none" strokeLinecap="round">
            {nodes.map(n => (
              <path
                key={`line-${n.id}`}
                data-line-id={n.id}
                d={bentPathD(n, center, n.bend)}
                strokeWidth={lineWidthInactive}
              />
            ))}
            {nodes.map(n => (
              <path
                key={`pulse-${n.id}`}
                data-pulse-id={n.id}
                d={bentPathD(n, center, n.bend)}
                stroke={PULSE_COLOR}
                strokeWidth={pulseWidth}
                style={{ filter: "drop-shadow(0 0 6px rgba(0, 201, 111, 0.3))" }}
              />
            ))}
            {nodes.map(n => (
              <circle key={`node-${n.id}`} data-node-id={n.id} cx={n.x} cy={n.y} r={narrow ? 3 : 4} fill="#d1e6dc" />
            ))}
            <circle
              data-role="center-halo"
              cx={center.x}
              cy={center.y}
              r={narrow ? 20 : 28}
              fill={CENTER_COLOR}
            />
            <circle data-role="center-dot" cx={center.x} cy={center.y} r={narrow ? 5 : 6} fill={CENTER_COLOR} />
          </g>
        </svg>

        {nodes.map(n => (
          // Camada 1 (este div): ancora no ponto bruto (n.x, n.y), nunca tocada pelo GSAP.
          <div key={`label-${n.id}`} style={{ position: "absolute", left: n.x, top: n.y }}>
            {/* Camada 2: centralização (-50%,-50%) + deslocamento para fora do nó — estática, CSS puro. */}
            <div style={{ transform: `translate(-50%, -50%) translate(${n.textOffset.x}px, ${n.textOffset.y}px)` }}>
              {/* Camada 3: só esta camada é animada pelo GSAP (fade-in, reação do pulso 1, arremesso). */}
              <div
                data-label-id={n.id}
                style={{
                  fontFamily: '"Sora", sans-serif',
                  fontSize: narrow ? 11 : 14,
                  fontWeight: 700,
                  letterSpacing: "0.16em",
                  color: "rgba(255, 255, 255, 0.92)",
                  whiteSpace: "nowrap",
                  textTransform: "uppercase",
                }}
              >
                {n.label}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div
        ref={greenLayerRef}
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background: FILL_COLOR,
          visibility: "hidden",
        }}
      />
    </div>
  );
}
