// src/pages/Dashboard.jsx
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Grip, RotateCcw, ChevronDown, Loader2 } from 'lucide-react';
import CriticalThreatSummary from '../components/DashboardComponents/CriticalThreatSummary';
import AIPenalInsight from '../components/DashboardComponents/AIPenalInsights';
import ActionCenterPanel from '../components/DashboardComponents/ActionCenter';
import ThreatVolumePanel from '../components/DashboardComponents/ThreatVolume';
import ThreatLandscapePie from '../components/DashboardComponents/ThreatLandscape';
import SourceCriticalThreats from '../components/DashboardComponents/SourceCriticalThreats';
import Navbar from '../../../../core/components/Navbar';
import { brandfenceReportApi } from '../../../../Store/Brandfence/API/DashboardSlice';

// Draggable component wrapper
const DraggableCard = ({ children, id, onDragStart, onDragOver, onDrop }) => {
  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, id)}
      onDragOver={onDragOver}
      onDrop={(e) => onDrop(e, id)}
      className="relative group cursor-move"
    >
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10 overflow-y-auto">
        <Grip className="w-4 h-4 text-gray-800" />
      </div>
      {children}
    </div>
  );
};

const PERIODS = [
  { key: 'today', label: 'Today' },
  { key: 'this_week', label: 'This week' },
  { key: 'last_week', label: 'Last week' },
  { key: 'this_month', label: 'This month' },
  { key: 'last_month', label: 'Last month' },
  { key: 'three_months', label: 'Three months' },
];

const Dashboard = () => {
  const dispatch = useDispatch();

  const defaultLayout = [
    {
      id: 'row1',
      type: 'group',
      components: [
        { id: 'critical', component: CriticalThreatSummary, width: '33.33%' },
        { id: 'ai', component: AIPenalInsight, width: '33.33%' },
        { id: 'action', component: ActionCenterPanel, width: '33.33%' },
      ],
    },
    {
      id: 'row2',
      type: 'group',
      components: [
        { id: 'threatVolume', component: ThreatVolumePanel, width: '68%' },
        { id: 'pie', component: ThreatLandscapePie, width: '32%' },
      ],
    },
    { id: 'threats', component: SourceCriticalThreats },
  ];

  const [layout, setLayout] = useState(defaultLayout);
  const [draggedItem, setDraggedItem] = useState(null);

  const [reportMenuOpen, setReportMenuOpen] = useState(false);
  const [reportLoading, setReportLoading] = useState(false);
  const [reportError, setReportError] = useState(null);
  const [lastReportPeriod, setLastReportPeriod] = useState(null);

  const handleDragStart = (e, id) => {
    setDraggedItem(id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, targetId) => {
    e.preventDefault();
    if (!draggedItem || draggedItem === targetId) {
      setDraggedItem(null);
      return;
    }

    const newLayout = [...layout];
    const draggedIndex = newLayout.findIndex((item) => item.id === draggedItem);
    const targetIndex = newLayout.findIndex((item) => item.id === targetId);

    if (draggedIndex === -1 || targetIndex === -1) {
      setDraggedItem(null);
      return;
    }

    const [removed] = newLayout.splice(draggedIndex, 1);
    newLayout.splice(targetIndex, 0, removed);

    setLayout(newLayout);
    setDraggedItem(null);
  };

  const handleResetLayout = () => {
    setLayout([...defaultLayout]);
  };

  const renderComponent = (item) => {
    if (item.type === 'group') {
      return (
        <div className="flex flex-col md:flex-row gap-6">
          {item.components.map((subItem) => {
            const Component = subItem.component;
            return (
              <div key={subItem.id} style={{ width: subItem.width || 'auto' }}>
                <Component />
              </div>
            );
          })}
        </div>
      );
    }
    const Component = item.component;
    return <Component key={item.id} />;
  };

  const requestReport = async (periodKey) => {
    setReportError(null);
    setReportLoading(true);
    setReportMenuOpen(false);
    setLastReportPeriod(periodKey);

    try {
      const resp = await dispatch(
        brandfenceReportApi({ period: periodKey })
      ).unwrap();

      const url = resp?.data?.gcp_download_url;

      if (!url) throw new Error("No download URL from API");

      const a = document.createElement("a");
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

    } catch (err) {
      setReportError(err?.message || "Failed to generate report.");
    } finally {
      setReportLoading(false);
    }
  };

  return (
    <div className="w-full mx-auto">
      <div className="max-w-8xl mx-[50px]">

        {/* HEADER */}
        <div className="flex justify-between items-center pt-6">

          <h1 className="text-2xl font-bold text-gray-900">Threats Overview</h1>

          <div className="flex items-center gap-4">

            {/* RESET LAYOUT BUTTON */}
            <button
              onClick={handleResetLayout}
              className="flex items-center gap-2 px-4 py-2 bg-blue-400 hover:bg-blue-500 text-white rounded-lg transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Reset Layout
            </button>

            {/* REPORT BUTTON (now after Reset Layout) */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setReportMenuOpen((s) => !s)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-400 hover:bg-blue-500 text-white rounded-lg transition-colors"
              >
                Report
                <ChevronDown className="w-4 h-4" />
              </button>

              {reportMenuOpen && (
                <div className="absolute right-0 mt-2 w-44 bg-white border rounded-md shadow-lg z-50">
                  <ul>
                    {PERIODS.map((p) => (
                      <li key={p.key}>
                        <button
                          className="w-full text-left px-3 py-2 hover:bg-gray-50"
                          onClick={() => requestReport(p.key)}
                          disabled={reportLoading}
                        >
                          {p.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* STATUS MESSAGE */}
        <div className="mt-3">
          {reportLoading && (
            <div className="inline-flex items-center gap-2 text-sm text-gray-700">
              <Loader2 className="w-4 h-4 animate-spin" />
              Generating report...
            </div>
          )}

          {reportError && (
            <div className="mt-2 text-sm text-red-600">
              Report error: {reportError}
            </div>
          )}
        </div>

        {/* LAYOUT */}
        <div className="">
          {layout.map((item) => (
            <div key={item.id} className="mb-6">
              <DraggableCard
                id={item.id}
                onDragStart={handleDragStart}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
              >
                {renderComponent(item)}
              </DraggableCard>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
