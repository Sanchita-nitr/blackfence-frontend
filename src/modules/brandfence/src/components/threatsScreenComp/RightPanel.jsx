import AiSummaryComp from "../../components/threatsScreenComp/aiSummaryComp";
import ThreatMonthHeatMap from "../../components/threatsScreenComp/threatMonthHeatMap";
import StatisticsCard from "../../components/threatsScreenComp/statisticsComp";
import AssetReuseCard from "../../components/threatsScreenComp/screenShotComp";
import Tab from "../../components/tab/tab";

export default function RightPanel({ showDetails, selectedProfileData, selectedProfileIndex }) {
  return (
    <div className="w-1/2 bg-white p-7 overflow-y-auto rounded-lg">
      {!showDetails ? (
        <div className="flex flex-col gap-2">
          <h1 className="text-[#2C2C2C] font-medium text-xl">
            {selectedProfileData.advertiser}
            <span className="bg-[#cec9da59] rounded-3xl p-2 w-fit text-sm text-[#2C2C2C] ml-2">
              Android app
            </span>
          </h1>
          <h2 className="text-xs text-[#808080]">
            Wednesday, December 20, 2023 at 12:54 PM
          </h2>

          <div className="bg-[#F7F7F7] p-3 flex flex-col gap-3">
            <Tab tabs={["Details", "Summary"]} onChange={() => {}} />

            <div className="flex flex-col gap-6">
              <div>
                <h2 className="text-[#565656] text-sm">App Name</h2>
                <h3 className="text-[#272727] text-base font-medium">{selectedProfileData.advertiser}</h3>
              </div>
              <div>
                <h2 className="text-[#565656] text-sm">Package Name</h2>
                <h3 className="text-[#272727] text-base font-medium py-1">
                  customer.brinsmobile.brins.my.com.infoconnect
                </h3>
              </div>
              <div>
                <h2 className="text-[#565656] text-sm">Download Link</h2>
                <div className="uppercase text-[#65558F] bg-[#566de152] underline px-3 rounded-xl border border-[#65558F] w-fit text-sm">
                  {selectedProfileData.ads?.[0]?.ad_url || "url"}
                </div>
              </div>
            </div>

            <div className="bg-[#e4e5e55e] p-3">
              <h1 className="text-[#272727] text-base font-medium py-2">Source Content</h1>
              <h2 className="text-[#272727] text-base font-semibold py-2">
                About {selectedProfileData.advertiser}
              </h2>
              <p className="text-[#616161] text-sm text-justify">
                {selectedProfileData.summary?.ai_summary || "No summary available."}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <>
          <AiSummaryComp summary={selectedProfileIndex.toString()} />
          <ThreatMonthHeatMap summary={selectedProfileIndex.toString()} />
          <StatisticsCard summary={selectedProfileIndex.toString()} />
          <AssetReuseCard summary={selectedProfileIndex.toString()} />
        </>
      )}
    </div>
  );
}
