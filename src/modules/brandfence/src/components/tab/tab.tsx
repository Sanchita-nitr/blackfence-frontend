import { useState } from "react";
export interface TabProps {
  tabs: string[];
  onChange: (tab: string) => void;
  initialTab?: string;
}
export default function Tab({ tabs, onChange }: TabProps) {
  const [type, setType] = useState(tabs[0]);

  const getActiveTypeClass = (item: string) =>
    `px-4 py-1 rounded-t-md cursor-pointer transition-all font-work-sans text-lg
   ${
     item === type
       ? "bg-[#1A41A612] text-[#0937AD] border-b-2 border-[#0937AD]"
       : "text-gray-500 hover:bg-[#E9EAF5] hover:text-[#65558F]"
   }`;

  const handleTabChange = (tab: string) => {
    onChange(tab);
    setType(tab);
  };

  return (
    <ul className="flex gap-4">
      {tabs.map((tab) => (
        <li key={tab} onClick={() => handleTabChange(tab)}>
          <span className={getActiveTypeClass(tab)}>{tab}</span>
        </li>
      ))}
    </ul>
  );
}
