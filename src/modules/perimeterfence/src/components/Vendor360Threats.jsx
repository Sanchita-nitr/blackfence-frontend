import React, { useState, useMemo } from 'react';
import { useSelector } from 'react-redux';
import DataGridTable from './ui/dataGridTable';
import { vendor360columns } from '../lib/utils/tableColumnDef';
import Vendor360Filters from './Vendor360Filters';
import Pagination from './ui/pagination';
import VendorThreatDetailsCard from './cards/VendorThreatDetailsCard';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Export } from './ui/exportbutton';
import SelectedCountBanner from './SelectedCountBanner';
import ExportVendorData from './cards/ExportVendorData';

const Vendor360Threats = ({ threatType }) => {
  const { data, isLoading } = useSelector(
    (state) => state.VendorDetails
  );

  const [dateRange, setDateRange] = useState(null);
  const [severities, setSeverities] = useState([]);
  const [assets, setAssets] = useState([]);
  const [pageIndex, setPageIndex] = useState(0);
  const [selectedRow, setSelectedRow] = useState(null);
  const [showDetailsCard, setShowDetailsCard] = useState(false);

  const [selectedRows, setSelectedRows] = useState(null);
  const [showExportModal, setShowExportModal] = useState(false);
  const [allSelected, setAllSelected] = useState(false);

  const pageSize = 10;

  const filterData = useMemo(() => {
    if (!data?.records) {
      return { severityList: [], assetList: [] };
    }

    const severitySet = new Set();
    const assetSet = new Set();

    data.records.forEach((record) => {
      if (record.severity) severitySet.add(record.severity);
      if (record.service) assetSet.add(record.service);
    });

    return {
      severityList: Array.from(severitySet),
      assetList: Array.from(assetSet),
    };
  }, [data?.records]);

  const filteredRecords = useMemo(() => {
    if (!data?.records) return [];

    return data.records.filter((record) => {
      const matchesSeverity =
        severities.length === 0 || (record.severity && severities.includes(record.severity));

      const matchesAsset =
        assets.length === 0 || (record.url && assets.includes(record.url));

      const matchesDate =
        !dateRange ||
        !record.date || 
        (new Date(record.date) >= dateRange.from &&
          new Date(record.date) <= dateRange.to);

      const matchesThreatType = 
        !threatType || 
        (record.threattype && record.threattype.toUpperCase() === threatType.toUpperCase());

      return matchesSeverity && matchesAsset && matchesDate && matchesThreatType;
    });
  }, [data?.records, severities, assets, dateRange, threatType]);

  const paginatedData = useMemo(() => {
    const startIndex = pageIndex * pageSize;
    const endIndex = startIndex + pageSize;
    return filteredRecords.slice(startIndex, endIndex);
  }, [filteredRecords, pageIndex, pageSize]);

  const handleRowClick = (rowData) => {
    setSelectedRow(rowData);
    setShowDetailsCard(true);
  };

  const handleCloseDetails = () => {
    setShowDetailsCard(false);
    setSelectedRow(null);
  };

  const handleApplyFilters = () => {
    console.log('Applying filters:', { dateRange, severities, assets });
    setPageIndex(0);
  };

  const handleClearFilters = () => {
    setDateRange(null);
    setSeverities([]);
    setAssets([]);
    setPageIndex(0);
  };

  const handleFiltersChange = ({ dateRange: newDateRange }) => {
    setDateRange(newDateRange);
  };

  const totalRows = filteredRecords.length;
  const from = totalRows === 0 ? 0 : pageIndex * pageSize + 1;
  const to = Math.min((pageIndex + 1) * pageSize, totalRows);

  const handlePageChange = (newPageIndex) => {
    setPageIndex(newPageIndex);
  };

  const handleExportSuccess = () => {
    toast.success('Threat Data Export In Progress!');
  };

  if (isLoading) {
    return (
      <div className='flex items-center justify-center h-screen'>
        <p className='text-lg text-gray-600'>Loading vendor data...</p>
      </div>
    );
  }

  return (
    <>
      <div className='bg-white shadow-md rounded-[10px] p-6 h-full relative'>
        <Vendor360Filters
          data={filterData}
          dateRange={dateRange}
          severities={severities}
          assets={assets}
          onSeverityChange={setSeverities}
          onAssetChange={setAssets}
          onFiltersChange={handleFiltersChange}
          onApplyFilters={handleApplyFilters}
          onClearFilters={handleClearFilters}
        />

        <div className='flex items-center justify-between mt-4'>
          <div className='flex items-center'>
            {selectedRows && selectedRows.length > 0 && (
              <Export onClick={() => setShowExportModal(true)} />
            )}
          </div>

          <div className='flex-1 flex justify-center'>
            {selectedRows && selectedRows.length > 0 && (
              <SelectedCountBanner
                selectedCount={selectedRows.length}
                pageSize={pageSize}
                totalVendors={totalRows}
                onClearSelection={() => {
                  setSelectedRows([]);
                  setAllSelected(false);
                }}
                onSelectAllAcrossPages={() => setAllSelected(true)}
              />
            )}
          </div>

          <div className='flex justify-end items-center'>
            <Pagination
              from={from}
              to={to}
              totalRows={totalRows}
              pageIndex={pageIndex}
              onPageChange={handlePageChange}
            />
          </div>
        </div>

        <DataGridTable
          enableSorting
          enableRowSelection
          columns={vendor360columns}
          data={paginatedData}
          onRowClick={handleRowClick}
          onGetSelectedRow={(rows) => {
            setSelectedRows(
              rows.map((row, index) => 
                row._id || `${row.vendorName}-${row.url}-${row.severity}-${index}`
              )
            );
            if (rows.length === 0) setAllSelected(false);
          }}
        />

        <ToastContainer position='top-right' autoClose={3000} />
      </div>

      {showExportModal && (
        <ExportVendorData
          open={showExportModal}
          onClose={() => setShowExportModal(false)}
          selectedRows={selectedRows || []}
          isAllSelected={allSelected}
          onExportSuccess={handleExportSuccess}
        />
      )}

      {showDetailsCard && selectedRow && (
        <VendorThreatDetailsCard
          onClose={handleCloseDetails}
          rowData={selectedRow}
        />
      )}
    </>
  );
};

export default Vendor360Threats;
