/** Interpanco style note — a light paper theme supports the Patina Modernism storefront. */
import { useEffect } from "react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { LocaleProvider } from "./contexts/LocaleContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import Admin from "./pages/Admin";
import Contact from "@/pages/Contact";
import PartsFinder from "@/pages/PartsFinder";
import ScooterSelector from "@/pages/ScooterSelector";
import Wheelchairs from "@/pages/Wheelchairs";
import Privacy from "@/pages/Privacy";
import VisitorTracker from "@/components/VisitorTracker";
import AnalyticsPrivacyFooter from "@/components/AnalyticsPrivacyFooter";
import AnalyticsConsentBanner from "@/components/AnalyticsConsentBanner";
import { Head } from "./components/Head";
import type { SeoLocale } from "@shared/seo";
function Router() {
  const [location] = useLocation();

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const targetId = decodeURIComponent(hash.slice(1));
      const frame = window.requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView();
      });
      return () => window.cancelAnimationFrame(frame);
    }

    window.scrollTo(0, 0);
  }, [location]);

  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/wheelchairs" component={Wheelchairs} />
      <Route path="/products/:slug" component={ProductDetail} />
      <Route path="/ma-trottinette" component={ScooterSelector} />
      <Route path="/trouver-mes-pieces/:slug" component={PartsFinder} />
      <Route path="/trouver-mes-pieces" component={PartsFinder} />
      <Route path="/contact" component={Contact} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/admin" component={Admin} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App({ initialLocale = "en" }: { initialLocale?: SeoLocale }) {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <LocaleProvider initialLocale={initialLocale}>
          <TooltipProvider>
            <Head />
            <Toaster />
            <Router />
            <VisitorTracker />
            <AnalyticsPrivacyFooter />
            <AnalyticsConsentBanner />
          </TooltipProvider>
        </LocaleProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
