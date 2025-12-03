import React, { forwardRef } from "react";
import reportData from "../../data/reportStaticData";

import CoverPage from "./CoverPage";
import OverviewPage from "./OverviewPage";
import TopBlockedIpsPage from "./TopBlockedIpsPage";
import AffectedRoutesPage from "./AffectedRoutesPage";
import CriticalPathsPage from "./CriticalPathsPage";
import TopCountriesPage from "./TopCountriesPage";

const BotFenceReport = forwardRef((props, ref) => {
  const data = reportData;
  const overviewData = data.overviews;
  const activeTrendData = data.bot_activity_trend;
  const botTrafficData = data.bot_vs_human_traffic;
  // console.log(activeTrendData);

  return (
    <div ref={ref} className="bg-gray-200 py-6">
      <CoverPage meta={data.meta} />
      <OverviewPage
        overview={overviewData}
        activeTrendData={activeTrendData}
        botTrafficData={botTrafficData}
      />
      <TopBlockedIpsPage rows={data.top_blocked_ips} />
      <AffectedRoutesPage rows={data.most_affected_routes} />
      <CriticalPathsPage rows={data.critical_application_paths} />
      <TopCountriesPage countries={data.top_countries_blocked_bot_traffic} />
    </div>
  );
});

export default BotFenceReport;
