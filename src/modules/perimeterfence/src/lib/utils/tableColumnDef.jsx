// tableColumnDef.jsx
import { Link } from 'react-router-dom';
import { getColorClass, ThreatTypeColors } from './color';
import { formatDate } from './date';
import StatBadge from '../../components/ui/statBadge';

// Helper function to check if value is empty
const isEmptyValue = (value) => {
  return value === null || value === undefined || value === '';
};

export const vendorDirectoryTableColumns = [
  {
    accessorKey: 'vendorName',
    header: 'Vendor Name',
    enableSorting: true,
    cell: ({ getValue }) => {
      const value = getValue();
      if (isEmptyValue(value)) return <span className="text-gray-500">N/A</span>;
      return (
        <Link
          to={`/vendor/${value}`}
          className="flex items-center gap-3 hover:opacity-80 transition-opacity"
        >
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold">
            {value.charAt(0)}
          </div>
          <span className="font-medium text-gray-900">{value}</span>
        </Link>
      );
    },
    footer: (props) => props.column.id,
  },
  {
    accessorKey: 'industry',
    header: 'Industry',
    enableSorting: true,
    cell: ({ getValue }) => {
      const value = getValue();
      return (
        <span className="text-gray-700">
          {value || 'N/A'}
        </span>
      );
    },
    footer: (props) => props.column.id,
  },
  {
    accessorKey: 'country',
    header: 'Country',
    enableSorting: true,
    cell: ({ getValue }) => {
      const value = getValue();
      return (
        <span className="text-gray-700">
          {value || 'N/A'}
        </span>
      );
    },
    footer: (props) => props.column.id,
  },
  {
    accessorKey: 'totalThreats',
    header: 'Issues',
    enableSorting: true,
    cell: ({ row }) => {
      const rowData = row.original;
      const totalThreats = rowData.totalThreats;
      const easmThreats = rowData.easmThreats;
      const breachThreats = rowData.breachThreats;

      if (totalThreats === null || totalThreats === undefined) {
        return <span className="text-gray-500">N/A</span>;
      }

      return (
        <div className="flex flex-col gap-1">
          <span className="font-semibold text-gray-900">
            {totalThreats} Total Issues
          </span>
          <div className="flex gap-2 text-sm">
            <StatBadge label="EASM" value={easmThreats} />
            <StatBadge label="Breach" value={breachThreats} />
          </div>
        </div>
      );
    },
    footer: (props) => props.column.id,
  },
  {
    accessorKey: 'riskRating',
    header: 'Risk Rating',
    enableSorting: true,
    cell: ({ getValue }) => {
      const rating = getValue();
      if (isEmptyValue(rating)) {
        return <span className="text-gray-500">N/A</span>;
      }
      return (
        <span className={`font-semibold ${getColorClass(rating)}`}>
          {rating}
        </span>
      );
    },
    footer: (props) => props.column.id,
  },
  {
    accessorKey: 'lastDetected',
    header: 'Last Detected Issue',
    enableSorting: true,
    cell: (info) => {
      const value = info.getValue();
      if (isEmptyValue(value)) {
        return <span className="text-gray-500">N/A</span>;
      }
      const formatted = formatDate(value, { showTime: true });
      return <span className="text-gray-700">{formatted}</span>;
    },
    footer: (props) => props.column.id,
  },
];

const ThreatEnum = {
  EASM: 'Vulnerability',
  BREACH: 'Credential Leak',
};

