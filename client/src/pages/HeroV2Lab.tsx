/** Checkpoint /lab/hero-v2 — reproduz o primeiro viewport da landing (Header + Hero)
 *  fora da rota "/", útil para revisão isolada. Reutiliza a MESMA implementação de
 *  produção (client/src/components/hero/HeroV2.tsx), só variando o tracking para
 *  não misturar cliques de teste com o funil real. Não linkado na navegação principal. */
import { SiteHeader } from "@/components/layout/SiteHeader";
import { HeroV2 } from "@/components/hero/HeroV2";

export default function HeroV2Lab() {
  return (
    <div className="site-shell">
      <SiteHeader />
      <main>
        <HeroV2 variant="lab" />
      </main>
    </div>
  );
}
