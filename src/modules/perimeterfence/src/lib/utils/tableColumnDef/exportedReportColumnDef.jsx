import { Download } from 'lucide-react';
import { getColorClass } from '../color';
import { formatDate } from '../date';
import { downloadReportFile } from '../../../repositories/report/report';

const ThreatEnum = {
  EASM: 'Vulnerability',
  Breach: 'Credential Leak',
};

export const reportsColumns = [
  {
    accessorKey: 'displayName',
    header: 'Report Name',
    cell: ({ getValue }) => (
      <span className='font-medium text-[#030213] text-sm'>
        {getValue()}
      </span>
    ),
  },
  {
    accessorKey: 'reportType',
    header: 'Report Type',
    cell: ({ getValue }) => (
      <span
        className={`w-fit h-[33px] p-2 rounded-[10px] text-xs font-medium flex items-center justify-center ${getColorClass(
          getValue(),
          true
        )}`}
      >
        {ThreatEnum[getValue()]}
      </span>
    ),
  },
  {
    accessorKey: 'createdAt',
    header: 'Generated Date & Time',
    cell: ({ getValue }) => (
      <span className='text-gray-700 text-sm'>
        {formatDate(getValue(), { showTime: true })}
      </span>
    ),
  },
  {
    accessorKey: 'fileURL',
    header: 'Download',
    cell: ({ row }) => (
      <div className='flex gap-3 items-center'>
        {row.original.status === 'SUCCESS' ? (
          <button
            onClick={async (e) => {
              e.stopPropagation();
              try {
                await downloadReportFile(row.original.reportId);
              } catch (error) {
                console.error('Download failed:', error);
                alert('Failed to download report');
              }
            }}
            className='p-1 bg-white border border-[#99C3FF] rounded-lg h-8.8 w-9 shadow-sm text-[#1E64C8] hover:bg-blue-600 hover:text-white flex items-center justify-center cursor-pointer'
            title='Download'
          >
            <Download className='w-5 h-5' />
          </button>
        ) : (
          <span className='text-gray-500 text-sm'>Pending</span>
        )}
      </div>
    ),
  },
];
