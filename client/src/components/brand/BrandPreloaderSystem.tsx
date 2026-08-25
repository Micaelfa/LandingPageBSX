/** Preloader v2 — "system convergence": MARKETING + OPERAÇÃO + RESULTADO se conectam a um
 *  ponto central, um pulso de energia percorre as três linhas, o sistema inteiro dá lugar a
 *  um único ponto verde, esse ponto expande (clip-path circle) até cobrir a viewport, e essa
 *  camada verde sobe revelando o Hero. Não usa logo — é uma assinatura de motion baseada na
 *  tese da BSX (marketing + operação → resultado), não uma equação literal na tela.
 *
 *  Substitui conceitualmente o preloader de line-fragments (client/src/components/brand/
 *  BrandPreloader.tsx, ainda em /lab/preloader) que foi rejeitado visualmente. Os dois
 *  componentes ficam lado a lado no lab até a aprovação final — nenhum dos dois está
 *  integrado a "/".
 */
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { EASE, prefersReducedMotion } from "@/lib/motion";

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
    if (new URLSearchParams(window.location.search).get("preloader") === "1") return true;
    return sessionStorage.getItem(SESSION_KEY) !== "1";
  } catch {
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
    return {
      ...c,
      x: center.x + (rawX - center.x) * blend,
      y: center.y + (rawY - center.y) * blend,
    };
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
  const { w, h } = useViewportSize();
  const { center, nodes, diagonal, narrow } = computeGeometry(w, h);
  const centerRadius = narrow ? 5 : 6;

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

    const finish = () => {
      document.body.style.overflow = previousOverflow;
      markSeen();
      onComplete?.();
    };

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
      lineEls.forEach((el, i) => {
        gsap.set(el, { strokeDasharray: lineLengths[i], strokeDashoffset: lineLengths[i], stroke: LINE_INACTIVE });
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
        gsap.set(el, { opacity: 0, x: spec?.introOffset.x ?? 0, y: spec?.introOffset.y ?? 0 });
      });
      gsap.set(nodeEls, { opacity: 0 });
      gsap.set(centerDot, { opacity: 0, scale: 0.6, transformOrigin: "50% 50%" });
      gsap.set(centerHalo, { opacity: 0 });
      // A green layer fica oculta e do tamanho exato do ponto central até o instante da
      // expansão — assim ela assume o lugar do centerDot sem nenhum "salto" visual.
      radiusProxy.r = centerRadius;
      syncClip();
      gsap.set(greenLayer, { autoAlpha: 0 });

      const marketing = lineEls[0];
      const operacao = lineEls[1];
      const resultado = lineEls[2];

      const tl = gsap.timeline({ defaults: { ease: EASE.out }, onComplete: finish });
      onTimelineReady?.(tl);

      tl.to(labelEls, { opacity: 1, x: 0, y: 0, duration: 0.35, stagger: 0.03 }, 0)
        .to(nodeEls, { opacity: 0.75, duration: 0.3 }, 0.04)
        .to(centerHalo, { opacity: 0.15, duration: 0.3 }, 0.05)
        .to(centerDot, { opacity: 1, scale: 1, duration: 0.3 }, 0.05)
        .to([marketing, operacao], { strokeDashoffset: 0, duration: 0.42, ease: EASE.inOut, stagger: 0.04 }, 0.15)
        .to(resultado, { strokeDashoffset: 0, duration: 0.36, ease: EASE.inOut }, 0.35)
        .to([marketing, operacao], { stroke: LINE_ACTIVE, duration: 0.2 }, 0.52)
        .to(resultado, { stroke: LINE_ACTIVE, duration: 0.18 }, 0.68)
        .to(pulseEls, { opacity: 1, duration: 0.06 }, 0.82)
        .to(
          pulseEls,
          { strokeDashoffset: (i: number) => -pulseDashLens[i], duration: 0.22, ease: "none", stagger: 0.05 },
          0.82
        )
        .to(pulseEls, { opacity: 0, duration: 0.1 }, 1.0)
        .to(centerDot, { scale: 1.25, duration: 0.09, ease: EASE.out }, 1.0)
        .to(centerHalo, { opacity: 0.32, duration: 0.12 }, 1.0)
        .to(centerDot, { scale: 1, duration: 0.13, ease: EASE.inOut }, 1.09)
        .to(
          [...labelEls, ...nodeEls, ...lineEls, centerHalo],
          { opacity: 0, duration: 0.16, ease: EASE.inOut },
          1.08
        )
        // A green layer assume exatamente a posição/tamanho do centerDot (mesmo raio, mesmo
        // centro) no instante em que a expansão começa — o SVG dot some por baixo sem transição.
        .set(greenLayer, { autoAlpha: 1 }, 1.27)
        .set(centerDot, { autoAlpha: 0 }, 1.28)
        .to(radiusProxy, { r: diagonal, duration: 0.32, ease: "power4.inOut", onUpdate: syncClip }, 1.28)
        .to(root, { yPercent: -100, duration: 0.3, ease: "power3.inOut" }, 1.66);
    }, root);

    return () => {
      ctx.revert();
      document.body.style.overflow = previousOverflow;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, center.x, center.y, diagonal]);

  if (!active) return null;

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label="Carregando BSX Marketing"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        background: "var(--surface-base)",
        overflow: "hidden",
      }}
    >
      <div ref={systemLayerRef} style={{ position: "absolute", inset: 0 }}>
        <svg
          width={w}
          height={h}
          viewBox={`0 0 ${w} ${h}`}
          aria-hidden="true"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        >
          <g fill="none" strokeLinecap="round">
            {nodes.map(n => (
              <path key={`line-${n.id}`} data-line-id={n.id} d={bentPathD(n, center, n.bend)} strokeWidth={1.25} />
            ))}
            {nodes.map(n => (
              <path
                key={`pulse-${n.id}`}
                data-pulse-id={n.id}
                d={bentPathD(n, center, n.bend)}
                stroke={PULSE_COLOR}
                strokeWidth={2}
                style={{ filter: "drop-shadow(0 0 6px rgba(0, 201, 111, 0.35))" }}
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
            <circle
              data-role="center-dot"
              cx={center.x}
              cy={center.y}
              r={narrow ? 5 : 6}
              fill={CENTER_COLOR}
              style={{ filter: "drop-shadow(0 0 6px rgba(0, 201, 111, 0.45))" }}
            />
          </g>
        </svg>

        {nodes.map(n => (
          // Camada 1 (este div): ancora no ponto bruto (n.x, n.y), nunca tocada pelo GSAP.
          <div key={`label-${n.id}`} style={{ position: "absolute", left: n.x, top: n.y }}>
            {/* Camada 2: centralização (-50%,-50%) + deslocamento para fora do nó — estática, CSS puro. */}
            <div style={{ transform: `translate(-50%, -50%) translate(${n.textOffset.x}px, ${n.textOffset.y}px)` }}>
              {/* Camada 3: só esta camada é animada pelo GSAP (opacity + x/y do fade-in de entrada). */}
              <div
                data-label-id={n.id}
                style={{
                  fontFamily: '"Sora", sans-serif',
                  fontSize: narrow ? 11 : 14,
                  fontWeight: 600,
                  letterSpacing: "0.14em",
                  color: "rgba(255, 255, 255, 0.88)",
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
