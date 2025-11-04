import { useState, useRef, useEffect } from "react";
import { Grip, Info, AlertCircle, ChevronDown, X } from "lucide-react";
import { PieChart, Pie, Cell } from "recharts";
import GlobalLeakSummary from "../../components/GlobalLeakSummary";
import LeakedRecordsBreakdown from "../../components/LeakRecordsBreakdown";
import LeakSourceDistribution from "../../components/LeakSourceDistribution";
import TrendOverTime from "../../components/TrendOverTime";
import DataExposureTable from "../../components/DataExposureTable";
import MalwareLeakInsights from "../../components/MalwareLeakInsights";
import RegionMap from "../../components/RegionMap";
import RecentDataLeaks from "../../components/RecentDataLeaks";
import AIRecommendations from "../../components/AIRecommendations";
import Navbar from "../../../../../core/components/Navbar";

function Dashboard() {
  // Error state
  const [errors, setErrors] = useState([]);

  // Row layout state for all rows including top 3
  const [rowLayout, setRowLayout] = useState([
    { id: "top-three-row", type: "top-three" },
    { id: "trend-row", type: "single" },
    { id: "data-malware-row", type: "double" },
    { id: "recent-ai-row", type: "double" },
  ]);

  const [draggedRow, setDraggedRow] = useState(null);

  // Error handler function using useRef to prevent duplicates
  const errorCacheRef = useRef(new Set());

  const handleError = (errorInfo) => {
    if (!errorInfo) {
      // Clear errors when null is passed
      setErrors([]);
      errorCacheRef.current.clear();
      return;
    }

    // Create unique key for error
    const errorKey = `${errorInfo.component}-${errorInfo.message}`;

    // Check if this exact error was already added
    if (errorCacheRef.current.has(errorKey)) {
      return;
    }

    // Add to cache
    errorCacheRef.current.add(errorKey);

    // Add new error with unique ID
    const newError = {
      ...errorInfo,
      id: Date.now() + Math.random(), // More unique ID
    };

    setErrors((prev) => [...prev, newError]);

    // Auto-dismiss after 10 seconds and remove from cache
    setTimeout(() => {
      dismissError(newError.id);
      errorCacheRef.current.delete(errorKey);
    }, 10000);
  };

  const dismissError = (errorId) => {
    setErrors((prev) => prev.filter((err) => err.id !== errorId));
  };

  // Row drag handlers
  const handleRowDragStart = (e, id) => {
    setDraggedRow(id);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleRowDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleRowDrop = (e, dropTargetId) => {
    e.preventDefault();

    if (draggedRow === dropTargetId) return;

    const newLayout = [...rowLayout];
    const draggedIndex = newLayout.findIndex((item) => item.id === draggedRow);
    const targetIndex = newLayout.findIndex((item) => item.id === dropTargetId);

    // Swap the items
    [newLayout[draggedIndex], newLayout[targetIndex]] = [
      newLayout[targetIndex],
      newLayout[draggedIndex],
    ];

    setRowLayout(newLayout);
    setDraggedRow(null);
  };

  const handleReset = () => {
    setRowLayout([
      { id: "top-three-row", type: "top-three" },
      { id: "trend-row", type: "single" },
      { id: "data-malware-row", type: "double" },
      { id: "recent-ai-row", type: "double" },
    ]);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-inter">
      {/* <Navbar /> */}
      <div className="p-6 mx-[35px] bg-gray-50 min-h-screen">
        {/* Error notifications - Fixed at top */}
        {errors.length > 0 && (
          <div className="fixed top-4 right-4 z-50 space-y-2 max-w-md">
            {errors.map((error) => (
              <div
                key={error.id}
                className="bg-red-50 border border-red-200 rounded-lg shadow-lg p-4 animate-slide-in"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 flex-1">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-red-800 text-sm">
                        Error in {error.component}
                      </h3>
                      <p className="text-sm text-red-600 mt-1 break-words">
                        {error.message}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => dismissError(error.id)}
                    className="text-red-400 hover:text-red-600 transition-colors flex-shrink-0"
                    aria-label="Dismiss error"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mb-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">Leak Summary</h1>
          <button
            onClick={handleReset}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
          >
            Reset Layout
          </button>
        </div>

        {/* All rows - Draggable */}
        {rowLayout.map(({ id, type }) => {
          if (id === "top-three-row") {
            return (
              <div
                key={id}
                draggable
                onDragStart={(e) => handleRowDragStart(e, id)}
                onDragOver={handleRowDragOver}
                onDrop={(e) => handleRowDrop(e, id)}
                className="
    relative group cursor-move
    grid gap-4 mb-8
    grid-cols-1 sm:grid-cols-2 lg:grid-cols-[30%_28%_40%]
  "
              >
                {/* Drag handle icon (shows on hover) */}
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-700 text-white p-1 rounded z-10">
                  <Grip size={12} />
                </div>

                {/* Each section */}
                <div className="h-full overflow-hidden">
                  <GlobalLeakSummary onError={handleError} />
                </div>

                <div className="h-full overflow-hidden">
                  {/* <LeakedRecordsBreakdown onError={handleError} /> */}
                </div>

                <div className="h-full overflow-hidden">
                  <LeakSourceDistribution onError={handleError} />
                </div>
              </div>
            );
          }

          if (id === "trend-row") {
            return (
              <div
                key={id}
                draggable
                onDragStart={(e) => handleRowDragStart(e, id)}
                onDragOver={handleRowDragOver}
                onDrop={(e) => handleRowDrop(e, id)}
                className="relative group cursor-move mb-6"
              >
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-700 text-white p-1 rounded z-10">
                  <Grip size={12} />
                </div>
                {/* <TrendOverTime onError={handleError} /> */}
              </div>
            );
          }

          if (id === "data-malware-row") {
            return (
              <div
                key={id}
                draggable
                onDragStart={(e) => handleRowDragStart(e, id)}
                onDragOver={handleRowDragOver}
                onDrop={(e) => handleRowDrop(e, id)}
                className="relative group cursor-move grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6"
              >
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-700 text-white p-1 rounded z-10">
                  <Grip size={12} />
                </div>
                <DataExposureTable onError={handleError} />
                <div className="space-y-6">
                  <MalwareLeakInsights onError={handleError} />
                  {/* <RegionMap onError={handleError} /> */}
                </div>
              </div>
            );
          }

          if (id === "recent-ai-row") {
            return (
              <div
                key={id}
                draggable
                onDragStart={(e) => handleRowDragStart(e, id)}
                onDragOver={handleRowDragOver}
                onDrop={(e) => handleRowDrop(e, id)}
                className="relative group cursor-move grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6 items-start "
              >
                <div className="absolute top-2 right-5 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-700 text-white p-1 rounded z-10">
                  <Grip size={12} />
                </div>
                <div className="h-[600px] overflow-y-auto">
                  <RecentDataLeaks onError={handleError} />
                </div>
                <div className="h-[600px] overflow-y-auto">
                  <AIRecommendations onError={handleError} />
                </div>
              </div>
            );
          }

          return null;
        })}

        <style jsx>{`
          @keyframes slide-in {
            from {
              transform: translateX(100%);
              opacity: 0;
            }
            to {
              transform: translateX(0);
              opacity: 1;
            }
          }
          .animate-slide-in {
            animation: slide-in 0.3s ease-out;
          }
        `}</style>
      </div>
    </div>
  );
}

export default Dashboard;
