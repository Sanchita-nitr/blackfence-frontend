import React, { useCallback, useEffect, useState } from 'react';
import DataGridTable from '../components/ui/dataGridTable';
import { reportsColumns } from '../lib/utils/tableColumnDef/exportedReportColumnDef';
import { useDispatch, useSelector } from 'react-redux';
import { fetchReportHistory } from '../store/report/reducer';
import Pagination from '../components/ui/pagination';

const ReportsPage = () => {
  const [activeTab] = useState('MANUAL');
  const dispatch = useDispatch();
  const reports = useSelector((state) => state.reportHistory);

  const [pageIndex, setPageIndex] = useState(0);
  const pageSize = 10;

  useEffect(() => {
    dispatch(
      fetchReportHistory({
        mode: activeTab,
        offset: pageIndex * pageSize,
        limit: pageSize,
      })
    );
  }, [dispatch, activeTab, pageIndex, pageSize]);

  const handlePageChange = useCallback(
    (newPageIndex) => {
      setPageIndex(newPageIndex);
      dispatch(
        fetchReportHistory({
          mode: activeTab,
          offset: newPageIndex * pageSize,
          limit: pageSize,
        })
      );
    },
    [dispatch, activeTab, pageSize]
  );

  const totalRows = reports?.data?.total ?? 0;
  const from = totalRows === 0 ? 0 : pageIndex * pageSize + 1;
  const to = Math.min((pageIndex + 1) * pageSize, totalRows);

  return (
    <div className='py-6'>
      {/* <div className='mb-4'>
        <div>
          <button
            onClick={() => setActiveTab('MANUAL')}
            className={`border px-4 py-2 text-sm font-medium cursor-pointer outline-none rounded-l-lg
              ${
                activeTab === 'MANUAL'
                  ? 'bg-[#ECF4FF] text-[#1E64C8] border-[#1E64C8]'
                  : 'bg-[#FAFAFA] text-[#868686] hover:bg-gray-50 border-[#C9C9C9]'
              }`}
          >
            Exported Reports
          </button>
          <button
            onClick={() => setActiveTab('AUTO')}
            className={`border px-4 py-2 text-sm font-medium cursor-pointer outline-none rounded-r-lg
              ${
                activeTab === 'AUTO'
                  ? 'bg-[#ECF4FF] text-[#1E64C8] border-[#1E64C8]'
                  : 'bg-[#FAFAFA] text-[#868686] hover:bg-gray-50 border-[#C9C9C9]'
              }`}
          >
            Auto Generated Reports
          </button>
        </div>
      </div> */}

      <div className='flex-1 mt-3'>
        <div className='px-4 flex items-center justify-end mt-4'>
          <Pagination
            from={from}
            to={to}
            totalRows={totalRows}
            pageIndex={pageIndex}
            onPageChange={handlePageChange}
          />
        </div>

        <DataGridTable
          data={reports?.data?.records ?? []}
          columns={reportsColumns}
          enableSorting
        />
      </div>
    </div>
  );
};

export default ReportsPage;
