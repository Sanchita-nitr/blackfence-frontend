import { Routes, Route, NavLink } from "react-router-dom";
import Dashboard from "./pages/Dashboard/Dashboard";
// import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import ThreatIntelligence from "./pages/ThreatIntelligence/ThreatIntelligence";
// import Campaigns from "./pages/Campaigns";
// import Reports from "./pages/Reports";
// import Reference from "./pages/Reference";

export default function Brandfence() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* <Navbar /> */}

      {/* Example nav (optional) */}
      {/* <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <h1 className="text-xl font-bold text-gray-900">Brandfence</h1>
            <ul className="flex space-x-8 text-sm font-medium">
              {[
                { to: "/brandfence/dashboard", label: "Dashboard" },
                { to: "/brandfence/threat-intelligence", label: "Threat Intelligence" },
                { to: "/brandfence/campaigns", label: "Campaigns" },
                { to: "/brandfence/reports", label: "Reports" },
                { to: "/brandfence/reference", label: "Reference" },
              ].map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      isActive
                        ? "text-blue-600 border-b-2 border-blue-600 pb-1"
                        : "text-gray-700 hover:text-blue-600 transition"
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav> */}

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="threat-intelligence" element={<ThreatIntelligence />} />
        {/* <Route path="campaigns" element={<Campaigns />} /> */}
        {/* <Route path="reports" element={<Reports />} /> */}
        {/* <Route path="reference" element={<Reference />} /> */}
      </Routes>
    </div>
  );
}
