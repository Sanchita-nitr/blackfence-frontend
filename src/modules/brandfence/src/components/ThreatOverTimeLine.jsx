// src/components/ThreatDashboard.jsx
import React from "react";
import ThreatVolumePanel from "./ThreatVolume";
import ActionCenterPanel from "./ActionCenter";

const ThreatDashboard = () => {
  return (
    <div className="bg-gray-50 font-sans">
      <div className="grid grid-cols-12 gap-6">
        {/* LEFT PANEL - Threat Volume Over Time */}
        <div className="col-span-12 lg:col-span-8">
          <ThreatVolumePanel />
        </div>

        {/* RIGHT PANEL - Action Center */}
        <div className="col-span-12 lg:col-span-4">
          <ActionCenterPanel />
        </div>
      </div>
    </div>
  );
};

export default ThreatDashboard;