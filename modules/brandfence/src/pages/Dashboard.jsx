// src/pages/Dashboard.jsx
import React, { useState } from 'react';
import { Grip } from 'lucide-react';
import CriticalThreatSummary from '../components/CriticalThreatSummary';
import AIPenalInsight from '../components/AIPenalInsights';
import BrandSentiment from '../components/BrandSentiment';
import ThreatLandscapePie from '../components/ThreatLandscapePie';
import ThreatOverTimeLine from '../components/ThreatOverTimeLine';
import SourceCriticalThreats from '../components/SourceCriticalThreats';
import ReportsEvidence from '../components/ReportsEvidence';
import Navbar from "../components/Navbar";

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
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
        <Grip className="w-5 h-5 text-gray-400" />
      </div>
      {children}
    </div>
  );
};

const Dashboard = () => {
  const [layout, setLayout] = useState([
    { id: 'critical', component: CriticalThreatSummary },
    { id: 'ai', component: AIPenalInsight },
    { id: 'sentiment', component: BrandSentiment },
    { id: 'pie', component: ThreatLandscapePie },
    { id: 'line', component: ThreatOverTimeLine },
    { id: 'threats', component: SourceCriticalThreats },
    { id: 'reports', component: ReportsEvidence },
  ]);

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

  const renderComponent = (item) => {
    const Component = item.component;
    return <Component key={item.id} />;
  };

  return (
    <div className="w-full mx-auto">
      <Navbar />
      <div className="max-w-8xl mx-[50px]">

        {/* First row - 3 columns */}
        <div className="flex flex-col md:flex-row gap-6 mb-6">
          {layout.slice(0, 3).map((item) => (
            <div key={item.id} className="flex-1">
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

        {/* Second row - Full width (Threat Landscape Pie) */}
        <div className="mb-6">
          <DraggableCard
            id={layout[3].id}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >
            {renderComponent(layout[3])}
          </DraggableCard>
        </div>

        {/* Third row - Full width (Threats Over Time Line) */}
        <div className="mb-6">
          <DraggableCard
            id={layout[4].id}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >
            {renderComponent(layout[4])}
          </DraggableCard>
        </div>

        {/* Fourth row - 2 columns */}
        <div className="flex flex-col lg:flex-row gap-6 mb-6">
          {layout.slice(5, 6).map((item) => (
            <div key={item.id} className="flex-1">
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

        {/* Fifth row - Reports Evidence */}
        <div>
          <DraggableCard
            id={layout[6].id}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >
            {renderComponent(layout[6])}
          </DraggableCard>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
