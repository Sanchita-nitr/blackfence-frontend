/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import debounce from 'lodash/debounce';
import { vendorDirectoryTableColumns } from '../lib/utils/tableColumnDef';
import DataGridTable from '../components/ui/dataGridTable';
import Pagination from '../components/ui/pagination';
import { useDispatch, useSelector } from 'react-redux';
import { fetchVendorListStat } from '../store/dashboard/reducer';
import { Box, FormControl } from '@mui/material';
import { CalendarDays, Search } from 'lucide-react';
import MultiSelectDropdown from '../components/ui/multiSelectDropdown';
import SelectDateCard from '../components/cards/selectDateCard';
import { Export } from '../components/ui/exportbutton';
import SelectedCountBanner from '../components/SelectedCountBanner';
import ExportVendorData from '../components/cards/ExportVendorData';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ClearFiltersButton from '../components/ui/clearFiltersButton';

const emptyArray = [];

// Vendor Directory Header Component with dynamic search
const VendorDirectoryHeader = ({ searchTerm, onSearchChange }) => {
  return (
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-xl font-semibold text-gray-900">Vendor Directory</h2>
      <div className="relative w-80">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
        <input
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full h-10 pl-9 pr-3 bg-gray-100 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          placeholder="Search vendors..."
          aria-label="Search vendors"
        />
      </div>
    </div>
  );
};

const VendorDirectoryFilterControls = ({
  dateRange,
  onDateChange,
  showDateSelector,
  setShowDateSelector,
  selectedSeverities,
  onSeverityChange,
  selectedVendors,
  onVendorChange,
  selectedCountries,
  onCountryChange,
  selectedIndustries,
  onIndustryChange,
  onReset,
  hasActiveFilters,
  data,
  tempSelectedSeverities,
  tempSelectedVendors,
  tempSelectedCountries,
  tempSelectedIndustries,
  tempDateRange,
  setTempSelectedSeverities,
  setTempSelectedVendors,
  setTempSelectedCountries,
  setTempSelectedIndustries,
  setTempDateRange,
  onApplyFilters,
}) => {
  const formatDateRange = useCallback(
    (range) => {
      if (!range) {
        return (
          <span className="flex items-center gap-2 text-sm text-gray-800">
            <CalendarDays className="size-4" />
            Select Date
          </span>
        );
      }
      const from = range.from.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
      const to = range.to.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
      return (
        <span className="flex items-center gap-2 text-sm text-gray-800">
          <CalendarDays className="size-4" />
          {from} - {to}
        </span>
      );
    },
    []
  );

  const handleSelectDate = useCallback(() => {
    setShowDateSelector(true);
  }, [setShowDateSelector]);

  const handleCloseDateCard = useCallback(() => {
    setShowDateSelector(false);
  }, [setShowDateSelector]);

  const getAllowedSeverities = (severityList = []) => {
    const allowedSeverities = ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW', 'INFO', 'INFORMATIONAL'];
    return severityList
      .filter(
        (severity) =>
          severity !== '' && allowedSeverities.includes(severity.toUpperCase())
      )
      .filter(
        (severity, index, self) =>
          self.findIndex((s) => s.toUpperCase() === severity.toUpperCase()) === index
      )
      .sort((a, b) => {
        const order = ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW', 'INFO', 'INFORMATIONAL'];
        return order.indexOf(a.toUpperCase()) - order.indexOf(b.toUpperCase());
      });
  };

  return (
    <div className="flex gap-4 items-start flex-wrap">
      <div className="relative z-10">
        <Box className="w-[250px]">
          <FormControl fullWidth size="small">
            <Box
              onClick={handleSelectDate}
              className="w-[250px] h-9 flex items-center gap-[18px] px-[9px] py-[8.5px] text-sm text-black/90 rounded-lg border border-[#E4E4E4] cursor-pointer overflow-hidden whitespace-nowrap text-ellipsis hover:border-black"
              role="button"
              aria-label="Select date range"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  handleSelectDate();
                }
              }}
            >
              {formatDateRange(tempDateRange)}
            </Box>
          </FormControl>
        </Box>
        {showDateSelector && (
          <div className="absolute top-full left-0 mt-2 z-50">
            <SelectDateCard
              onDateChange={setTempDateRange}
              onClose={handleCloseDateCard}
              initialFrom={tempDateRange?.from}
              initialTo={tempDateRange?.to}
            />
          </div>
        )}
      </div>

      {data?.industryList?.length > 0 && (
        <MultiSelectDropdown
          label="Industry"
          value={tempSelectedIndustries}
          options={data.industryList}
          onChange={setTempSelectedIndustries}
          width="200px"
        />
      )}

      {data?.countryList?.length > 0 && (
        <MultiSelectDropdown
          label="Country"
          value={tempSelectedCountries}
          options={data.countryList}
          onChange={setTempSelectedCountries}
          width="200px"
          placeholder="Select Country"
        />
      )}

      {data?.severityList && getAllowedSeverities(data.severityList).length > 0 && (
        <MultiSelectDropdown
          label="Severity"
          value={tempSelectedSeverities}
          options={getAllowedSeverities(data.severityList)}
          onChange={setTempSelectedSeverities}
          width="200px"
        />
      )}

      {data?.vendorList?.length > 0 && (
        <MultiSelectDropdown
          label="Vendor"
          value={tempSelectedVendors}
          options={data.vendorList}
          onChange={setTempSelectedVendors}
          width="200px"
          enableSearch={true}
        />
      )}

      <button
        className="px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer w-24 h-9"
        onClick={onApplyFilters}
      >
        Apply
      </button>

      <ClearFiltersButton onClick={onReset} />
    </div>
  );
};

