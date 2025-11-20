/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { createSlice } from '@reduxjs/toolkit';

const INITIAL_REPORT_HISTORY = {
  isLoading: false,
  data: null,
  error: null,
};

const reportHistorySlice = createSlice({
  name: 'reportHistory',
  initialState: INITIAL_REPORT_HISTORY,
  reducers: {
    fetchReportHistory(state, _action) {
      state.isLoading = true;
    },
    fetchReportHistorySuccess(state, action) {
      state.isLoading = false;
      state.data = action.payload;
      state.error = null;
    },
    fetchReportHistoryFailure(state, action) {
      state.isLoading = false;
      state.data = null;
      state.error = action.payload;
    },
  },
});

export const {
  fetchReportHistory,
  fetchReportHistorySuccess,
  fetchReportHistoryFailure,
} = reportHistorySlice.actions;
export const reportHistoryReducer = reportHistorySlice.reducer;

const INITIAL_RISKY_VENDOR_STAT = {
  isLoading: false,
  data: null,
  error: null,
};

const reportDownloadSlice = createSlice({
  name: 'ReportDownload',
  initialState: INITIAL_RISKY_VENDOR_STAT,
  reducers: {
    fetchReportDownload(state) {
      state.isLoading = true;
    },
    fetchReportDownloadSuccess(state, action) {
      state.isLoading = false;
      state.data = action.payload;
      state.error = null;
    },
    fetchReportDownloadFailure(state, action) {
      state.isLoading = false;
      state.data = null;
      state.error = action.payload;
    },
  },
});

export const {
  fetchReportDownload,
  fetchReportDownloadSuccess,
  fetchReportDownloadFailure,
} = reportDownloadSlice.actions;
export const reportDownloadReducer = reportDownloadSlice.reducer;

const INITIAL_THREAT_DISTRIBUTION_STAT = {
  isLoading: false,
  data: null,
  error: null,
};

const reportGenerateSlice = createSlice({
  name: 'ReportGenerate',
  initialState: INITIAL_THREAT_DISTRIBUTION_STAT,
  reducers: {
    fetchReportGenerate(state, _action) {
      state.isLoading = true;
    },
    fetchReportGenerateSuccess(state, action) {
      state.isLoading = false;
      state.data = action.payload;
      state.error = null;
    },
    fetchReportGenerateFailure(state, action) {
      state.isLoading = false;
      state.data = null;
      state.error = action.payload;
    },
  },
});

export const {
  fetchReportGenerate,
  fetchReportGenerateSuccess,
  fetchReportGenerateFailure,
} = reportGenerateSlice.actions;
export const reportGenerateReducer = reportGenerateSlice.reducer;
