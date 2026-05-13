import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MotherProfile from "./pages/mother/Profile";
import MotherGroups from "./pages/mother/Groups";
import MotherGroupDetail from "./pages/mother/GroupDetail";
import MotherApplications from "./pages/mother/Applications";
import MotherApplicationDetail from "./pages/mother/ApplicationDetail";
import LeaderDashboard from "./pages/leader/Dashboard";
import LeaderGroupManagement from "./pages/leader/GroupManagement";
import LeaderApplications from "./pages/leader/Applications";
import LeaderApplicationDetail from "./pages/leader/ApplicationDetail";
import LeaderRoster from "./pages/leader/Roster";
import AdminDashboard from "./pages/admin/Dashboard";
import AdminMothers from "./pages/admin/Mothers";
import AdminGroups from "./pages/admin/Groups";
import AdminLeaders from "./pages/admin/Leaders";
import AdminApplications from "./pages/admin/Applications";
import AdminReports from "./pages/admin/Reports";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

function ProtectedRoute({ children, allowedRoles }: { children: React.ReactNode; allowedRoles: string[] }) {
  const { user, isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/" />;
  if (!allowedRoles.includes(user?.role || '')) return <Navigate to="/" />;
  return <>{children}</>;
}

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Index />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    
    {/* Mother Routes */}
    <Route path="/mother/profile" element={<ProtectedRoute allowedRoles={['mother']}><MotherProfile /></ProtectedRoute>} />
    <Route path="/mother/groups" element={<ProtectedRoute allowedRoles={['mother']}><MotherGroups /></ProtectedRoute>} />
    <Route path="/mother/groups/:id" element={<ProtectedRoute allowedRoles={['mother']}><MotherGroupDetail /></ProtectedRoute>} />
    <Route path="/mother/applications" element={<ProtectedRoute allowedRoles={['mother']}><MotherApplications /></ProtectedRoute>} />
    <Route path="/mother/applications/:id" element={<ProtectedRoute allowedRoles={['mother']}><MotherApplicationDetail /></ProtectedRoute>} />
    
    {/* Leader Routes */}
    <Route path="/leader/dashboard" element={<ProtectedRoute allowedRoles={['leader']}><LeaderDashboard /></ProtectedRoute>} />
    <Route path="/leader/group" element={<ProtectedRoute allowedRoles={['leader']}><LeaderGroupManagement /></ProtectedRoute>} />
    <Route path="/leader/applications" element={<ProtectedRoute allowedRoles={['leader']}><LeaderApplications /></ProtectedRoute>} />
    <Route path="/leader/applications/:id" element={<ProtectedRoute allowedRoles={['leader']}><LeaderApplicationDetail /></ProtectedRoute>} />
    <Route path="/leader/roster" element={<ProtectedRoute allowedRoles={['leader']}><LeaderRoster /></ProtectedRoute>} />
    
    {/* Admin Routes */}
    <Route path="/admin/dashboard" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>} />
    <Route path="/admin/mothers" element={<ProtectedRoute allowedRoles={['admin']}><AdminMothers /></ProtectedRoute>} />
    <Route path="/admin/groups" element={<ProtectedRoute allowedRoles={['admin']}><AdminGroups /></ProtectedRoute>} />
    <Route path="/admin/leaders" element={<ProtectedRoute allowedRoles={['admin']}><AdminLeaders /></ProtectedRoute>} />
    <Route path="/admin/applications" element={<ProtectedRoute allowedRoles={['admin']}><AdminApplications /></ProtectedRoute>} />
    <Route path="/admin/reports" element={<ProtectedRoute allowedRoles={['admin']}><AdminReports /></ProtectedRoute>} />
    
    <Route path="*" element={<NotFound />} />
  </Routes>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;