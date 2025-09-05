import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Layout } from "@/components/layout";
import Home from "@/pages/home";
import RecurringDonation from "@/pages/recurring-donation";
import SevaBooking from "@/pages/seva-booking";
import MaterialDonation from "@/pages/material-donation";
import CustomDonation from "@/pages/custom-donation";
import Receipt from "@/pages/receipt";
import NotFound from "@/pages/not-found";
import { useKeyboardShortcuts } from "@/hooks/use-keyboard-shortcuts";

function Router() {
  useKeyboardShortcuts();
  
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/recurring-donation" component={RecurringDonation} />
        <Route path="/seva-booking" component={SevaBooking} />
        <Route path="/material-donation" component={MaterialDonation} />
        <Route path="/custom-donation" component={CustomDonation} />
        <Route path="/receipt" component={Receipt} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="dark min-h-screen bg-background text-foreground">
          <Toaster />
          <Router />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
