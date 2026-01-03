import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import ClientsPage from "./pages/Clients";
import LandingPage from "./pages/LandingPage";
import AnalyticsPage from "./pages/Analytics";
import SettingsPage from "./pages/Settings";
import { SettingsProvider } from "./contexts/SettingsContext";
import { Toaster } from "@/components/ui/sonner";

function App() {
  return (
    <SettingsProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route
            path="/dashboard"
            element={
              <DashboardLayout>
                <Dashboard />
              </DashboardLayout>
            }
          />
          <Route
            path="/analytics"
            element={
              <DashboardLayout>
                <AnalyticsPage />
              </DashboardLayout>
            }
          />
          <Route
            path="/clients"
            element={
              <DashboardLayout>
                <ClientsPage />
              </DashboardLayout>
            }
          />
          <Route
            path="/settings"
            element={
              <DashboardLayout>
                <SettingsPage />
              </DashboardLayout>
            }
          />
        </Routes>
      </Router>
      <Toaster />
    </SettingsProvider>
  );
}

export default App;
