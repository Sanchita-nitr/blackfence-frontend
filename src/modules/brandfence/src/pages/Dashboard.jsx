// src/pages/Dashboard.jsx
import React, { useState } from 'react';
import { Grip, RotateCcw } from 'lucide-react';
import CriticalThreatSummary from '../components/DashboardComponents/CriticalThreatSummary'
import AIPenalInsight from '../components/DashboardComponents/AIPenalInsights';
import ActionCenterPanel from '../components/DashboardComponents/ActionCenter';
import ThreatVolumePanel from '../components/DashboardComponents/ThreatVolume';
import ThreatLandscapePie from '../components/DashboardComponents/ThreatLandscape';
import SourceCriticalThreats from '../components/DashboardComponents/SourceCriticalThreats';
import Navbar from "../../../../core/components/Navbar";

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

const Dashboard = () => {
  const defaultLayout = [
    { 
      id: 'row1', 
      type: 'group',
      components: [
        { id: 'critical', component: CriticalThreatSummary, width: '33.33%' },
        { id: 'ai', component: AIPenalInsight, width: '33.33%' },
        { id: 'action', component: ActionCenterPanel, width: '33.33%' }
      ]
    },
    { 
      id: 'row2', 
      type: 'group',
      components: [
        { id: 'threatVolume', component: ThreatVolumePanel, width: '68%' },
        { id: 'pie', component: ThreatLandscapePie, width: '32%' }
      ]
    },
    { id: 'threats', component: SourceCriticalThreats },
  ];

  const [layout, setLayout] = useState(defaultLayout);
  const [draggedItem, setDraggedItem] = useState(null);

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
    if (draggedItem === targetId) return;

    const newLayout = [...layout];
    const draggedIndex = newLayout.findIndex(item => item.id === draggedItem);
    const targetIndex = newLayout.findIndex(item => item.id === targetId);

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
              <div 
                key={subItem.id} 
                style={{ width: subItem.width || 'auto' }}
              >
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

  return (
    <div className="w-full mx-auto">
      {/* <Navbar /> */}
      <div className="max-w-8xl mx-[50px]">
        {/* Header with title and reset button */}
        <div className="flex justify-between items-center pt-6">
          <h1 className="text-2xl font-bold text-gray-900">Threats Overview</h1>
          <button
            onClick={handleResetLayout}
            className="flex items-center gap-2 px-4 py-2 bg-blue-400 hover:bg-blue-500 text-white rounded-lg transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Reset Layout
          </button>
        </div>

        {/* Render all layout items */}
        {layout.map((item, index) => (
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
  );
};

export default Dashboard;