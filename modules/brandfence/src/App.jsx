// src/App.jsx
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Navbar from "./components/Navbar";
import Login from './pages/Login';
// import ThreatIntelligence from './pages/ThreatIntelligence';
// import Campaigns from './pages/Campaigns';
// import Reports from './pages/Reports';
// import Reference from './pages/Reference';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {/* <Navbar /> */}
        {/* <nav className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
              <h1 className="text-xl font-bold text-gray-900">Home</h1>
              <ul className="flex space-x-8 text-sm font-medium">
                {[
                  { to: '/dashboard', label: 'Dashboard' },
                  { to: '/threat-intelligence', label: 'Threat Intelligence' },
                  { to: '/campaigns', label: 'Campaigns' },
                  { to: '/reports', label: 'Reports' },
                  { to: '/reference', label: 'Reference' },
                ].map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        isActive
                          ? 'text-blue-600 border-b-2 border-blue-600 pb-1'
                          : 'text-gray-700 hover:text-blue-600 transition'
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
          <Route path="/brandfence/dashboard" element={<Dashboard />} />
          {/* <Route path="/brandfence/threat-intelligence" element={<ThreatIntelligence />} />
          <Route path="/campaigns" element={<Campaigns />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/reference" element={<Reference />} /> */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;