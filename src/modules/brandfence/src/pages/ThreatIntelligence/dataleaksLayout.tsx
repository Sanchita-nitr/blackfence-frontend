import Tab from "../../components/tab/tab";
import CommonOps from "../../components/dataLeaksScreenComp/commonOps";
import SearchBar from "../../components/dataLeaksScreenComp/searchBar";
import DataLeaksOverViewTable from "../../components/dataLeaksScreenComp/dataLeaksOverviewTable";
import TopExposedDomains from "../../components/dataLeaksScreenComp/topExposedDomains";
import LeaksSummary from "../../components/dataLeaksScreenComp/leaksSummary";
import CredentialLeaksOverview from "../../components/dataLeaksScreenComp/leaksOverview";
import ExposureBreakdownPieChart from "../../components/dataLeaksScreenComp/breakDownPiechart";
import ExposureBreakdownDonutChart from "../../components/dataLeaksScreenComp/breakDownDonutchart";
import ExposureBreakdownBarChart from "../../components/dataLeaksScreenComp/breakDownBarchart";
import { useState } from "react";

export default function DataleaksLayout() {
  const [activeTab, setActiveTab] = useState("Overview");

  return (
    <div className="w-[90%] mx-auto flex flex-col gap-4 py-6">
      {/* Top Bar: Tabs + Search */}
      <div className="flex justify-between items-center mb-4">
        <Tab
          tabs={["Overview", "Analytics"]}
          onChange={(tab) => setActiveTab(tab)}
          initialTab="Overview"
        />
        <SearchBar />
      </div>

      {activeTab === "Overview" && (
        <>
          {/* Title + Ops */}
          <div className="flex justify-between items-center">
            <p className="font-medium text-lg">Detailed Data Leak Table</p>
            <CommonOps />
          </div>

          <DataLeaksOverViewTable />
        </>
      )}

      {activeTab === "Analytics" && (
        <div className="flex flex-col gap-6">
          {/* First Row: Chart + LeakSummary Cards + TopExposedDomains */}
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Left: Main Chart */}
            <div className="w-full lg:w-2/3">
              <CredentialLeaksOverview />
            </div>

            {/* Center: Summary cards stacked */}
            <div className="flex flex-col gap-4 w-full lg:w-[220px]">
              <LeaksSummary />
            </div>

            {/* Right: Top Exposed Domains */}
            <div className="w-full lg:flex-1">
              <TopExposedDomains />
            </div>
          </div>

          {/* Second Row: 3 charts */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ExposureBreakdownBarChart />
            <ExposureBreakdownPieChart />
            <ExposureBreakdownDonutChart />
          </div>
        </div>
      )}
    </div>
  );
}
