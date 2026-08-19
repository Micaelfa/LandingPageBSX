/** Corporate editorial dark: composed page shell; visual layout stays in its section modules and global stylesheet. */
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ClassicHero } from "@/components/hero/ClassicHero";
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
    <div className="site-shell">
      <SiteHeader />
      <main>
        <ClassicHero />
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
  );
}
