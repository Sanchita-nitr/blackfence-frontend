import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Axios from "../../../axiosConfig/axiosConfig";

const initialState = {
  isLoading: false,
  isError: "",
  threatsData: {},
  selectedThreatsData: {},
  threatsFilterData: {},
  threatsExportData: {},
};

export const threatsApi = createAsyncThunk(
  "threats-data/getthreats",
  (dataToPost) => {
    return Axios(
      "brandfence/api/v1/threats-data/getthreats",
      "post",
      dataToPost
    );
  }
);

export const selectedThreatsApi = createAsyncThunk(
  "threats-data/get-selected-threat",
  (dataToPost) => {
    return Axios(
      "brandfence/api/v1/threats-data/get-selected-threat",
      "post",
      dataToPost
    );
  }
);

export const threatsFilterApi = createAsyncThunk(
  "threats-data/get-threats-filters",
  (dataToPost) => {
    return Axios(
      "brandfence/api/v1/threats-data/get-threats-filters",
      "get",
      dataToPost
    );
  }
);

export const threatsExportApi = createAsyncThunk(
  "threats-data/threats-export",
  (dataToPost) => {
    return Axios(
      "brandfence/api/v1/threats-data/threats-export",
      "post",
      dataToPost
    );
  }
);

export const updateThreatsApi = createAsyncThunk(
  "threats-data/update-threats",
  (dataToPost) => {
    return Axios(
      "brandfence/api/v1/threats-data/update-threats",
      "post",
      dataToPost
    );
  }
);

export const threatsIntelligenceSlice = createSlice({
  name: "ThreatsIntelligence",
  initialState,
  reducers: {
    changeError(state, action) {
      state.isError = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(threatsApi.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(threatsApi.fulfilled, (state, action) => {
        // console.log("Fulfilled data:", action.payload.data.data);
        state.isLoading = false;
        state.isError = "";
        state.threatsData = action.payload.data.data;
      })
      .addCase(threatsApi.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(selectedThreatsApi.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(selectedThreatsApi.fulfilled, (state, action) => {
        // console.log("Fulfilled data:", action.payload.data.data);
        state.isLoading = false;
        state.isError = "";
        state.selectedThreatsData = action.payload.data.data;
      })
      .addCase(selectedThreatsApi.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(threatsFilterApi.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(threatsFilterApi.fulfilled, (state, action) => {
        // console.log("Fulfilled data:", action.payload.data.data);
        state.isLoading = false;
        state.isError = "";
        state.threatsFilterData = action.payload.data.data;
      })
      .addCase(threatsFilterApi.rejected, (state) => {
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
      })
      .addCase(updateThreatsApi.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateThreatsApi.fulfilled, (state, action) => {
        // console.log("Fulfilled data:", action.payload.data.data);
        state.isLoading = false;
        state.isError = "";
        // state.threatsExportData = action.payload.data.data;
      })
      .addCase(updateThreatsApi.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export const { changeError } = threatsIntelligenceSlice.actions;

export default threatsIntelligenceSlice.reducer;