const VendorDirectoryPage = () => {
  const dispatch = useDispatch();
  const { data } = useSelector((state) => state.vendorListStat);
  const [pageIndex, setPageIndex] = useState(0);
  const pageSize = 10;
  const [selectedRows, setSelectedRows] = useState(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');

  const [tempSelectedSeverities, setTempSelectedSeverities] = useState(['Critical', 'High']);
  const [tempSelectedVendors, setTempSelectedVendors] = useState([]);
  const [tempSelectedCountries, setTempSelectedCountries] = useState([]);
  const [tempSelectedIndustries, setTempSelectedIndustries] = useState([]);
  const [tempDateRange, setTempDateRange] = useState(null);

  const [selectedSeverities, setSelectedSeverities] = useState(['Critical', 'High']);
  const [selectedVendors, setSelectedVendors] = useState([]);
  const [selectedCountries, setSelectedCountries] = useState([]);
  const [selectedIndustries, setSelectedIndustries] = useState([]);
  const [dateRange, setDateRange] = useState(null);

  const [showDateSelector, setShowDateSelector] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [allSelected, setAllSelected] = useState(false);

  const hasActiveFilters =
    selectedSeverities.length > 0 ||
    selectedVendors.length > 0 ||
    selectedCountries.length > 0 ||
    selectedIndustries.length > 0 ||
    dateRange !== null ||
    searchTerm.trim() !== '';

  const debouncedSearchChange = useMemo(
    () =>
      debounce((value) => {
        setDebouncedSearchTerm(value);
        setPageIndex(0);
        dispatch(
          fetchVendorListStat({
            offset: 0,
            limit: pageSize,
            q: value.trim() ? value : undefined,
            severity: selectedSeverities.length > 0 ? selectedSeverities : ['Critical', 'High'],
            vendorName: selectedVendors.length > 0 ? selectedVendors : undefined,
            startDate: dateRange ? dateRange.from.toISOString() : undefined,
            endDate: dateRange ? dateRange.to.toISOString() : undefined,
            country: selectedCountries.length > 0 ? selectedCountries : undefined,
            industry: selectedIndustries.length > 0 ? selectedIndustries : undefined,
          })
        );
      }, 500),
    [dispatch, pageSize, selectedSeverities, selectedVendors, dateRange, selectedCountries, selectedIndustries]
  );

  const handleSearchChange = (value) => {
    setSearchTerm(value);
    debouncedSearchChange(value);
  };

  const fetchData = useCallback((params) => {
    dispatch(fetchVendorListStat(params));
  }, [dispatch]);

  const handlePageChange = useCallback(
    (newPageIndex) => {
      setPageIndex(newPageIndex);
      fetchData({
        offset: newPageIndex * pageSize,
        limit: pageSize,
        q: debouncedSearchTerm.trim() ? debouncedSearchTerm : undefined,
        severity: selectedSeverities.length > 0 ? selectedSeverities : undefined,
        vendorName: selectedVendors.length > 0 ? selectedVendors : undefined,
        startDate: dateRange ? dateRange.from.toISOString() : undefined,
        endDate: dateRange ? dateRange.to.toISOString() : undefined,
        country: selectedCountries.length > 0 ? selectedCountries : undefined,
        industry: selectedIndustries.length > 0 ? selectedIndustries : undefined,
      });
    },
    [fetchData, pageSize, debouncedSearchTerm, selectedSeverities, selectedVendors, dateRange, selectedCountries, selectedIndustries]
  );

  const handleApplyFilters = () => {
    setSelectedSeverities(tempSelectedSeverities);
    setSelectedVendors(tempSelectedVendors);
    setSelectedCountries(tempSelectedCountries);
    setSelectedIndustries(tempSelectedIndustries);
    setDateRange(tempDateRange);

    setPageIndex(0);

    fetchData({
      offset: 0,
      limit: pageSize,
      q: debouncedSearchTerm.trim() ? debouncedSearchTerm : undefined,
      severity: tempSelectedSeverities.length > 0 ? tempSelectedSeverities : undefined,
      vendorName: tempSelectedVendors.length > 0 ? tempSelectedVendors : undefined,
      startDate: tempDateRange ? tempDateRange.from.toISOString() : undefined,
      endDate: tempDateRange ? tempDateRange.to.toISOString() : undefined,
      country: tempSelectedCountries.length > 0 ? tempSelectedCountries : undefined,
      industry: tempSelectedIndustries.length > 0 ? tempSelectedIndustries : undefined,
    });
  };

  const handleReset = () => {
    setTempSelectedSeverities(['Critical', 'High']);
    setTempSelectedVendors([]);
    setTempSelectedCountries([]);
    setTempSelectedIndustries([]);
    setTempDateRange(null);

    setSelectedSeverities(['Critical', 'High']);
    setSelectedVendors([]);
    setSelectedCountries([]);
    setSelectedIndustries([]);
    setDateRange(null);

    setSearchTerm('');
    setDebouncedSearchTerm('');

    setPageIndex(0);

    fetchData({
      offset: 0,
      limit: pageSize,
      severity: ['Critical', 'High'],
    });
  };

  const handleDateChange = (range) => {
    setTempDateRange(range);
    setShowDateSelector(false);
  };

  useEffect(() => {
    setTempSelectedSeverities(selectedSeverities);
    setTempSelectedVendors(selectedVendors);
    setTempSelectedCountries(selectedCountries);
    setTempSelectedIndustries(selectedIndustries);
    setTempDateRange(dateRange);
  }, [selectedSeverities, selectedVendors, selectedCountries, selectedIndustries, dateRange]);

  useEffect(() => {
    fetchData({
      offset: 0,
      limit: pageSize,
      severity: ['Critical', 'High'],
    });
  }, [fetchData, pageSize]);

  useEffect(() => {
    return () => {
      debouncedSearchChange.cancel();
    };
  }, [debouncedSearchChange]);

  const handleExportSuccess = () => {
    toast.success('Vendor Data Export In Progress!');
  };

  const totalRows = data?.total ?? 0;
  const from = totalRows === 0 ? 0 : pageIndex * pageSize + 1;
  const to = Math.min((pageIndex + 1) * pageSize, totalRows);

  return (
    <>
      <div className="rounded-[.625rem] bg-white shadow-[0px_2px_6px_0px_#0000000F] flex flex-col p-6 my-12">
        <VendorDirectoryHeader
          searchTerm={searchTerm}
          onSearchChange={handleSearchChange}
        />

        <div className="px-5 mb-4">
          <VendorDirectoryFilterControls
            dateRange={dateRange}
            onDateChange={handleDateChange}
            showDateSelector={showDateSelector}
            setShowDateSelector={setShowDateSelector}
            selectedSeverities={selectedSeverities}
            onSeverityChange={setSelectedSeverities}
            selectedVendors={selectedVendors}
            onVendorChange={setSelectedVendors}
            selectedCountries={selectedCountries}
            onCountryChange={setSelectedCountries}
            selectedIndustries={selectedIndustries}
            onIndustryChange={setSelectedIndustries}
            onReset={handleReset}
            hasActiveFilters={hasActiveFilters}
            data={data}
            tempSelectedSeverities={tempSelectedSeverities}
            tempSelectedVendors={tempSelectedVendors}
            tempSelectedCountries={tempSelectedCountries}
            tempSelectedIndustries={tempSelectedIndustries}
            tempDateRange={tempDateRange}
            setTempSelectedSeverities={setTempSelectedSeverities}
            setTempSelectedVendors={setTempSelectedVendors}
            setTempSelectedCountries={setTempSelectedCountries}
            setTempSelectedIndustries={setTempSelectedIndustries}
            setTempDateRange={setTempDateRange}
            onApplyFilters={handleApplyFilters}
          />
        </div>

        <div className="px-4 flex items-center justify-between mt-4">
          <div className="flex items-center text-md text-gray-600">
            {selectedRows?.length > 0 && <Export onClick={() => setShowExportModal(true)} />}
          </div>

          <div className="flex-1 flex justify-center">
            {selectedRows?.length > 0 && (
              <SelectedCountBanner
                selectedCount={selectedRows.length}
                pageSize={pageSize}
                totalVendors={data?.total ?? 0}
                onClearSelection={() => setSelectedRows([])}
                onSelectAllAcrossPages={() => setAllSelected(true)}
              />
            )}
          </div>

          <Pagination
            from={from}
            to={to}
            totalRows={totalRows}
            pageIndex={pageIndex}
            onPageChange={handlePageChange}
          />
        </div>

        <DataGridTable
          data={data?.vendors || emptyArray}
          columns={vendorDirectoryTableColumns}
          enableRowSelection
          enableSorting
          onGetSelectedRow={(e) => {
            setSelectedRows(e.map((row) => row.vendorName));
            if (e.length === 0) setAllSelected(false);
          }}
        />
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

      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
};

export default VendorDirectoryPage;
