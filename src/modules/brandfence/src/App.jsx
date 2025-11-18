import { Routes, Route, useLocation } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import ThreatIntelligence from "./pages/ThreatIntelligence/ThreatIntelligence";
import Takedown from "./pages/Takedowns/Takedowns";
import Reports from "./pages/Reports/Reports";
import Navbar from "../../../core/components/Navbar";

export default function Brandfence() {
  const location = useLocation();

  // ✅ Hide Navbar only on the root (login) page
  const hideNavbar = location.pathname === "/";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ✅ Fixed Navbar */}
      {!hideNavbar && (
        <div className="fixed top-0 left-0 w-full z-50 bg-white shadow-md">
          <Navbar />
        </div>
      )}

      {/* ✅ Add top padding so content doesn’t hide behind navbar */}
      <div className={!hideNavbar ? "pt-16" : ""}>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="threat-intelligence" element={<ThreatIntelligence />} />
          <Route path="takedowns" element={<Takedown />} />
          <Route path="reports" element={<Reports />} />
        </Routes>
      </div>
    </div>
  );
}
