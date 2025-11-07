import ReactCountryFlag from "react-country-flag";

const isEmptyValue = (value) => value === null || value === undefined || value === '';

// Capitalize first letter and lowercase the rest
const formatLabel = (value) => {
  if (!value) return value;
  const str = value.toString();
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

// Helper to render country flag using react-country-flag
const renderCountryFlag = (countryCode) => {
  if (!countryCode || countryCode.length !== 2) return null;

  return (
    <ReactCountryFlag
      countryCode={countryCode.toUpperCase()}
      svg
      style={{
        width: '1.25rem',
        height: '1.25rem',
        display: 'inline-block',
      }}
      title={countryCode.toUpperCase()}
    />
  );
};

// Top Blocked IPs
export const topBlockedIPsColumns = [
  {
    accessorKey: 'clientIP',
    header: 'Client IP',
    cell: ({ getValue }) => getValue() || <span className="text-gray-500">N/A</span>,
  },
  {
    accessorKey: 'blockingType',
    header: 'Blocking Type',
    cell: ({ getValue }) => getValue() || <span className="text-gray-500">N/A</span>,
  },
  {
    accessorKey: 'blockingTime',
    header: 'Blocking Time',
    cell: ({ getValue }) => {
      const value = getValue();
      if (!value) return <span className="text-gray-500">N/A</span>;
      return <span className="text-gray-700">{new Date(value).toLocaleString()}</span>;
    },
  },
  {
    accessorKey: 'rulesTriggered',
    header: 'Rules Triggered',
    cell: ({ getValue }) => getValue() || <span className="text-gray-500">N/A</span>,
  },
 {
    header: "Country",
    accessorKey: "country",
    cell: (value) => {
      const code = value; // example: "DE", "TR", "DZ"
      return (
        <div className="flex items-center gap-2">
          <ReactCountryFlag
            countryCode={code}
            svg
            style={{
              width: "1.5em",
              height: "1.5em",
              borderRadius: "2px",
            }}
            title={code}
          />
          <span>{code}</span>
        </div>
      );
    },
  },
  {
    accessorKey: 'asn',
    header: 'ASN',
    cell: ({ getValue }) => getValue() || <span className="text-gray-500">N/A</span>,
  },
  {
    accessorKey: 'totalRequests',
    header: 'Total Requests',
    cell: ({ getValue }) => {
      const value = getValue();
      return value !== null && value !== undefined ? value.toLocaleString() : <span className="text-gray-500">N/A</span>;
    },
  },
  {
    accessorKey: 'asnOrganization',
    header: 'ASN Organization',
    cell: ({ getValue }) => getValue() || <span className="text-gray-500">N/A</span>,
  },
  {
    accessorKey: 'infratype',
    header: 'Infratype',
    cell: ({ getValue }) => getValue() || <span className="text-gray-500">N/A</span>,
  },
];

// Most Affected Routes - Blocked Traffic
export const mostAffectedRoutesColumns = [
  {
    accessorKey: 'route',
    header: 'Route',
    cell: ({ getValue }) => getValue() || <span className="text-gray-500">N/A</span>,
  },
  {
    accessorKey: 'total_requests',
    header: 'Total Requests',
    cell: ({ getValue }) => getValue() ?? <span className="text-gray-500">N/A</span>,
  },
  {
    accessorKey: 'unique_blocked_ips',
    header: 'Unique Blocked IPs',
    cell: ({ getValue }) => getValue() ?? <span className="text-gray-500">N/A</span>,
  },
  {
    accessorKey: 'average_requests_per_ip',
    header: 'Average Requests / IP',
    cell: ({ getValue }) => getValue() ?? <span className="text-gray-500">N/A</span>,
  },
  {
    accessorKey: 'threat_level',
    header: 'Threat Level',
    cell: ({ getValue }) => {
      const value = getValue();
      if (isEmptyValue(value)) return <span className="text-gray-500">N/A</span>;
      const formattedValue = formatLabel(value);
      return (
        <span className={`inline-block px-2 py-1 text-xs font-medium ${getColorClass(value)}`}>
          {formattedValue}
        </span>
      );
    },
  },
];

// Critical Application Paths - Blocked Attacks
export const criticalAppPathsColumns = [
  {
    accessorKey: 'applicationPath',
    header: 'Application Path',
  },
  {
    accessorKey: 'totalBlockedRequests',
    header: 'Total Requests',
  },
  {
    accessorKey: 'uniqueBlockedIps',
    header: 'Unique Blocked IPs',
  },
  {
    accessorKey: 'avgRequestsPerIp',
    header: 'Average Requests / IP',
  },
  {
    accessorKey: 'riskAssessment',
    header: 'Risk Assessment',
    cell: ({ getValue }) => {
      const value = getValue();
      if (isEmptyValue(value)) return <span className="text-gray-500">N/A</span>;
      const formattedValue = formatLabel(value);
      return (
        <span className={`inline-block px-2 py-1 text-xs font-medium ${getColorClass(value)}`}>
          {formattedValue}
        </span>
      );
    },
  },
];
