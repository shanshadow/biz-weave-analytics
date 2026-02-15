import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import DashboardLayout from "./components/DashboardLayout";
import KpiOverview from "./pages/KpiOverview";
import SalesPerformance from "./pages/SalesPerformance";
import CustomerSegments from "./pages/CustomerSegments";
import TrendsForecasting from "./pages/TrendsForecasting";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<DashboardLayout />}>
            <Route path="/" element={<KpiOverview />} />
            <Route path="/sales" element={<SalesPerformance />} />
            <Route path="/customers" element={<CustomerSegments />} />
            <Route path="/trends" element={<TrendsForecasting />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
