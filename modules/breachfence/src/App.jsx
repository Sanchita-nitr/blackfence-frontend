import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from "./pages/Dashboard/Dashboard";
import ThreatIntelligence from "./pages/ThreatIntelligence/ThreatIntelligence";
import Login from './pages/Login';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        {/* <Navbar /> */}
        <Routes>
          <Route path="/breachfence/dashboard" element={<Dashboard />}/>
          <Route path="/" element={<Login />}/>
          <Route path="/breachfence/threat-intelligence" element={<ThreatIntelligence />}/>
          {/* <Route path="/events" element={<div>Events Page</div>} />
          <Route path="/groups" element={<div>Groups Page</div>} /> */}
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;