import ReactCountryFlag from "react-country-flag";
import { getCode, getName } from 'country-list';

const isEmptyValue = (value) => value === null || value === undefined || value === '';

const formatLabel = (value, accessorKey) => {
  if (!value) return value;
  return value
    .toString()
    .split(" ")
    .map(word =>
      word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    )
    .join(" ");
};


// Get color class for blocking status badges
const getBlockingStatusColor = (status) => {
  if (!status) return 'bg-gray-100 text-gray-700';
  
  const statusLower = status.toString().toLowerCase();
  
  switch (statusLower) {
    case 'critical':
      return 'bg-red-100 text-red-700 border border-red-200';
    case 'high':
      return 'bg-pink-100 text-pink-700 border border-pink-200';
    case 'medium':
      return 'bg-yellow-100 text-yellow-700 border border-yellow-200';
    case 'low':
      return 'bg-green-100 text-green-700 border border-green-200';
    default:
      return 'bg-gray-100 text-gray-700 border border-gray-200';
  }
};

// Fallback mapping for countries that country-list might not recognize
const fallbackCountryMap = {
  'russia': 'RU',
  'russian federation': 'RU',
  'turkey': 'TR',
  'taiwan': 'TW',
  'hong kong': 'HK',
  'united arab emirates': 'AE',
  'uae': 'AE',
  'united states': 'US',
  'usa': 'US',
  'united kingdom': 'GB',
  'uk': 'GB',
  'south korea': 'KR',
  'north korea': 'KP',
  'vietnam': 'VN',
  'iran': 'IR',
  'syria': 'SY',
  'venezuela': 'VE',
  'bolivia': 'BO',
  'tanzania': 'TZ',
  'moldova': 'MD',
  'laos': 'LA',
  'brunei': 'BN',
  'palestine': 'PS',
  'vatican': 'VA',
  'vatican city': 'VA',
  'kosovo': 'XK',
  'czech republic': 'CZ',
  'czechia': 'CZ',
};

// Helper to get country code from country name or code
const getCountryCode = (value) => {
  if (!value) return null;
  
  const cleanValue = value.toString().trim();
  
  // If it's already a 2-letter code, return it uppercase
  if (cleanValue.length === 2) {
    return cleanValue.toUpperCase();
  }
  
  // Try fallback mapping first for known edge cases
  const fallbackCode = fallbackCountryMap[cleanValue.toLowerCase()];
  if (fallbackCode) return fallbackCode;
  
  // Try to get code from country name using country-list library
  try {
    const code = getCode(cleanValue);
    if (code) return code.toUpperCase();
  } catch (error) {
    // If country-list doesn't find it, return null
  }
  
  return null;
};

// Helper to render country flag and name/code
const renderCountryWithFlag = (value) => {
  if (!value) return <span className="text-gray-500">N/A</span>;
  
  const countryCode = getCountryCode(value);
  const displayName = value;
  
  return (
    <div className="flex items-center gap-2">
      {countryCode && (
        <ReactCountryFlag
          countryCode={countryCode}
          svg
          style={{
            width: "1.25rem",
            height: "1.25rem",
            borderRadius: "2px",
          }}
          title={countryCode}
        />
      )}
      <span>{displayName}</span>
    </div>
  );
};

// Top Blocked IPs
export const topBlockedIPsColumns = [
  {
    accessorKey: 'clientIP',
    header: 'Client IP',
    cell: ({ getValue }) => {
      const value = getValue();
      if (!value) return <span className="text-gray-500">N/A</span>;
      return formatLabel(value);
    },
  },
  {
    accessorKey: 'blockingType',
    header: 'Blocking Type',
    cell: ({ getValue }) => {
      const value = getValue();
      if (!value) return <span className="text-gray-500">N/A</span>;
      return formatLabel(value);
    },
  },
  {
    accessorKey: 'blockingTime',
    header: 'Blocking Time(IST)',
    cell: ({ getValue }) => {
      const value = getValue();
      if (!value) return <span className="text-gray-500">N/A</span>;
      return <span className="text-gray-700">{new Date(value).toLocaleString()} + IST</span>;
    },
  },
  {
    accessorKey: 'rulesTriggered',
    header: 'Rules Triggered',
    cell: ({ getValue }) => {
      const value = getValue();
      if (!value) return <span className="text-gray-500">N/A</span>;
      return formatLabel(value);
    },
  },
  {
    header: "Country",
    accessorKey: "country",
    cell: ({ getValue }) => renderCountryWithFlag(getValue()),
  },
  {
    accessorKey: 'asn',
    header: 'ASN',
    cell: ({ getValue }) => {
      const value = getValue();
      if (!value) return <span className="text-gray-500">N/A</span>;
      return value;
    },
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
    cell: ({ getValue }) => {
      const value = getValue();
      if (!value) return <span className="text-gray-500">N/A</span>;
      return formatLabel(value);
    },
  },
  {
    accessorKey: 'infratype',
    header: 'Infratype',
    cell: ({ getValue }) => {
      const value = getValue();
      if (!value) return <span className="text-gray-500">N/A</span>;
      return (value);
    },
  },
];

// Most Affected Routes - Blocked Traffic
export const TopCountriesByBotTrafficColumns = [
  {
    accessorKey: 'country_name',
    header: 'Country',
    cell: ({ getValue }) => renderCountryWithFlag(getValue()),
  },
  {
    accessorKey: 'total_blocked_requests',
    header: 'Total Requests',
    cell: ({ getValue }) => {
      const value = getValue();
      return value !== null && value !== undefined ? value.toLocaleString() : <span className="text-gray-500">N/A</span>;
    },
  },
  {
    accessorKey: 'unique_blocked_ips',
    header: 'Unique Blocked IPs',
    cell: ({ getValue }) => {
      const value = getValue();
      return value !== null && value !== undefined ? value.toLocaleString() : <span className="text-gray-500">N/A</span>;
    },
  },
  {
    accessorKey: 'avg_requests_per_ip',
    header: 'Average Requests / IP',
    cell: ({ getValue }) => {
      const value = getValue();
      return value !== null && value !== undefined ? value.toLocaleString() : <span className="text-gray-500">N/A</span>;
    },
  },
  {
    accessorKey: 'blocking_status',
    header: 'Blocking Status',
    cell: ({ getValue }) => {
      const value = getValue();
      if (isEmptyValue(value)) return <span className="text-gray-500">N/A</span>;
      const formattedValue = formatLabel(value);
      return (
        <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${getBlockingStatusColor(value)}`}>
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
    cell: ({ getValue }) => {
      const value = getValue();
      if (!value) return <span className="text-gray-500">N/A</span>;
      return formatLabel(value);
    },
  },
  {
    accessorKey: 'totalBlockedRequests',
    header: 'Total Requests',
    cell: ({ getValue }) => {
      const value = getValue();
      return value !== null && value !== undefined ? value.toLocaleString() : <span className="text-gray-500">N/A</span>;
    },
  },
  {
    accessorKey: 'uniqueBlockedIps',
    header: 'Unique Blocked IPs',
    cell: ({ getValue }) => {
      const value = getValue();
      return value !== null && value !== undefined ? value.toLocaleString() : <span className="text-gray-500">N/A</span>;
    },
  },
  {
    accessorKey: 'avgRequestsPerIp',
    header: 'Average Requests / IP',
    cell: ({ getValue }) => {
      const value = getValue();
      return value !== null && value !== undefined ? value.toLocaleString() : <span className="text-gray-500">N/A</span>;
    },
  },
];