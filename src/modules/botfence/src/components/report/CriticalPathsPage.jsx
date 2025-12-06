import React from "react";
import TablePage from "./TablePage";
import SeverityPill from "./SeverityPill";

const CriticalPathsPage = ({ rows }) => {
  const columns = [
    { key: "applicationPath", label: "Application Path" },
    { key: "totalBlockedRequests", label: "Total Requests" },
    { key: "uniqueBlockedIps", label: "Unique Blocked IPs" },
    { key: "avgRequestsPerIp", label: "Average Requests / IP" },
    {
      key: "riskAssessment",
      label: "Risk Assessment",
      render: (value) => <SeverityPill label={value} />,
    },
  ];

  return (
    <TablePage
      headerId="3 66260756"
      title="Critical Application Paths - Blocked Attacks"
      columns={columns}
      rows={rows}
      footerPage={4}
    />
  );
};

export default CriticalPathsPage;
