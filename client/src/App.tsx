/** Design reference: Corporate editorial dark — keep the application theme aligned with the BSX black-green landing page. */
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import CursorScrubLab from "./pages/CursorScrubLab";
import HeroV2Lab from "./pages/HeroV2Lab";
import PreloaderLab from "./pages/PreloaderLab";
import PreloaderSystemLab from "./pages/PreloaderSystemLab";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      {/* Experimentos isolados — não linkados no Header/Footer. */}
      <Route path="/lab/cursor-scrub" component={CursorScrubLab} />
      <Route path="/lab/hero-v2" component={HeroV2Lab} />
      <Route path="/lab/preloader" component={PreloaderLab} />
      {/* Ferramenta de QA do preloader de produção (BrandPreloaderSystem) — replay/scrub só
          fazem sentido em desenvolvimento; em build de produção a rota nem é registrada. */}
      {import.meta.env.DEV && <Route path="/lab/preloader-system" component={PreloaderSystemLab} />}
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
