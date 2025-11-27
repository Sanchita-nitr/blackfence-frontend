import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Axios from "../../axiosConfig/axiosConfig";

const initialState = {
  isLoading: false,
  isError: "",
  leaksData: {},
  leaksFilterData: {},
  threatsExportData: {},
};

export const leaksApi = createAsyncThunk(
  "data-leaks/getleaks",
  (dataToPost) => {
    return Axios("breachfence/api/v1/data-leaks/getleaks", "post", dataToPost);
  }
);

export const leaksFilterApi = createAsyncThunk(
  "data-leaks/get-leak-filters",
  (dataToPost) => {
    return Axios(
      "breachfence/api/v1/data-leaks/get-leak-filters",
      "post",
      dataToPost
    );
  }
);

export const threatsExportApi = createAsyncThunk(
  "data-leaks/get-export-data",
  (dataToPost) => {
    return Axios(
      "breachfence/api/v1/data-leaks/get-export-data",
      "post",
      dataToPost
    );
  }
);

export const breachThreatsIntelligenceSlice = createSlice({
  name: "BreachThreatsIntelligence",
  initialState,
  reducers: {
    changeError(state, action) {
      state.isError = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(leaksApi.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(leaksApi.fulfilled, (state, action) => {
        // console.log("Fulfilled data:", action.payload.data.data);
        state.isLoading = false;
        state.isError = "";
        state.leaksData = action.payload.data.data;
      })
      .addCase(leaksApi.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(leaksFilterApi.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(leaksFilterApi.fulfilled, (state, action) => {
        // console.log("Fulfilled data:", action.payload.data.data);
        state.isLoading = false;
        state.isError = "";
        state.leaksFilterData = action.payload.data.data;
      })
      .addCase(leaksFilterApi.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(threatsExportApi.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(threatsExportApi.fulfilled, (state, action) => {
        // console.log("Fulfilled data:", action.payload.data.data);
        state.isLoading = false;
        state.isError = "";
        state.threatsExportData = action.payload.data.data;
      })
      .addCase(threatsExportApi.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export const { changeError } = breachThreatsIntelligenceSlice.actions;

export default breachThreatsIntelligenceSlice.reducer;
