import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Axios from "../../../axiosConfig/axiosConfig";

const initialState = {
  isLoading: false,
  isError: "",
  criticalThreatsSummaryData: {},
  threatLandscapeData: {},
  trendOverTimeData: {},
  recentThreadsData: {},
  actionStatusData: {},
  reportData: {},
};

export const criticalThreatsSummaryApi = createAsyncThunk(
  "dashboard/get-critical-threats-summary",
  (dataToPost) => {
    return Axios(
      "brandfence/api/v1/dashboard/get-critical-threats-summary",
      "post",
      dataToPost
    );
  }
);

export const threatLandscapeApi = createAsyncThunk(
  "get-threat-landscape",
  (dataToPost) => {
    return Axios(
      "brandfence/api/v1/dashboard/get-threat-landscape",
      "post",
      dataToPost
    );
  }
);

export const trendOverTimeApi = createAsyncThunk(
  "get-trend-over-time",
  (dataToPost) => {
    return Axios(
      "brandfence/api/v1/dashboard/get-trend-over-time",
      "post",
      dataToPost
    );
  }
);

export const actionStatusApi = createAsyncThunk(
  "get-action-status",
  (dataToPost) => {
    return Axios(
      "brandfence/api/v1/dashboard/get-action-status",
      "post",
      dataToPost
    );
  }
);

export const recentThreadsApi = createAsyncThunk(
  "get-recent-threads",
  (dataToPost) => {
    return Axios(
      "brandfence/api/v1/dashboard/get-recent-threads",
      "post",
      dataToPost
    );
  }
);  

// NEW AI INSIGHT API
export const aiInsightsApi = createAsyncThunk(
  "get-ai-insight",
  (client) => {
    return Axios(
      `brandfence/api/v1/dashboard/get-ai-insight?client=${client}`,
      "get"
    );
  }
);

export const brandfenceReportApi = createAsyncThunk(
  "dashboard/get-report",
  (dataToPost) => {
    return Axios("brandfence/api/v1/dashboard/get-report", "post", dataToPost);
  }
);

export const overviewDashboardSlice = createSlice({
  name: "OverviewDashboard",
  initialState,
  reducers: {
    changeError(state, action) {
      state.isError = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(criticalThreatsSummaryApi.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(criticalThreatsSummaryApi.fulfilled, (state, action) => {
        // console.log("Fulfilled data:", action.payload.data.data);
        state.isLoading = false;
        state.isError = "";
        state.criticalThreatsSummaryData = action.payload.data.data;
      })

      .addCase(criticalThreatsSummaryApi.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(threatLandscapeApi.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(threatLandscapeApi.fulfilled, (state, action) => {
        // console.log("Fulfilled data:", action.payload.data.data);
        state.isLoading = false;
        state.isError = "";
        state.threatLandscapeData = action.payload.data.data;
      })

      .addCase(threatLandscapeApi.rejected, (state) => {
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
      .addCase(actionStatusApi.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(actionStatusApi.fulfilled, (state, action) => {
        // console.log("Fulfilled data:", action.payload.data.data);
        state.isLoading = false;
        state.isError = "";
        state.actionStatusData = action.payload.data.data;
      })

      .addCase(actionStatusApi.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(recentThreadsApi.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(recentThreadsApi.fulfilled, (state, action) => {
        // console.log("Fulfilled data:", action.payload.data.data);
        state.isLoading = false;
        state.isError = "";
        state.recentThreadsData = action.payload.data.data;
      })

      .addCase(recentThreadsApi.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(brandfenceReportApi.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(brandfenceReportApi.fulfilled, (state, action) => {
        // console.log("Fulfilled data:", action.payload.data.data);
        state.isLoading = false;
        state.isError = "";
        state.reportData = action.payload.data.data;
      })
      .addCase(brandfenceReportApi.rejected, (state) => {
        state.isLoading = false;
      });
      builder
  .addCase(aiInsightsApi.pending, (state) => {
    state.isLoading = true;
  })
  .addCase(aiInsightsApi.fulfilled, (state, action) => {
    state.isLoading = false;
    state.isError = "";
    state.aiInsightsData = action.payload.data.data;
  })
  .addCase(aiInsightsApi.rejected, (state) => {
    state.isLoading = false;
  });

  },
});

export const { changeError } = overviewDashboardSlice.actions;

export default overviewDashboardSlice.reducer;
