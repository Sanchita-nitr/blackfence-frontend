import { useEffect, useState } from 'react';
import ThreatInboxHeadercard from '../components/cards/ThreatInboxHeadercard';
import DataGridTable from '../components/ui/dataGridTable';
import { threatInboxColumns } from '../lib/utils/tableColumnDef';
import { fetchAllVendor } from '../store/dashboard/reducer';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import 'react-toastify/dist/ReactToastify.css';
import Pagination from '../components/ui/pagination';
import VendorThreatDetailsCard from '../components/cards/VendorThreatDetailsCard'; 

const ThreatInboxPage = () => {
  const [globalFilter, setGlobalFilter] = useState('');
  const [dateRange, setDateRange] = useState(null);
  const [severities, setSeverities] = useState([]);
  const [threats, setThreats] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [groupByVendor] = useState(false);

  const { data } = useSelector((state) => state.allVendors);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [pageIndex, setPageIndex] = useState(0);
  const pageSize = 10;
  const [selectedRow, setSelectedRow] = useState(null);
  const [showDetailsCard, setShowDetailsCard] = useState(false);

  const handlePageChange = (newPageIndex) => {
    setPageIndex(newPageIndex);
    dispatch(
      fetchAllVendor({
        offset: newPageIndex * pageSize,
        limit: pageSize,
        q: globalFilter.trim() !== '' ? globalFilter : undefined,
        startDate: dateRange ? dateRange.from.toISOString() : undefined,
        endDate: dateRange ? dateRange.to.toISOString() : undefined,
        severity: severities.length > 0 ? severities : undefined,
        details: threats.length > 0 ? threats : undefined,
        vendorName: vendors.length > 0 ? vendors.join(',') : undefined,
      })
    );
  };

  useEffect(() => {
    dispatch(
      fetchAllVendor({
        offset: pageIndex * pageSize,
        limit: pageSize,
        q: globalFilter.trim() !== '' ? globalFilter : undefined,
        startDate: dateRange ? dateRange.from.toISOString() : undefined,
        endDate: dateRange ? dateRange.to.toISOString() : undefined,
        severity: severities.length > 0 ? severities : undefined,
        details: threats.length > 0 ? threats : undefined,
        vendorName: vendors.length > 0 ? vendors.join(',') : undefined,
      })
    );
  }, [dispatch, globalFilter, dateRange, severities, threats, vendors, pageIndex]);

  const handleFiltersChange = (filters) => {
    setGlobalFilter(filters.searchQuery || '');
    setDateRange(filters.dateRange || null);
    setSeverities(filters.severities || []);
    setThreats(filters.threats || []);
    setVendors(filters.vendors || []);
  };

  const handleGroupByVendor = () => {
    navigate('/vendors/grouped');
  };

  const totalRows = data?.total ?? 0;
  const from = totalRows === 0 ? 0 : pageIndex * pageSize + 1;
  const to = Math.min((pageIndex + 1) * pageSize, totalRows);

  const handleRowClick = (rowData) => {
    setSelectedRow(rowData);
    setShowDetailsCard(true);
  };

  const handleCloseDetails = () => {
    setSelectedRow(null);
    setShowDetailsCard(false);
  };

  return (
    <div className='rounded-[.625rem] bg-white shadow-[0px_2px_6px_0px_#0000000F] flex flex-col p-6 my-12'>
      <ThreatInboxHeadercard
        onFiltersChange={handleFiltersChange}
        groupByVendor={groupByVendor}
        onToggleGroupByVendor={handleGroupByVendor}
      />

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
        enableSorting
        columns={threatInboxColumns}
        data={data?.records || []}
        onRowClick={handleRowClick}
      />

      {showDetailsCard && selectedRow && (
        <VendorThreatDetailsCard
          onClose={handleCloseDetails}
          rowData={selectedRow}
        />
      )}
    </div>
  );
};

export default ThreatInboxPage;
