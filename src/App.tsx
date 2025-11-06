import { Toaster } from "@/components/ui/sonner";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Index from "./pages/Index";
import Login from "./pages/Login";
import PatientAppointments from "./pages/patient/PatientAppointments";
import DoctorQueue from "./pages/doctor/DoctorQueue";
import DoctorAppointments from "./pages/doctor/DoctorAppointments";
import AdminPatients from "./pages/admin/AdminPatients";
import AdminDoctors from "./pages/admin/AdminDoctors";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      {/* <Toaster /> */}
      <Toaster position="bottom-right" richColors /> 
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/patient/appointments" element={<PatientAppointments />} />
          <Route path="/doctor/queue" element={<DoctorQueue />} />
          <Route path="/doctor/appointments" element={<DoctorAppointments />} />
          <Route path="/admin/patients" element={<AdminPatients />} />
          <Route path="/admin/doctors" element={<AdminDoctors />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;