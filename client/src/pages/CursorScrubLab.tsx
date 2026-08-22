/** Laboratório isolado /lab/cursor-scrub — NÃO integrado ao Hero nem à navegação principal.
 *  Objetivo único: validar CURSOR → VIDEO PLAYHEAD antes de qualquer decisão sobre a landing V1. */
import { useRef, useState } from "react";
import {
  CursorScrubVideo,
  type CursorScrubDebugSnapshot,
} from "@/components/media/CursorScrubVideo";

const SRC = "/assets/interactive/bsx-system-scrub.mp4";
const POSTER = "/assets/interactive/bsx-system-poster.webp";

export default function CursorScrubLab() {
  const [snapshot, setSnapshot] = useState<CursorScrubDebugSnapshot>({
    target: 0,
    current: 0,
    time: 0,
    duration: 0,
  });
  const frame = useRef(0);

  const handleDebugFrame = (next: CursorScrubDebugSnapshot) => {
    // Amostra 1 em cada 4 frames para o painel de debug — não precisa ser 60fps no React.
    frame.current += 1;
    if (frame.current % 4 !== 0) return;
    setSnapshot(next);
  };

  return (
    <main className="min-h-screen w-full bg-black text-white">
      <div className="mx-auto max-w-5xl px-6 py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-white/50">
          Experimento isolado — não integrado à landing
        </p>
        <h1 className="mt-2 text-2xl font-semibold">CURSOR SCRUB LAB</h1>
        <p className="mt-2 text-sm text-white/70">
          Mova o cursor horizontalmente sobre a imagem.
        </p>

        <div className="mt-8 aspect-video w-full overflow-hidden rounded-lg border border-white/10 bg-white/5">
          <CursorScrubVideo
            src={SRC}
            poster={POSTER}
            axis="horizontal"
            reverse={false}
            smoothing={0.18}
            tracking="component"
            className="h-full w-full"
            onDebugFrame={handleDebugFrame}
          />
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 rounded-lg border border-white/10 bg-white/5 p-4 font-mono text-sm sm:grid-cols-4">
          <div>
            <div className="text-white/50">Target</div>
            <div>{(snapshot.target * 100).toFixed(0)}%</div>
          </div>
          <div>
            <div className="text-white/50">Current</div>
            <div>{(snapshot.current * 100).toFixed(0)}%</div>
          </div>
          <div>
            <div className="text-white/50">Time</div>
            <div>{snapshot.time.toFixed(2)}s</div>
          </div>
          <div>
            <div className="text-white/50">Duration</div>
            <div>{snapshot.duration.toFixed(2)}s</div>
          </div>
        </div>

        <p className="mt-6 text-xs text-white/40">
          cursor esquerda → início do vídeo (fragmentado) · cursor direita →
          final do vídeo (integrado)
        </p>
      </div>
    </main>
  );
}
