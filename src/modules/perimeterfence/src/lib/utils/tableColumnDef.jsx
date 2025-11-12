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
      if (isEmptyValue(value)) return <span className='text-gray-500'>N/A</span>;

      return (
        <Link
          to={`/vendor-risk-360?id=${encodeURIComponent(value)}`}
          className='flex items-center gap-3'
        >
          <div className='w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 font-semibold text-sm'>
            {value.charAt(0)}
          </div>
          <span
            className='font-medium text-gray-900 truncate max-w-[200px]'
            title={value}
          >
            {value}
          </span>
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
        <div className='flex gap-2'>
          <span className={isEmptyValue(value) ? 'text-gray-500' : ''}>
            {value || 'N/A'}
          </span>
        </div>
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
        <div className='flex gap-2'>
          <span className={isEmptyValue(value) ? 'text-gray-500' : ''}>
            {value || 'N/A'}
          </span>
        </div>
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
      const { totalThreats, easmThreats, breachThreats } = rowData;

      if (totalThreats === null || totalThreats === undefined) {
        return <span className='text-gray-500'>N/A</span>;
      }

      return (
        <div className='flex gap-2 items-center'>
          <span>{totalThreats} Total Issues</span>
          <StatBadge easmThreats={easmThreats} breachThreats={breachThreats} />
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
      if (isEmptyValue(rating)) return <span className='text-gray-500'>N/A</span>;
      return (
        <span
          className={`px-3 py-1 rounded text-xs font-medium ${getColorClass(
            rating
          )}`}
        >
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
    cell: ({ getValue }) => {
      const value = getValue();
      if (isEmptyValue(value)) return <span className='text-gray-500'>N/A</span>;
      const formatted = formatDate(value, { showTime: true });
      return <span className='text-gray-700 text-sm'>{formatted}</span>;
    },
    footer: (props) => props.column.id,
  },
];

const ThreatEnum = {
  EASM: 'Vulnerability',
  BREACH: 'Credential Leak',
};

export const vendor360columns = [
  {
    accessorKey: 'threattype',
    header: 'Issue Type',
    cell: ({ getValue }) => {
      const value = getValue();
      if (isEmptyValue(value)) return <span className='text-gray-500'>N/A</span>;
      const threatType = value.toUpperCase();
      return (
        <span
          className={`w-fit h-[33px] p-2 rounded-[10px] text-xs font-medium flex items-center justify-center ${getColorClass(
            threatType,
            true
          )}`}
        >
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
      if (isEmptyValue(severity)) return <span className='text-gray-500'>N/A</span>;
      return (
        <span
          className={`w-[63px] h-[33px] p-2 rounded-[10px] text-xs font-medium flex items-center justify-center ${getColorClass(
            severity
          )}`}
        >
          {severity}
        </span>
      );
    },
    footer: (props) => props.column.id,
  },
  {
    accessorKey: 'service',
    header: 'Service',
    cell: ({ getValue }) => {
      const value = getValue();
      return (
        <span className='w-fit h-[33px] p-2 rounded-[10px] text-xs font-medium flex items-center justify-center'>
          {isEmptyValue(value) ? <span className='text-gray-500'>N/A</span> : value}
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
        <span className='w-fit h-[33px] p-2 rounded-[10px] text-xs font-medium flex items-center justify-center'>
          {isEmptyValue(value) ? <span className='text-gray-500'>N/A</span> : value}
        </span>
      );
    },
  },
  {
    accessorKey: 'date',
    header: 'Date',
    enableSorting: true,
    cell: ({ getValue }) => {
      const value = getValue();
      if (isEmptyValue(value)) return <span className='text-gray-500'>N/A</span>;
      const formatted = formatDate(value, { showTime: true });
      return <span className='text-gray-700 text-sm'>{formatted}</span>;
    },
  },
  {
    accessorKey: 'status',
    header: 'Status',
    enableSorting: true,
    cell: ({ getValue }) => {
      const value = getValue();
      return (
        <p className='text-[#030213] text-sm font-medium'>
          {isEmptyValue(value) ? <span className='text-gray-500'>N/A</span> : value}
        </p>
      );
    },
  },
];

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
    cell: ({ getValue }) => {
      const value = getValue();
      if (isEmptyValue(value)) return <span className='text-gray-500'>N/A</span>;
      const truncated = truncateWords(value, 2);
      return (
        <span className='font-medium text-[#030213] text-sm' title={value}>
          {truncated}
        </span>
      );
    },
  },
  {
    accessorKey: 'vulnerability',
    header: 'Issue',
    cell: ({ getValue }) => {
      const value = getValue();
      if (isEmptyValue(value)) return <span className='text-gray-500'>N/A</span>;
      const truncated = truncateWords(value, 2);
      return (
        <span className='font-medium text-[#030213] text-sm' title={value}>
          {truncated}
        </span>
      );
    },
  },
  {
    accessorKey: 'threattype',
    header: 'Issue Type',
    cell: ({ getValue }) => {
      const value = getValue();
      if (isEmptyValue(value)) return <span className='text-gray-500'>N/A</span>;
      return (
        <span
          className={`w-fit h-[33px] p-2 rounded-[10px] text-xs font-medium flex items-center justify-center ${getColorClass(
            value,
            true
          )}`}
        >
          {ThreatEnum[value] || value}
        </span>
      );
    },
  },
  {
    accessorKey: 'severity',
    header: 'Severity',
    cell: ({ getValue }) => {
      const value = getValue();
      if (isEmptyValue(value)) return <span className='text-gray-500'>N/A</span>;
      return (
        <span
          className={`w-fit h-[33px] p-2 rounded-[10px] text-xs font-medium flex items-center justify-center ${getColorClass(
            value
          )}`}
        >
          {value}
        </span>
      );
    },
  },
  {
    accessorKey: 'details',
    header: 'Issue Description',
    cell: ({ getValue }) => {
      const value = getValue();
      if (isEmptyValue(value)) return <span className='text-gray-500'>N/A</span>;
      const truncated = truncateWords(value, 3);
      return (
        <span
          className='font-medium text-[#030213] text-md max-w-xs inline-block'
          title={value}
        >
          {truncated}
        </span>
      );
    },
  },
  {
    accessorKey: 'date',
    header: 'Detected On',
    cell: ({ getValue }) => {
      const value = getValue();
      if (isEmptyValue(value)) return <span className='text-gray-500'>N/A</span>;
      const formatted = formatDate(value, { showTime: true });
      return <span className='text-gray-700 text-sm'>{formatted}</span>;
    },
  },
];
