import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/Home";
import About from "@/pages/About";
import CategoryPage from "@/pages/CategoryPage";
import Testimonials from "@/pages/Testimonials";
import TermsAndPrivacy from "@/pages/TermsAndPrivacy";
import { MotionConfig } from "framer-motion";
import Checkout from "@/pages/Checkout";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/sobre-nosotros" component={About} />
      <Route path="/testimonios" component={Testimonials} />
      <Route path="/terminos-y-privacidad" component={TermsAndPrivacy} />
      <Route path="/finalizar-compra" component={Checkout} />
      {/* Route for individual categories */}
      <Route path="/baterias">
        <CategoryPage params={{ slug: 'baterias' }} />
      </Route>
      <Route path="/lubricantes">
        <CategoryPage params={{ slug: 'lubricantes' }} />
      </Route>
      <Route path="/llantas">
        <CategoryPage params={{ slug: 'llantas' }} />
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <MotionConfig reducedMotion="user">
          <Router />
        </MotionConfig>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
