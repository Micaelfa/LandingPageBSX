/** Laboratório isolado: vídeo cujo playhead segue a posição do cursor (ou o scroll, no mobile).
 *  Não usado em nenhuma seção da landing V1 — ver client/src/pages/CursorScrubLab.tsx. */
import {
  useEffect,
  useImperativeHandle,
  useRef,
  forwardRef,
  type RefObject,
} from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { useIsMobile } from "@/hooks/useMobile";

export type CursorScrubDebugSnapshot = {
  target: number;
  current: number;
  time: number;
  duration: number;
};

export type CursorScrubVideoProps = {
  src: string;
  poster?: string;
  axis?: "horizontal" | "vertical";
  reverse?: boolean;
  smoothing?: number;
  tracking?: "component" | "viewport";
  className?: string;
  /** Chamado a cada frame do loop rAF — só para debug/telemetria; não deve disparar re-render. */
  onDebugFrame?: (snapshot: CursorScrubDebugSnapshot) => void;
};

export type CursorScrubVideoHandle = {
  videoRef: RefObject<HTMLVideoElement | null>;
};

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

export const CursorScrubVideo = forwardRef<
  CursorScrubVideoHandle,
  CursorScrubVideoProps
>(function CursorScrubVideo(
  {
    src,
    poster,
    axis = "horizontal",
    reverse = false,
    smoothing = 0.22,
    tracking = "component",
    className,
    onDebugFrame,
  },
  forwardedRef
) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isMobile = useIsMobile();

  useImperativeHandle(forwardedRef, () => ({ videoRef }), []);

  // Callback isolado da lifecycle do loop: se ficasse na dependency array do
  // efeito abaixo, cada atualização de estado do painel de debug recriaria a
  // closure, reiniciaria o efeito e zeraria targetProgress/currentProgress.
  const onDebugFrameRef = useRef(onDebugFrame);
  useEffect(() => {
    onDebugFrameRef.current = onDebugFrame;
  }, [onDebugFrame]);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    if (prefersReducedMotion()) return;

    const targetProgress = { current: 0 };
    const currentProgress = { current: 0 };
    const duration = { current: 0 };
    const ready = { current: false };
    let rafId = 0;

    const onLoadedMetadata = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        duration.current = video.duration;
        ready.current = true;
      }
    };
    if (video.readyState >= 1) onLoadedMetadata();
    video.addEventListener("loadedmetadata", onLoadedMetadata);

    // Evita flash preto: o poster permanece visível por baixo até o vídeo ter
    // um frame decodificável de verdade (readyState >= HAVE_CURRENT_DATA),
    // só então ele recebe um fade-in limpo por cima.
    const onLoadedData = () => {
      video.classList.remove("opacity-0");
      video.classList.add("opacity-100");
    };
    if (video.readyState >= 2) onLoadedData();
    video.addEventListener("loadeddata", onLoadedData);

    const setProgressFromPointer = (clientX: number, clientY: number) => {
      const bounds =
        tracking === "viewport"
          ? { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight }
          : container.getBoundingClientRect();

      let progress =
        axis === "horizontal"
          ? (clientX - bounds.left) / bounds.width
          : (clientY - bounds.top) / bounds.height;

      progress = clamp01(progress);
      if (reverse) progress = 1 - progress;
      targetProgress.current = progress;
    };

    const loop = () => {
      currentProgress.current +=
        (targetProgress.current - currentProgress.current) * smoothing;

      if (ready.current && duration.current > 0) {
        const nextTime = currentProgress.current * duration.current;
        if (Number.isFinite(nextTime)) {
          video.currentTime = nextTime;
        }
      }

      onDebugFrameRef.current?.({
        target: targetProgress.current,
        current: currentProgress.current,
        time: video.currentTime,
        duration: duration.current,
      });

      rafId = window.requestAnimationFrame(loop);
    };
    rafId = window.requestAnimationFrame(loop);

    if (isMobile) {
      let ticking = false;
      const onScroll = () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(() => {
          const bounds = container.getBoundingClientRect();
          const vh = window.innerHeight;
          const progress = clamp01(1 - (bounds.top + bounds.height) / (vh + bounds.height));
          targetProgress.current = reverse ? 1 - progress : progress;
          ticking = false;
        });
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
      return () => {
        window.cancelAnimationFrame(rafId);
        window.removeEventListener("scroll", onScroll);
        video.removeEventListener("loadedmetadata", onLoadedMetadata);
        video.removeEventListener("loadeddata", onLoadedData);
      };
    }

    const target = tracking === "viewport" ? window : container;
    const onPointerMove = (event: PointerEvent) => {
      setProgressFromPointer(event.clientX, event.clientY);
    };
    target.addEventListener("pointermove", onPointerMove as EventListener, {
      passive: true,
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      target.removeEventListener("pointermove", onPointerMove as EventListener);
      video.removeEventListener("loadedmetadata", onLoadedMetadata);
      video.removeEventListener("loadeddata", onLoadedData);
    };
  }, [axis, reverse, smoothing, tracking, isMobile]);

  const reduceMotion =
    typeof window !== "undefined" && prefersReducedMotion();

  return (
    <div ref={containerRef} className={className}>
      {/* Wrapper interno sempre relative — independe do position que o
          className do consumidor aplicar ao container externo. */}
      <div style={{ position: "relative", width: "100%", height: "100%" }}>
        {reduceMotion ? (
          // eslint-disable-next-line jsx-a11y/img-redundant-alt
          <img
            src={poster}
            alt="Prévia estática do vídeo (reduced motion)"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <>
            {poster && (
              <img
                src={poster}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover"
              />
            )}
            <video
              ref={videoRef}
              src={src}
              poster={poster}
              muted
              playsInline
              preload="auto"
              controls={false}
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700"
            />
          </>
        )}
      </div>
    </div>
  );
});
