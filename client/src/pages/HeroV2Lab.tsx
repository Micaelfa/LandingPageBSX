/** Laboratório isolado /lab/hero-v2 — simula apenas o primeiro viewport da landing
 *  (Header + Hero) para validar o Cursor Scrub como entrada da BSX. NÃO integrado
 *  à rota "/" nem à navegação principal. Ver client/src/components/hero/HeroV2Experimental.tsx. */
import { SiteHeader } from "@/components/layout/SiteHeader";
import { HeroV2Experimental } from "@/components/hero/HeroV2Experimental";

export default function HeroV2Lab() {
  return (
    <div className="site-shell">
      <SiteHeader />
      <main>
        <HeroV2Experimental />
      </main>
    </div>
  );
}
