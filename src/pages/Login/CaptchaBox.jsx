import React, { useState, useRef } from "react";

const CaptchaBox = ({ onVerified }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [verified, setVerified] = useState(false);
  const sliderRef = useRef(null);
  const targetRef = useRef(null);

  const handleMouseDown = () => {
    if (!verified) setIsDragging(true);
  };

  const handleMouseUp = () => {
    if (isDragging) {
      setIsDragging(false);
      const targetRect = targetRef.current.getBoundingClientRect();
      const sliderRect = sliderRef.current.getBoundingClientRect();
      const diff = Math.abs(targetRect.x - sliderRect.x);

      if (diff < 20) {
        setVerified(true);
        onVerified(true);
      } else {
        setDragX(0);
        onVerified(false);
      }
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging && !verified) {
      const container = e.currentTarget.getBoundingClientRect();
      let newX = e.clientX - container.x - 25; // center of the box
      if (newX < 0) newX = 0;
      if (newX > container.width - 50) newX = container.width - 50;
      setDragX(newX);
    }
  };

  const handleReset = () => {
    setDragX(0);
    setVerified(false);
    onVerified(false);
  };

  return (
    <div
      className="relative w-[469px] h-[180px] bg-[#141432] rounded-2xl overflow-hidden p-4 shadow-lg select-none justify-center items-center"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* Background Map Image */}
      <div className="absolute inset-0 ml-5 bg-[url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80')] bg-cover opacity-30"></div>

      {/* Target Box */}
      <div
        ref={targetRef}
        className="absolute top-[45%] left-[65%] transform -translate-y-1/2 w-12 h-12 rounded-xl bg-blue-500/30 border border-blue-400 justify-center"
      >
         <p className="text-white text-lg ml-3 mt-2">🎯</p>
      </div>

      {/* Draggable Box */}
      <div
        ref={sliderRef}
        onMouseDown={handleMouseDown}
        style={{ transform: `translateX(${dragX}px)` }}
        className={`absolute top-[32%] left-5 transform -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-xl cursor-pointer ${
          verified ? "bg-green-500" : "bg-blue-500/50"
        } transition-all duration-300`}
      >
        <span className="text-md text-red-800 animate-spin">🌀</span>


      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-5 left-0 w-full px-4">
        <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${
              verified ? "bg-green-500" : "bg-blue-500"
            }`}
            style={{
              width: verified ? "100%" : `${(dragX / 419) * 100}%`,
            }}
          ></div>
        </div>
      </div>

      {/* Reset Button */}
      <button
        onClick={handleReset}
        className="absolute top-3 right-3 text-white bg-gray-800/50 hover:bg-gray-700 rounded-full p-1 transition"
      >
        ↻
      </button>

      {/* Verified Icon */}
      {verified && (
        <div className="absolute top-3 left-3 bg-green-600 text-white w-6 h-6 flex items-center justify-center rounded-full text-sm">
          ✓
        </div>
      )}
    </div>
  );
};

export default CaptchaBox;