export const vendor360overviewcolumns = [
  {
    accessorKey: 'threattype',
    header: 'Issue Type',
    cell: ({ getValue }) => {
      const value = getValue();
      if (isEmptyValue(value)) {
        return <span className="text-gray-500">N/A</span>;
      }
      const threatType = value.toUpperCase();
      return (
        <span className={ThreatTypeColors[threatType]}>
          {ThreatEnum[threatType] || value}
        </span>
      );
    },
  },
  {
    accessorKey: 'severity',
    header: 'Severity',
    enableSorting: true,
    cell: ({ getValue }) => {
      const severity = getValue();
      if (isEmptyValue(severity)) {
        return <span className="text-gray-500">N/A</span>;
      }
      return (
        <span className={`font-semibold ${getColorClass(severity)}`}>
          {severity}
        </span>
      );
    },
    footer: (props) => props.column.id,
  },
  {
    accessorKey: 'date',
    header: 'Date',
    enableSorting: true,
    cell: (info) => {
      const value = info.getValue();
      if (isEmptyValue(value)) {
        return <span className="text-gray-500">N/A</span>;
      }
      const formatted = formatDate(value, { showTime: true });
      return <span className="text-gray-700">{formatted}</span>;
    },
  },
  {
    accessorKey: 'status',
    header: 'Status',
    enableSorting: true,
    cell: ({ getValue }) => {
      const value = getValue();
      return (
        <div className="flex items-center">
          <span className="text-gray-700">
            {isEmptyValue(value) ? 'N/A' : value}
          </span>
        </div>
      );
    },
  },
];

export const vulnerabilityColumns = [
  {
    accessorKey: 'threattype',
    header: 'Issue Type',
    cell: ({ getValue }) => {
      const value = getValue();
      if (isEmptyValue(value)) {
        return <span className="text-gray-500">N/A</span>;
      }
      return (
        <span className={ThreatTypeColors.EASM}>
          Vulnerability
        </span>
      );
    },
  },
  {
    accessorKey: 'severity',
    header: 'Severity',
    enableSorting: true,
    cell: ({ getValue }) => {
      const severity = getValue();
      if (isEmptyValue(severity)) {
        return <span className="text-gray-500">N/A</span>;
      }
      return (
        <span className={`font-semibold ${getColorClass(severity)}`}>
          {severity}
        </span>
      );
    },
  },
  {
    accessorKey: 'service',
    header: 'Service',
    cell: ({ getValue }) => {
      const value = getValue();
      return (
        <span className="text-gray-700">
          {isEmptyValue(value) ? 'External Service' : value}
        </span>
      );
    },
  },
  {
    accessorKey: 'typeOfAttack',
    header: 'Description',
    cell: ({ getValue }) => {
      const value = getValue();
      return (
        <span className="text-gray-700">
          {isEmptyValue(value) ? 'Security vulnerability detected' : value}
        </span>
      );
    },
  },
  {
    accessorKey: 'date',
    header: 'Date',
    enableSorting: true,
    cell: (info) => {
      const value = info.getValue();
      if (isEmptyValue(value)) {
        return <span className="text-gray-500">N/A</span>;
      }
      const formatted = formatDate(value, { showTime: true });
      return <span className="text-gray-700">{formatted}</span>;
    },
  },
  {
    accessorKey: 'status',
    header: 'Status',
    enableSorting: true,
    cell: ({ getValue }) => {
      const value = getValue();
      return (
        <div className="flex items-center">
          <span className="text-gray-700">
            {isEmptyValue(value) ? 'N/A' : value}
          </span>
        </div>
      );
    },
  },
];

