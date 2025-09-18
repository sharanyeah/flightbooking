import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/Home";
import FlightBooking from "@/pages/FlightBooking";
import FlightPayment from "@/pages/FlightPayment";
import FlightConfirmation from "@/pages/FlightConfirmation";
import FlightResults from "@/pages/FlightResults";
import HotelBooking from "@/pages/HotelBooking";
import HotelPayment from "@/pages/HotelPayment";
import ActivityBooking from "@/pages/ActivityBooking";
import ActivityPayment from "@/pages/ActivityPayment";
import CarRental from "@/pages/CarRental";
import CarPayment from "@/pages/CarPayment";
import TechnicalDocumentation from "@/pages/TechnicalDocumentation";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/flight/results" component={FlightResults} />
      <Route path="/flight/:id/payment" component={FlightPayment} />
      <Route path="/flight/:id/confirm" component={FlightConfirmation} />
      <Route path="/flight/:id" component={FlightBooking} />
      <Route path="/hotel/:id/payment" component={HotelPayment} />
      <Route path="/hotel/:id" component={HotelBooking} />
      <Route path="/activity/:id/payment" component={ActivityPayment} />
      <Route path="/activity/:id" component={ActivityBooking} />
      <Route path="/car/:id/payment" component={CarPayment} />
      <Route path="/car/:id" component={CarRental} />
      <Route path="/docs" component={TechnicalDocumentation} />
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
