/** Preloader de marca: fragmentos de linha soltos convergem, desenham-se (stroke-dasharray)
 *  e revelam a geometria "BSX" — só então faz crossfade para o lockup raster oficial.
 *
 *  A geometria dos fragmentos abaixo é uma RECONSTRUÇÃO DE MOTION, não a logo oficial:
 *  não existe SVG vetorial master da BSX no projeto (ver client/public/assets/README.md).
 *  Os paths foram desenhados à mão a partir de client/public/assets/brand/bsx-symbol.png
 *  (376×376, favicon oficial — usado como referência para o X) e de
 *  client/public/assets/preloader/bsx-lockup-reference.png (referência para B/S, ver o
 *  README dessa pasta sobre a proveniência não oficial desse arquivo). Serve apenas para
 *  a animação de ~1.5s deste componente — nunca usar fora daqui (não é a marca oficial).
 */
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { EASE, prefersReducedMotion } from "@/lib/motion";

type FragmentColor = "white" | "green";

type FragmentSpec = {
  id: string;
  d: string;
  color: FragmentColor;
  strokeWidth: number;
  offset: { x: number; y: number; rotate: number };
};

/** Fragmentação determinística — nada de valores aleatórios em runtime (ver brief). */
const FRAGMENTS: FragmentSpec[] = [
  // B — haste + duas curvas (monoline, não contorno preenchido)
  { id: "b-stem", d: "M50,110 L50,230", color: "white", strokeWidth: 17, offset: { x: -40, y: 26, rotate: -9 } },
  { id: "b-upper", d: "M50,113 C95,109 108,124 108,144 C108,160 95,170 52,170", color: "white", strokeWidth: 17, offset: { x: 36, y: -30, rotate: 12 } },
  { id: "b-lower", d: "M50,170 C100,170 112,186 112,198 C112,216 98,229 50,228", color: "white", strokeWidth: 17, offset: { x: -32, y: 34, rotate: -13 } },
  // S — dois ganchos que se encontram no meio
  { id: "s-upper", d: "M243,120 C218,95 185,105 185,138 C185,165 205,172 222,180", color: "white", strokeWidth: 17, offset: { x: 38, y: -26, rotate: 10 } },
  { id: "s-lower", d: "M222,180 C242,188 246,213 222,226 C202,237 175,228 170,202", color: "white", strokeWidth: 17, offset: { x: -34, y: 28, rotate: -11 } },
  // X — diagonal reta (branca)
  { id: "x-white-1", d: "M262,118 L308,168", color: "white", strokeWidth: 17, offset: { x: -46, y: -22, rotate: 15 } },
  { id: "x-white-2", d: "M308,168 L354,222", color: "white", strokeWidth: 17, offset: { x: 42, y: 24, rotate: -13 } },
  // X — swoosh verde, afina na cauda e engrossa até encontrar a diagonal branca
  { id: "x-green-tail", d: "M175,236 C192,244 210,242 222,232", color: "green", strokeWidth: 8, offset: { x: -52, y: 36, rotate: -16 } },
  { id: "x-green-mid", d: "M222,232 C250,206 275,182 300,158", color: "green", strokeWidth: 13, offset: { x: 28, y: -32, rotate: 11 } },
  { id: "x-green-top", d: "M300,158 L358,103", color: "green", strokeWidth: 17, offset: { x: 48, y: -20, rotate: -10 } },
];

const RASTER_SRC = "/assets/preloader/bsx-lockup-reference.png";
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
    // sessionStorage indisponível (modo privado etc.) — não é crítico.
  }
}

export type BrandPreloaderProps = {
  /** Chamado quando o preloader termina de sair (painel já subiu). */
  onComplete?: () => void;
  /** Lab/QA: ignora sessionStorage e sempre executa a animação. */
  forceReplay?: boolean;
  /** Lab/QA: força o branch de reduced-motion sem depender do SO. */
  reducedMotionOverride?: boolean;
  /** Lab/QA: expõe a timeline do GSAP para scrub manual (screenshots em 0/25/50/75/100%). */
  onTimelineReady?: (tl: gsap.core.Timeline) => void;
};

