import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppLayout } from "./components/layout/AppLayout";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/auth/Login";
import Transfer from "./pages/Transfer";
import Deposit from "./pages/Deposit";
import Withdraw from "./pages/Withdraw";
import History from "./pages/History";
import Profile from "./pages/Profile";
import Notifications from "./pages/Notifications";
import Wallet from "./pages/Wallet";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      retry: 1,
    },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Auth routes */}
          <Route path="/auth/login" element={
            <AppLayout requireAuth={false}>
              <Login />
            </AppLayout>
          } />
          
          {/* Protected routes */}
          <Route path="/" element={
            <AppLayout>
              <Dashboard />
            </AppLayout>
          } />
          
          <Route path="/transfer" element={
            <AppLayout>
              <Transfer />
            </AppLayout>
          } />
          
          <Route path="/deposit" element={
            <AppLayout>
              <Deposit />
            </AppLayout>
          } />
          
          <Route path="/withdraw" element={
            <AppLayout>
              <Withdraw />
            </AppLayout>
          } />
          
          <Route path="/wallet" element={
            <AppLayout>
              <Wallet />
            </AppLayout>
          } />
          
          <Route path="/history" element={
            <AppLayout>
              <History />
            </AppLayout>
          } />
          
          <Route path="/profile" element={
            <AppLayout>
              <Profile />
            </AppLayout>
          } />
          
          <Route path="/notifications" element={
            <AppLayout>
              <Notifications />
            </AppLayout>
          } />
          
          {/* Catch-all route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