export const credentialLeaksColumns = [
  {
    accessorKey: 'threatType',
    header: 'Issue Type',
    cell: ({ getValue }) => {
      // Get the actual threatType from API
      const value = getValue()?.toUpperCase();
      if (isEmptyValue(value)) {
        return <span className="text-gray-500">N/A</span>;
      }
      const displayText = value === 'BREACH' ? 'Credential Leak' : value;
      return (
        <span className={ThreatTypeColors.BREACH}>
          {displayText}
        </span>
      );
    },
  },
  {
    accessorKey: 'severity',
    header: 'Severity',
    enableSorting: true,
    cell: ({ getValue }) => {
      // Get the actual severity from API (if it exists)
      // For credential leaks, API might not return severity, so we default to CRITICAL
      const severity = getValue()?.toUpperCase() || 'CRITICAL';
      return (
        <span className={`font-semibold ${getColorClass(severity)}`}>
          {severity}
        </span>
      );
    },
  },
  {
    accessorKey: 'source',
    header: 'Source',
    cell: ({ getValue }) => {
      const value = getValue();
      return (
        <span className="text-gray-700">
          {isEmptyValue(value) ? 'N/A' : value}
        </span>
      );
    },
  },
  {
    accessorKey: 'email',
    header: 'Email',
    cell: ({ getValue }) => {
      const value = getValue();
      return (
        <span className="text-gray-700">
          {isEmptyValue(value) ? 'N/A' : value}
        </span>
      );
    },
  },
  {
    accessorKey: 'date',
    header: 'Date Detected',
    enableSorting: true,
    cell: (info) => {
      const value = info.getValue();
      if (isEmptyValue(value)) {
        return <span className="text-gray-500">N/A</span>;
      }
      const formatted = formatDate(value, { showTime: true });
      return <span className="text-gray-700">{formatted}</span>;
    },
  },
  {
    accessorKey: 'status',
    header: 'Status',
    enableSorting: true,
    cell: ({ getValue }) => {
      const value = getValue();
      return (
        <div className="flex items-center">
          <span className="text-gray-700">
            {isEmptyValue(value) ? 'N/A' : value}
          </span>
        </div>
      );
    },
  },
];

export const vendor360columns = vendor360overviewcolumns;

const truncateWords = (text, wordLimit) => {
  if (!text) return 'N/A';
  const words = text.split(' ');
  if (words.length <= wordLimit) return text;
  return words.slice(0, wordLimit).join(' ') + '...';
};

export const threatInboxColumns = [
  {
    accessorKey: 'vendorName',
    header: 'Vendor Name',
    cell: (info) => {
      const value = info.getValue();
      if (isEmptyValue(value)) {
        return <span className="text-gray-500">N/A</span>;
      }
      const truncated = truncateWords(value, 2);
      return (
        <span className="text-gray-900 font-medium">
          {truncated}
        </span>
      );
    },
  },
  {
    accessorKey: 'vulnerability',
    header: 'Issue',
    cell: (info) => {
      const value = info.getValue();
      if (isEmptyValue(value)) {
        return <span className="text-gray-500">N/A</span>;
      }
      const truncated = truncateWords(value, 2);
      return (
        <span className="text-gray-700">
          {truncated}
        </span>
      );
    },
  },
  {
    accessorKey: 'threattype',
    header: 'Issue Type ',
    cell: ({ getValue }) => {
      const value = getValue();
      if (isEmptyValue(value)) {
        return <span className="text-gray-500">N/A</span>;
      }
      return (
        <span className={ThreatTypeColors[value]}>
          {ThreatEnum[value] || value}
        </span>
      );
    },
  },
  {
    accessorKey: 'severity',
    header: 'Severity ',
    cell: ({ getValue }) => {
      const value = getValue();
      if (isEmptyValue(value)) {
        return <span className="text-gray-500">N/A</span>;
      }
      return (
        <span className={`font-semibold ${getColorClass(value)}`}>
          {value}
        </span>
      );
    },
  },
  {
    accessorKey: 'details',
    header: 'Issue Description',
    cell: (info) => {
      const value = info.getValue();
      if (isEmptyValue(value)) {
        return <span className="text-gray-500">N/A</span>;
      }
      const truncated = truncateWords(value, 3);
      return (
        <span className="text-gray-700">
          {truncated}
        </span>
      );
    },
  },
  {
    accessorKey: 'date',
    header: 'Detected On',
    cell: (info) => {
      const value = info.getValue();
      if (isEmptyValue(value)) {
        return <span className="text-gray-500">N/A</span>;
      }
      const formatted = formatDate(value, { showTime: true });
      return <span className="text-gray-700">{formatted}</span>;
    },
  },
];