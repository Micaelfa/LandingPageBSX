/** Design reference: Corporate editorial dark — keep the application theme aligned with the BSX black-green landing page. */
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import CursorScrubLab from "./pages/CursorScrubLab";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      {/* Experimento isolado — não linkado no Header/Footer. Ver client/src/pages/CursorScrubLab.tsx */}
      <Route path="/lab/cursor-scrub" component={CursorScrubLab} />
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
