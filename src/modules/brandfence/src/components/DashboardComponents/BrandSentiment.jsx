// // src/components/BrandSentiment.jsx
// import React, { useState } from 'react';
// import PeriodDropdown from '../../../../core/components/PeriodDropdown';

// const BrandSentiment = () => {
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const [selectedPeriod, setSelectedPeriod] = useState('This_month');

//   return (
//     <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 h-[400px] mt-10">
//       <div className="flex justify-between items-start mb-4">
//         <div className="flex items-center gap-2">
//           <h2 className="text-base font-semibold text-gray-900">Brand Sentiment</h2>
//           <div className="w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs">
//             i
//           </div>
//         </div>

//         {/* ONLY PeriodDropdown — clean & minimal */}
//         <PeriodDropdown
//           isOpen={dropdownOpen}
//           selectedPeriod={selectedPeriod}
//           onToggle={() => setDropdownOpen((v) => !v)}
//           onSelect={(period) => {
//             setSelectedPeriod(period);
//             setDropdownOpen(false);
//           }}
//           onClose={() => setDropdownOpen(false)}
//         />
//       </div>

//       <p className="text-sm text-gray-500 mb-4">October 8–16</p>

//       <div className="flex items-center justify-between mb-6">
//         <div className="relative w-32 h-32 flex-shrink-0">
//           <svg className="w-full h-full transform -rotate-90">
//             <circle
//               cx="64"
//               cy="64"
//               r="56"
//               stroke="#e5e7eb"
//               strokeWidth="16"
//               fill="none"
//             />
//             <circle
//               cx="64"
//               cy="64"
//               r="56"
//               stroke="#22c55e"
//               strokeWidth="16"
//               fill="none"
//               strokeDasharray="352"
//               strokeDashoffset="88" // 75% positive (23/135 * 352 ≈ 88)
//             />
//             <circle
//               cx="64"
//               cy="64"
//               r="56"
//               stroke="#eab308"
//               strokeWidth="16"
//               fill="none"
//               strokeDasharray="352"
//               strokeDashoffset="-176" // 50% neutral (67/135 * 352 ≈ 176)
//             />
//             <circle
//               cx="64"
//               cy="64"
//               r="56"
//               stroke="#ef4444"
//               strokeWidth="16"
//               fill="none"
//               strokeDasharray="352"
//               strokeDashoffset="-264" // 33% negative (45/135 * 352 ≈ 117, but layered)
//             />
//           </svg>
//           <div className="absolute inset-0 flex items-center justify-center">
//             <div className="text-center">
//               <p className="text-xs text-gray-500">Total</p>
//               <p className="text-2xl font-bold text-gray-900">635</p>
//             </div>
//           </div>
//         </div>

//         <div className="flex-1 flex justify-around text-center ml-8">
//           <div>
//             <p className="text-sm font-semibold text-green-600">Positive</p>
//             <p className="text-xl font-bold text-gray-900">23</p>
//           </div>
//           <div>
//             <p className="text-sm font-semibold text-yellow-600">Neutral</p>
//             <p className="text-xl font-bold text-gray-900">67</p>
//           </div>
//           <div>
//             <p className="text-sm font-semibold text-red-600">Negative</p>
//             <p className="text-xl font-bold text-gray-900">45</p>
//           </div>
//         </div>
//       </div>

//       <div>
//         <h3 className="text-sm font-semibold text-gray-900 mb-3">Top Trending Negative Phrases</h3>
//         <div className="flex flex-wrap gap-2 items-center">
//           <span className="text-sm text-red-300">Anonymous</span>
//           <span className="text-xs text-gray-500">share</span>
//           <span className="text-sm text-red-400 font-medium">Fun</span>
//           <span className="text-xs text-gray-500">Reflection</span>
//           <span className="text-sm text-red-300">Anonymous</span>
//           <span className="text-sm text-red-400 font-medium">Like</span>
//           <span className="text-3xl font-bold text-red-400">Cannabis</span>
//           <span className="text-xs text-gray-500">Quality</span>
//           <span className="text-xl font-semibold text-red-300">Beautiful</span>
//           <span className="text-xs text-gray-500">Presentation</span>
//           <span className="text-lg font-semibold text-gray-700">Elite</span>
//           <span className="text-xs text-gray-500">Quality</span>
//           <span className="text-sm text-red-300">Beautiful</span>
//           <span className="text-xs text-gray-500">Presentation</span>
//           <span className="text-sm text-red-300">Anonymous</span>
//           <span className="text-xs text-gray-500">Quality</span>
//           <span className="text-sm text-red-300">Fun</span>
//           <span className="text-lg font-semibold text-gray-600">Elite</span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BrandSentiment;