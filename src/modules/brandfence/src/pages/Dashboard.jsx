// src/pages/Dashboard.jsx
import React, { useState } from 'react';
import { Grip, RotateCcw } from 'lucide-react';
import CriticalThreatSummary from '../components/DashboardComponents/CriticalThreatSummary';
import AIPenalInsight from '../components/DashboardComponents/AIPenalInsights';
import ActionCenterPanel from '../components/DashboardComponents/ActionCenter';
import ThreatVolumePanel from '../components/DashboardComponents/ThreatVolume';
import ThreatLandscapePie from '../components/DashboardComponents/ThreatLandscape';
import SourceCriticalThreats from '../components/DashboardComponents/SourceCriticalThreats';
import Navbar from "../../../../core/components/Navbar";

// Welcome Popup Component
const WelcomePopup = ({ name, onClose }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
      <div className="bg-white rounded-xl p-8 w-96 text-center shadow-lg">
        {/* Icon */}
        <div className="flex justify-center mb-4">
          <div className="bg-blue-100 rounded-full p-4">
            <svg width="37" height="37" viewBox="0 0 37 37" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.6836 26.3163C10.2327 25.8653 9.50426 25.8653 9.05332 26.3163L1.6302 33.7394C1.17926 34.1903 1.17926 34.9188 1.6302 35.3697C1.86145 35.6009 2.15051 35.705 2.45113 35.705C2.75176 35.705 3.04082 35.5894 3.27207 35.3697L10.6836 27.9581C11.1346 27.5072 11.1346 26.7788 10.6836 26.3278V26.3163Z" fill="#0D3671"/>
<path d="M11.8978 29.1722L7.20344 33.8666C6.7525 34.3175 6.7525 35.0459 7.20344 35.4969C7.43469 35.7281 7.72375 35.8322 8.02438 35.8322C8.325 35.8322 8.61406 35.7166 8.84531 35.4969L13.5397 30.8025C13.9906 30.3516 13.9906 29.6231 13.5397 29.1722C13.0888 28.7213 12.3603 28.7213 11.9094 29.1722H11.8978Z" fill="#0D3671"/>
<path d="M2.31246 30.132C2.61309 30.132 2.90215 30.0164 3.1334 29.7967L7.82777 25.1023C8.27871 24.6514 8.27871 23.923 7.82777 23.472C7.37684 23.0211 6.6484 23.0211 6.19746 23.472L1.49152 28.1548C1.04059 28.6058 1.04059 29.3342 1.49152 29.7851C1.72277 30.0164 2.01184 30.1205 2.31246 30.1205V30.132Z" fill="#0D3671"/>
<path d="M35.7975 2.23168C35.7397 1.68824 35.3119 1.24886 34.7569 1.19105C34.5719 1.17949 15.4822 -0.497075 8.53315 19.5639C8.38284 19.9801 8.49846 20.4426 8.81065 20.7548L16.2222 28.1664C16.4419 28.386 16.7425 28.5017 17.0432 28.5017C17.1703 28.5017 17.2975 28.4785 17.4247 28.4439C37.4857 21.5064 35.8207 2.42824 35.7975 2.23168ZM17.3553 26.0273L10.9728 19.6448C16.65 4.31292 29.8197 3.37636 33.5544 3.44574C33.6122 7.19199 32.6872 20.3385 17.3669 26.0157L17.3553 26.0273Z" fill="#0D3671"/>
<path d="M21.2402 18.3036L18.7427 18.2573L18.6965 15.7598C18.6965 15.1239 18.1068 14.5804 17.5171 14.6267C16.8812 14.6267 16.3724 15.1586 16.384 15.8061L16.4418 19.4251C16.4418 20.0495 16.9505 20.5467 17.5749 20.5582L21.194 20.6161H21.2171C21.8415 20.6161 22.3618 20.1073 22.3734 19.4829C22.3734 18.847 21.8762 18.3151 21.2402 18.3036Z" fill="#7BA1D4"/>
<path d="M28.4781 7.37697L24.8591 7.31915H24.8359C24.2116 7.31915 23.6913 7.8279 23.6797 8.45228C23.6797 9.08822 24.1769 9.62009 24.8128 9.63165L27.3103 9.6779L27.3566 12.1754C27.3566 12.8113 27.8884 13.3085 28.5128 13.3085H28.5359C29.1719 13.3085 29.6806 12.7767 29.6691 12.1292L29.6113 8.51009C29.6113 7.88572 29.1025 7.38853 28.4781 7.37697Z" fill="#7BA1D4"/>
<path d="M21.7842 9.71253C21.4489 9.16909 20.7435 8.99565 20.2001 9.33097C19.6567 9.66628 19.4832 10.3716 19.8185 10.915L24.2817 18.2225C24.5014 18.581 24.8829 18.7775 25.2645 18.7775C25.4726 18.7775 25.6807 18.7197 25.8657 18.6041C26.4092 18.2688 26.5826 17.5635 26.2473 17.02L21.7842 9.71253Z" fill="#7BA1D4"/>
<path d="M28.4436 25.3564L28.3395 25.0211C25.7148 27.2295 22.3964 29.1836 18.1992 30.6404C18.1298 30.6636 18.0489 30.6751 17.9795 30.6982L18.6154 34.8723C18.6848 35.2886 18.9739 35.647 19.367 35.7857C19.4942 35.832 19.6214 35.8551 19.7601 35.8551C20.0376 35.8551 20.3151 35.7511 20.5348 35.5661L27.3451 29.4842C28.4898 28.4551 28.9292 26.8479 28.4551 25.3795L28.4436 25.3564Z" fill="#7BA1D4"/>
<path d="M7.53882 9.66616L1.44539 16.4765C1.16789 16.7887 1.07539 17.2396 1.21414 17.6327C1.35289 18.0374 1.71132 18.3265 2.12757 18.3843L6.29007 19.0202C6.3132 18.9508 6.32476 18.8699 6.34789 18.8005C7.80476 14.6033 9.75882 11.2849 11.9557 8.66022L11.6204 8.55616C10.1519 8.0821 8.54476 8.52147 7.5157 9.66616H7.53882Z" fill="#7BA1D4"/>
</svg>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-xl font-bold mb-2">Welcome {name}!</h2>

        {/* Description */}
        <p className="text-gray-500 mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
          tempor incididunt ut l
        </p>

        {/* Button */}
        <button
          onClick={onClose}
          className="bg-blue-600 text-white py-2 px-6 rounded-lg hover:bg-blue-700 transition"
        >
          Get Started
        </button>
      </div>
    </div>
  );
};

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
  const [showWelcome, setShowWelcome] = useState(true); // Show popup initially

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
      {/* Welcome Popup */}
      {showWelcome && <WelcomePopup name="Sivu" onClose={() => setShowWelcome(false)} />}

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
