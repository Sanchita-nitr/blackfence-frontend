import { Routes, Route, useLocation } from "react-router-dom";
import Dashboard from "./pages/Dashboard/Dashboard";
import Navbar from "../../../core/components/Navbar";
import Login from "./pages/Login";
import ThreatIntelligence from "./pages/ThreatIntelligence/ThreatIntelligence";

export default function Brandfence() {
  const location = useLocation();

  // ✅ Hide Navbar on the login route (/brandfence or /brandfence/)
  const hideNavbar =
    location.pathname === "/brandfence" || location.pathname === "/brandfence/";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ✅ Fixed Navbar (hidden on login page) */}
      {!hideNavbar && (
        <div className="fixed top-0 left-0 w-full z-50 bg-white shadow-md">
          <Navbar />
        </div>
      )}

      {/* ✅ Add padding to prevent content from hiding under navbar */}
      <div className={!hideNavbar ? "pt-16" : ""}>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="threat-intelligence" element={<ThreatIntelligence />} />
        </Routes>
      </div>
    </div>
  );
}
