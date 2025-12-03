import React from "react";
import TablePage from "./TablePage";

const TopBlockedIpsPage = ({ rows }) => {
  const columns = [
    { key: "ipAddress", label: "Client IP" },
    { key: "blockingType", label: "Blocking Type" },
    { key: "datetime", label: "Blocking Time" },
    { key: "eventDescription", label: "Rules Triggered" },
    { key: "cities", label: "Country" },
    { key: "asn", label: "ASN" },
    { key: "totalRequests", label: "Total Requests" },
    { key: "organization", label: "ASN Organization" },
    { key: "category", label: "Infra type" },
  ];

  return (
    <TablePage
      headerId="3 66260753"
      title="Top Blocked IPs"
      columns={columns}
      rows={rows}
      footerPage={2}
    />
  );
};

export default TopBlockedIpsPage;
