import { useState } from "react";
import { CiSliderHorizontal } from "react-icons/ci";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa6";
import { TiTick } from "react-icons/ti";
import CommandCard from "../../core/components/cards/commandCard";
import DeepDive from "../../core/components/dive/DeepDive";
import MainLayout from "../../core/components/layout/MainLayout";
import ViewList from "../../core/components/sidebar/ViewList";
import Button from "../../core/components/ui/Button";
import SearchInput from "../../core/components/ui/SearchInput";
import commandCenterCards from "../../utils/commandCenterCards";

export default function BlackFenceOverview() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const [activeView, setActiveView] = useState("Situation Board");

  const [selectedSort, setSelectedSort] = useState(["priority"]);
  const handleSortToggle = (key) => {
    setSelectedSort((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const getPrioritiesForView = (view) => {
    switch (view) {
      case "Situation Board":
        return ["Critical", "High", "Medium", "Low"];
      case "Priority Actions":
        return ["Critical", "High"];
      case "Follow up Task":
        return ["Medium", "Low"];
      default:
        return null;
    }
  };

  const filteredByView = commandCenterCards.filter((c) => {
    if (!activeView) return true;
    const allowedPriorities = getPrioritiesForView(activeView);
    return allowedPriorities.includes(c.priority);
  });

  const viewTexts = {
    "Situation Board": {
      title: "All active tasks",
      description:
        "You’re seeing all active threats across priorities. Use sorting to focus where needed.",
    },
    "Priority Actions": {
      title: "Critical actions required",
      description:
        "These are high-impact threats that need immediate attention to protect your brand.",
    },
    "Follow up Task": {
      title: "Pending follow-ups",
      description:
        "These tasks are not critical right now but require monitoring and timely action.",
    },
  };

  const searched = filteredByView.filter(
    (c) =>
      c.title.toLowerCase().includes(query.toLowerCase()) ||
      c.summary.toLowerCase().includes(query.toLowerCase()) ||
      c.actions?.some((a) => a.toLowerCase().includes(query.toLowerCase()))
  );

  const priorityRank = {
    critical: 4,
    high: 3,
    medium: 2,
    low: 1,
  };

  const getPriorityRank = (item) => {
    const p = (item.priority || "").toString().toLowerCase();
    return priorityRank[p] ?? 0;
  };

  const getConfidence = (item) => {
    const v = item.Confidence;
    return typeof v === "number" ? v : parseFloat(v) || 0;
  };

  const getFreshnessTime = (item) => {
    if (!item?.freshness) return 0;
    const t = Number(item.freshness);
    if (!Number.isNaN(t) && t > 0) return t;
    const d = new Date(item.freshness);
    return isNaN(d.getTime()) ? 0 : d.getTime();
  };
  const sortItems = (items, criteria) => {
    if (!criteria || criteria.length === 0) return items.slice();

    return items.slice().sort((a, b) => {
      for (const key of criteria) {
        let diff = 0;
        if (key === "priority") {
          diff = getPriorityRank(b) - getPriorityRank(a);
        } else if (key === "confidence") {
          diff = getConfidence(b) - getConfidence(a);
        } else if (key === "freshness") {
          diff = getFreshnessTime(b) - getFreshnessTime(a);
        }

        if (diff !== 0) return diff;
      }
      if (a.id && b.id) return String(a.id).localeCompare(String(b.id));
      return 0;
    });
  };

  const filtered = sortItems(searched, selectedSort);

  const top = (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <h1 className="text-xl font-semibold text-slate-900">Command Center</h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex gap-2 justify-end">
          {[
            { label: "Critical", color: "#FF718B" },
            { label: "High", color: "#FCB5C3" },
            { label: "Medium", color: "#F5C710" },
            { label: "Low", color: "#7FE47E" },
          ].map(({ label, color }) => (
            <div key={label} className="relative group">
              <button
                className="w-7 h-7 flex items-center justify-center rounded-md text-white"
                style={{ backgroundColor: color }}
              >
                <TiTick size={16} />
              </button>

              <span
                className="
        absolute -top-8 left-1/2 -translate-x-1/2
        whitespace-nowrap rounded-md bg-gray-900 px-2 py-1
        text-xs text-white opacity-0 group-hover:opacity-100
        transition pointer-events-none
      "
              >
                {label}
              </span>
            </div>
          ))}
        </div>

        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search by Keywords"
        />

        <Button variant="ghost" className="px-3 border border-blue-500">
          <CiSliderHorizontal className="text-blue-600" />
        </Button>

        <div className="text-sm text-slate-600">1-50 of 1,137</div>

        <FaAngleLeft className="cursor-pointer" />
        <FaAngleRight className="cursor-pointer" />
      </div>
    </div>
  );

  const center = (
    <div>
      <div className="mb-4 bg-[#FCFCFC] border border-slate-200 p-4 rounded-lg">
        <div className="flex items-center gap-6">
          <span className="text-sm font-medium text-slate-700">Sort by</span>

          <label className="flex items-center gap-2 cursor-pointer select-none text-sm">
            <input
              type="checkbox"
              checked={selectedSort.includes("priority")}
              onChange={() => handleSortToggle("priority")}
              className="w-4 h-4 accent-indigo-600"
            />
            <span className="text-slate-800">Priority</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer select-none text-sm">
            <input
              type="checkbox"
              checked={selectedSort.includes("confidence")}
              onChange={() => handleSortToggle("confidence")}
              className="w-4 h-4 accent-indigo-600"
            />
            <span className="text-slate-800">Confidence</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer select-none text-sm">
            <input
              type="checkbox"
              checked={selectedSort.includes("freshness")}
              onChange={() => handleSortToggle("freshness")}
              className="w-4 h-4 accent-indigo-600"
            />
            <span className="text-slate-800">Freshness</span>
          </label>
        </div>
      </div>

      <div className="p-5 bg-[#F86E871A] border border-white rounded-lg mb-4">
        <div className="font-bold">
          {viewTexts[activeView]?.title || "Tasks for today"}
        </div>
        <div>
          {viewTexts[activeView]?.description ||
            "You have tasks that need your attention today."}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 auto-rows-fr">
        {filtered.map((c) => (
          <div
            key={c.id}
            onClick={() => setSelected(c)}
            className="cursor-pointer h-full"
          >
            <CommandCard item={c} selected={selected?.id === c.id} />
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <MainLayout
      top={top}
      left={<ViewList activeView={activeView} setActiveView={setActiveView} />}
      center={center}
      right={<DeepDive selected={selected} />}
    />
  );
}
