import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import Auth from "@/pages/Auth";
import Dashboard from "@/pages/Dashboard";
import SystemHealth from "@/pages/SystemHealth";
import LiveDetection from "@/pages/LiveDetection";
import Analytics from "@/pages/Analytics";
import MapViewPage from "@/pages/MapViewPage";
import Reports from "@/pages/Reports";
import Settings from "@/pages/Settings";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Auth}/>
      <Route path="/dashboard" component={Dashboard}/>
      <Route path="/detection" component={LiveDetection}/>
      <Route path="/analytics" component={Analytics}/>
      <Route path="/map" component={MapViewPage}/>
      <Route path="/reports" component={Reports}/>
      <Route path="/health" component={SystemHealth}/>
      <Route path="/settings" component={Settings}/>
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
