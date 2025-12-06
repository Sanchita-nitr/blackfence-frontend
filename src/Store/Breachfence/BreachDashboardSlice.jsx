import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Axios from "../../axiosConfig/axiosConfig";

const initialState = {
  isLoading: false,
  isError: "",
  leaksSummaryData: {},
  leaksBreakdownData: {},
  leakSourceDistributionData: {},
  trendOverTimeData: {},
  dataExposureData: {},
  malewareLogsInsightsData: {},
  recentDataLeaksData: {},
};

export const leaksSummaryApi = createAsyncThunk(
  "dashboard/get-leaks-summary",
  (dataToPost) => {
    return Axios(
      "breachfence/api/v1/dashboard/get-leaks-summary",
      "post",
      dataToPost
    );
  }
);

export const leaksBreakdownApi = createAsyncThunk(
  "get-leaks-breakdown",
  (dataToPost) => {
    return Axios(
      "breachfence/api/v1/dashboard/get-leaks-breakdown",
      "post",
      dataToPost
    );
  }
);

export const leakSourceDistributionApi = createAsyncThunk(
  "get-leak-source-distribution",
  (dataToPost) => {
    return Axios(
      "breachfence/api/v1/dashboard/get-leak-source-distribution",
      "post",
      dataToPost
    );
  }
);

export const trendOverTimeApi = createAsyncThunk(
  "get-trend-over-time",
  (dataToPost) => {
    return Axios(
      "breachfence/api/v1/dashboard/get-trend-over-time",
      "post",
      dataToPost
    );
  }
);

export const dataExposureApi = createAsyncThunk(
  "get-data-exposure",
  (dataToPost) => {
    return Axios(
      "breachfence/api/v1/dashboard/get-data-exposure",
      "get",
      dataToPost
    );
  }
);

export const malwareLogsInsightsApi = createAsyncThunk(
  "get-malware-logs-insights",
  (dataToPost) => {
    return Axios(
      "breachfence/api/v1/dashboard/get-malware-logs-insights",
      "get",
      dataToPost
    );
  }
);

export const recentDataLeakApi = createAsyncThunk(
  "get-recent-data-leak",
  (dataToPost) => {
    return Axios(
      "breachfence/api/v1/dashboard/get-recent-data-leaks",
      "post",
      dataToPost
    );
  }
);

export const breachfenceReportApi = createAsyncThunk(
  "dashboard/get-report",
  (dataToPost) => {
    return Axios("breachfence/api/v1/dashboard/get-report", "post", dataToPost);
  }
);

export const breachOverviewDashboardSlice = createSlice({
  name: "BreachOverviewDashboard",
  initialState,
  reducers: {
    changeError(state, action) {
      state.isError = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(leaksSummaryApi.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(leaksSummaryApi.fulfilled, (state, action) => {
        // console.log("leaksSummaryApi Fulfilled data:", action.payload.data.data);
        state.isLoading = false;
        state.isError = "";
        state.leaksSummaryData = action.payload.data.data;
      })
      .addCase(leaksSummaryApi.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(leaksBreakdownApi.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(leaksBreakdownApi.fulfilled, (state, action) => {
        // console.log("Fulfilled data:", action.payload.data.data);
        state.isLoading = false;
        state.isError = "";
        state.leaksBreakdownData = action.payload.data.data;
      })
      .addCase(leaksBreakdownApi.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(leakSourceDistributionApi.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(leakSourceDistributionApi.fulfilled, (state, action) => {
        // console.log("Fulfilled data:", action.payload.data.data);
        state.isLoading = false;
        state.isError = "";
        state.leakSourceDistributionData = action.payload.data.data;
      })
      .addCase(leakSourceDistributionApi.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(trendOverTimeApi.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(trendOverTimeApi.fulfilled, (state, action) => {
        // console.log("Fulfilled data:", action.payload.data.data);
        state.isLoading = false;
        state.isError = "";
        state.trendOverTimeData = action.payload.data.data;
      })
      .addCase(trendOverTimeApi.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(dataExposureApi.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(dataExposureApi.fulfilled, (state, action) => {
        // console.log("Fulfilled data:", action.payload.data.data);
        state.isLoading = false;
        state.isError = "";
        state.dataExposureData = action.payload.data.data;
      })
      .addCase(dataExposureApi.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(malwareLogsInsightsApi.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(malwareLogsInsightsApi.fulfilled, (state, action) => {
        // console.log("Fulfilled data:", action.payload.data.data);
        state.isLoading = false;
        state.isError = "";
        state.malewareLogsInsightsData = action.payload.data.data;
      })
      .addCase(malwareLogsInsightsApi.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(recentDataLeakApi.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(recentDataLeakApi.fulfilled, (state, action) => {
        // console.log("Fulfilled data:", action.payload.data.data);
        state.isLoading = false;
        state.isError = "";
        state.recentDataLeaksData = action.payload.data.data;
      })
      .addCase(recentDataLeakApi.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(breachfenceReportApi.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(breachfenceReportApi.fulfilled, (state, action) => {
        // console.log("Fulfilled data:", action.payload.data.data);
        state.isLoading = false;
        state.isError = "";
        state.reportData = action.payload.data.data;
      })
      .addCase(breachfenceReportApi.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export const { changeError } = breachOverviewDashboardSlice.actions;

export default breachOverviewDashboardSlice.reducer;
