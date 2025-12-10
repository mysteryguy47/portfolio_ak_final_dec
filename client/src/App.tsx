import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Portfolio from "@/pages/Portfolio";
import NotFound from "@/pages/not-found";
import CustomCursor from "@/components/CustomCursor";
import { ThemeProvider } from "@/components/ThemeProvider";
import ThemeToggle from "@/components/ThemeToggle";
import { SoundEffectsProvider } from "@/hooks/useSoundEffects";
import SoundToggle from "@/components/SoundToggle";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Portfolio} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="dark">
        <SoundEffectsProvider>
          <TooltipProvider>
            <CustomCursor />
            <ThemeToggle />
            <SoundToggle />
            <Toaster />
            <Router />
          </TooltipProvider>
        </SoundEffectsProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
