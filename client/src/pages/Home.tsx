/** Corporate editorial dark: composed page shell; visual layout stays in its section modules and global stylesheet. */
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { HeroV2 } from "@/components/hero/HeroV2";
import { BrandPreloaderSystem } from "@/components/brand/BrandPreloaderSystem";
import {
  ArchitectureSection,
  ManifestoQuote,
} from "@/components/sections/MarketingSections";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { WhySection } from "@/components/sections/WhySection";
import {
  ContactSection,
  SiteFooter,
  StorySection,
  TrustAndContentSections,
} from "@/components/sections/BusinessSections";

export default function Home() {
  useScrollReveal();
  return (
    <>
      {/* Hero já monta por baixo, com o poster disponível de imediato — o preloader é só
          um overlay que sobe por cima; nunca espera o scrub.mp4 nem remonta o Hero. */}
      <div className="site-shell">
        <SiteHeader />
        <main>
          <HeroV2 />
          <ManifestoQuote />
          <ArchitectureSection />
          <SolutionsSection />
          <WhySection />
          <StorySection />
          <TrustAndContentSections />
          <ContactSection />
        </main>
        <SiteFooter />
      </div>
      <BrandPreloaderSystem />
    </>
  );
}
