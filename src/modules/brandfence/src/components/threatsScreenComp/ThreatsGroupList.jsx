import ThreatsItem from "../../components/threatsScreenComp/ThreatsItem";

export default function ThreatGroupList({ jsonData, expandedGroups, toggleGroup, icons }) {
  return (
    <div className="space-y-2">
      {jsonData.data.map((group, index) => (
        <div key={index} className="border rounded-md">
          <div
            className="flex items-center justify-between p-2 bg-gray-100 cursor-pointer"
            onClick={() => toggleGroup(group.advertiser)}
          >
            <h3 className="text-lg font-semibold">
              Threat Actor: {group.advertiser} ({group.ads?.length || 0})
            </h3>
            <svg
              className={`w-5 h-5 transition-transform transform ${expandedGroups.has(group.advertiser) ? "rotate-180" : ""}`}
              fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>

          {expandedGroups.has(group.advertiser) && (
            <div className="p-2 space-y-2">
              {(group.ads || []).map((item, idx) => {
                const randomLevel = ["high", "medium", "low"][Math.floor(Math.random() * 3)];
                const randomIcon = icons[Math.floor(Math.random() * icons.length)];
                return (
                  <ThreatsItem
                    key={item._id?.$oid || idx}
                    level={randomLevel}
                    date="20 December 2023 12:54 PM"
                    description="Unofficial Android app found on apkpure.com"
                    icon={randomIcon}
                  />
                );
              })}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
