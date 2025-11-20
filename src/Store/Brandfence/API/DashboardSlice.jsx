import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Axios from "../../../axiosConfig/axiosConfig";

export const criticalThreatsSummary = createAsyncThunk(
  "dashboard/get-critical-threats-summary",
  (dataToPost) => {
    return Axios(
      "brandfence/api/v1/dashboard/get-critical-threats-summary",
      "post",
      dataToPost
    );
  }
);

export const overviewDashboardSlice = createSlice({
  name: "OverviewDashboard",
  initialState: {
    isLoading: false,
    isError: "",
  },
  reducers: {
    changeError(state, action) {
      state.isError = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(criticalThreatsSummary.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(criticalThreatsSummary.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = "";
      })
      .addCase(criticalThreatsSummary.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export const { changeError } = overviewDashboardSlice.actions;

export default overviewDashboardSlice.reducer;
