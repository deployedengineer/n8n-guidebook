import { Switch, Route, Router as WouterRouter } from "wouter";
import { useHashLocation } from "@/hooks/use-hash-location";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import N8nGuidebook from "@/pages/n8n-guidebook";

function AppRouter() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/n8n-guidebook" component={N8nGuidebook} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <WouterRouter hook={useHashLocation}>
          <AppRouter />
        </WouterRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
