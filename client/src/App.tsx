import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import Auth from "@/pages/Auth";
import Dashboard from "@/pages/Dashboard";
import SystemHealth from "@/pages/SystemHealth";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Auth}/>
      <Route path="/dashboard" component={Dashboard}/>
      <Route path="/detection" component={Dashboard}/>
      <Route path="/analytics" component={Dashboard}/>
      <Route path="/map" component={Dashboard}/>
      <Route path="/reports" component={Dashboard}/>
      <Route path="/health" component={SystemHealth}/>
      <Route path="/settings" component={Dashboard}/>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
