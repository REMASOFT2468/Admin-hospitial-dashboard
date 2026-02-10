// src/App.jsx
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import TabNavigation from "./components/TabNavigation";

// Pages
import AdminDashboard from "./pages/AdminDashboard";
import ConsultationManagement from "./pages/ConsultationManagement";
import ContentManagement from "./pages/ContentManagement";
import PatientManagement from "./pages/PatientManagement";
import PharmacyManagement from "./pages/PharmacyManagement";
import ReportsAnalytics from "./pages/ReportsAnalytics";
import RolesPermissions from "./pages/RolesPermissions";

export default function App() {
  return (
    <Router>
      <div className="flex min-h-screen">
        {/* Sidebar / Bottom Tabs */}
        <TabNavigation />

        {/* Main content */}
        <main className="flex-1 bg-gray-50 p-4 md:ml-64">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />

            <Route path="/dashboard" element={<AdminDashboard />} />
            <Route path="/consultations" element={<ConsultationManagement />} />
            <Route path="/content" element={<ContentManagement />} />
            <Route path="/patients" element={<PatientManagement />} />
            <Route path="/pharmacy" element={<PharmacyManagement />} />
            <Route path="/reports" element={<ReportsAnalytics />} />
            <Route path="/roles" element={<RolesPermissions />} />

            <Route
              path="*"
              element={<h1 className="text-2xl font-bold">Page Not Found</h1>}
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
