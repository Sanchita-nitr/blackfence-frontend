import React from "react";
import TablePage from "./TablePage";

const TopBlockedIpsPage = ({ rows }) => {
  const getFlagEmoji = (code = "") => {
    const cc = code.toUpperCase();
    if (cc.length !== 2) return "🏳️";

    const OFFSET = 127397;
    return String.fromCodePoint(
      ...cc.split("").map((c) => c.charCodeAt(0) + OFFSET)
    );
  };

  const columns = [
    { key: "ipAddress", label: "Client IP" },
    { key: "duration", label: "Blocking Type" },
    { key: "datetime", label: "Blocking Time" },
    { key: "eventDescription", label: "Rules Triggered" },
    // { key: "country", label: "Country" },
    {
      key: "country",
      label: "Country",
      render: (value) => (
        <span className="flex items-center gap-1">
          <span>{getFlagEmoji(value)}</span>
          <span>{value}</span>
        </span>
      ),
    },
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
