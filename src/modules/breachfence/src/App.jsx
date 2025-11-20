// import { Routes, Route } from 'react-router-dom';
// import Dashboard from './pages/Dashboard/Dashboard';
// import Login from './pages/Login';
// import ThreatIntelligence from './pages/ThreatIntelligence/ThreatIntelligence';
// import { useLocation } from 'react-router-dom';
// export default function Brandfence() {
//   const location = useLocation();

//  const hideNavbar = location.pathname === "/";

//   return (
//     <div className="min-h-screen bg-gray-50 font-[Inter]">
//        {!hideNavbar && (
//         <div className="fixed top-0 left-0 z-50 w-full bg-white shadow-md">
//           <Navbar />
//         </div>
//       )}

//       {/* ✅ Add padding to prevent content from hiding under navbar */}
//       <div className={!hideNavbar ? "pt-16" : ""}>
//         <Routes>
//           <Route path="/" element={<Login />} />
//           <Route path="dashboard" element={<Dashboard />} />
//           <Route path="threat-intelligence" element={<ThreatIntelligence />} />
//         </Routes>
//       </div>
//     </div>
//   );
// }


import { Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard/Dashboard';
import ThreatIntelligence from './pages/ThreatIntelligence/ThreatIntelligence';

export default function Breachfence() {
  return (
    <Routes>
      {/* Default route → redirect to dashboard */}
      <Route index element={<Navigate to="dashboard" replace />} />

      <Route path="dashboard" element={<Dashboard />} />
      <Route path="threat-intelligence" element={<ThreatIntelligence />} />
    </Routes>
  );
}