export function BrandPreloader({
  onComplete,
  forceReplay,
  reducedMotionOverride,
  onTimelineReady,
}: BrandPreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const fragmentLayerRef = useRef<SVGGElement>(null);
  const rasterRef = useRef<HTMLImageElement>(null);
  const [active] = useState(() => shouldRun(forceReplay));

  useLayoutEffect(() => {
    if (!active) {
      onComplete?.();
      return;
    }

    const root = rootRef.current;
    const fragmentLayer = fragmentLayerRef.current;
    const raster = rasterRef.current;
    if (!root || !fragmentLayer || !raster) return;

    const finish = () => {
      markSeen();
      onComplete?.();
    };

    const ctx = gsap.context(() => {
      const reduced = reducedMotionOverride ?? prefersReducedMotion();
      const paths = Array.from(fragmentLayer.querySelectorAll<SVGPathElement>("path"));

      if (reduced || paths.length === 0) {
        gsap.set(fragmentLayer, { autoAlpha: 0 });
        const tl = gsap.timeline({ onComplete: finish });
        onTimelineReady?.(tl);
        tl.fromTo(raster, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, ease: EASE.out })
          .to(root, { yPercent: -100, duration: 0.4, ease: EASE.inOut }, "+=0.2");
        return;
      }

      const narrow = window.innerWidth < 640;
      const offsetScale = narrow ? 0.65 : 1;
      const specById = new Map(FRAGMENTS.map(f => [f.id, f]));

      paths.forEach(path => {
        const spec = specById.get(path.dataset.fragId ?? "");
        if (!spec) return;
        const length = path.getTotalLength();
        gsap.set(path, {
          x: spec.offset.x * offsetScale,
          y: spec.offset.y * offsetScale,
          rotation: spec.offset.rotate,
          transformOrigin: "50% 50%",
          opacity: 0,
          strokeDasharray: length,
          strokeDashoffset: length,
        });
      });
      gsap.set(raster, { autoAlpha: 0 });

      const whitePaths = paths.filter(p => specById.get(p.dataset.fragId ?? "")?.color === "white");
      const greenPaths = paths.filter(p => specById.get(p.dataset.fragId ?? "")?.color === "green");

      const tl = gsap.timeline({ defaults: { ease: EASE.out }, onComplete: finish });
      onTimelineReady?.(tl);

      tl.to(paths, { opacity: 0.92, duration: 0.15, stagger: 0.012 }, 0)
        .to(whitePaths, { x: 0, y: 0, rotation: 0, duration: 0.45, stagger: 0.02 }, 0.15)
        .to(whitePaths, { strokeDashoffset: 0, duration: 0.5, ease: EASE.inOut, stagger: 0.03 }, 0.28)
        .to(greenPaths, { x: 0, y: 0, rotation: 0, duration: 0.5, stagger: 0.03 }, 0.55)
        .to(greenPaths, { strokeDashoffset: 0, duration: 0.45, ease: EASE.inOut, stagger: 0.03 }, 0.62)
        .to(fragmentLayer, { autoAlpha: 0, duration: 0.17, ease: EASE.inOut }, 1.15)
        .to(raster, { autoAlpha: 1, duration: 0.17, ease: EASE.inOut }, 1.15)
        .to(root, { yPercent: -100, duration: 0.32, ease: EASE.inOut }, 1.4);
    }, root);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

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
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div style={{ position: "relative", width: "min(46vw, 300px)", aspectRatio: "1 / 1" }}>
        <svg
          viewBox="0 0 400 400"
          width="100%"
          height="100%"
          aria-hidden="true"
          style={{ position: "absolute", inset: 0, overflow: "visible" }}
        >
          <g ref={fragmentLayerRef} fill="none" strokeLinecap="round" strokeLinejoin="round">
            {FRAGMENTS.map(f => (
              <path
                key={f.id}
                data-frag-id={f.id}
                d={f.d}
                stroke={f.color === "white" ? "#FFFFFF" : "var(--bsx-green)"}
                strokeWidth={f.strokeWidth}
                style={
                  f.color === "green"
                    ? { filter: "drop-shadow(0 0 5px rgba(0, 201, 111, 0.35))" }
                    : undefined
                }
              />
            ))}
          </g>
        </svg>
        <img
          ref={rasterRef}
          src={RASTER_SRC}
          alt="BSX Marketing"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "contain",
            opacity: 0,
          }}
        />
      </div>
    </div>
  );
}
