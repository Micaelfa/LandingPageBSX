/** Laboratório isolado /lab/preloader-system — NÃO integrado ao "/" nem à navegação principal.
 *  Preloader v2 ("system convergence": MARKETING + OPERAÇÃO → RESULTADO → ponto verde → Hero),
 *  proposto depois que a reconstrução da logo em /lab/preloader foi rejeitada visualmente.
 *  Reutiliza Header + HeroV2 reais (variant="lab") por trás, como ficaria em produção. */
import { useRef, useState } from "react";
import type gsap from "gsap";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { HeroV2 } from "@/components/hero/HeroV2";
import { BrandPreloaderSystem } from "@/components/brand/BrandPreloaderSystem";

export default function PreloaderSystemLab() {
  const [replayKey, setReplayKey] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const replay = () => {
    tlRef.current = null;
    setDone(false);
    setProgress(0);
    setReplayKey(k => k + 1);
  };

  const scrubTo = (fraction: number) => {
    const tl = tlRef.current;
    if (!tl) return;
    tl.pause();
    tl.progress(fraction);
    setProgress(fraction);
  };

  return (
    <div className="site-shell">
      <SiteHeader />
      <main>
        <HeroV2 variant="lab" />
      </main>

      <BrandPreloaderSystem
        key={replayKey}
        forceReplay
        reducedMotionOverride={reducedMotion}
        onTimelineReady={tl => {
          tlRef.current = tl;
        }}
        onComplete={() => setDone(true)}
      />

      <div
        style={{
          position: "fixed",
          bottom: 16,
          left: 16,
          zIndex: 200,
          display: "flex",
          flexDirection: "column",
          gap: 8,
          padding: 12,
          borderRadius: 8,
          background: "rgba(2, 8, 6, 0.9)",
          border: "1px solid rgba(255,255,255,0.15)",
          color: "#fff",
          fontFamily: "monospace",
          fontSize: 12,
          maxWidth: 300,
        }}
      >
        <strong>PRELOADER SYSTEM LAB — não integrado ao "/"</strong>
        <div>status: {done ? "completo (Hero revelado)" : "rodando…"}</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button onClick={replay} style={btnStyle}>
            Replay
          </button>
          <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <input
              type="checkbox"
              checked={reducedMotion}
              onChange={e => {
                setReducedMotion(e.target.checked);
                replay();
              }}
            />
            reduced motion
          </label>
        </div>
        <div>
          <div>scrub (pausa a timeline p/ screenshot):</div>
          <div style={{ display: "flex", gap: 6, marginTop: 4, flexWrap: "wrap" }}>
            {[0, 0.05, 0.11, 0.15, 0.25, 0.35, 0.45, 0.52, 0.6, 0.67, 0.73, 0.86, 1].map(f => (
              <button key={f} onClick={() => scrubTo(f)} style={btnStyle}>
                {Math.round(f * 100)}%
              </button>
            ))}
          </div>
          <div>progress: {(progress * 100).toFixed(0)}%</div>
        </div>
        <div style={{ opacity: 0.6 }}>?preloader=1 força execução fora do lab</div>
      </div>
    </div>
  );
}

const btnStyle: React.CSSProperties = {
  padding: "4px 8px",
  borderRadius: 4,
  border: "1px solid rgba(255,255,255,0.25)",
  background: "rgba(255,255,255,0.08)",
  color: "#fff",
  cursor: "pointer",
  fontFamily: "monospace",
  fontSize: 12,
};
