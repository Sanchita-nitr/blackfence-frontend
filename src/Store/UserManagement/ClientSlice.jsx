import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Axios from "../../axiosConfig/axiosConfig";

const initialState = {
  isLoading: false,
  isError: "",
  clientsData: {},
};

export const getClientsApi = createAsyncThunk(
  "client/client-list",
  (dataToPost) => {
    return Axios("clients/list-client", "get", dataToPost);
  }
);

export const clientSlice = createSlice({
  name: "Client",
  initialState,
  reducers: {
    changeError(state, action) {
      state.isError = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getClientsApi.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getClientsApi.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = "";
      })
      .addCase(getClientsApi.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export const { changeError } = clientSlice.actions;

export default clientSlice.reducer;
