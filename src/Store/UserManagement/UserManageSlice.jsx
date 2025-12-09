import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Axios from "../../axiosConfig/axiosConfig";

const initialState = {
  isLoading: false,
  isError: "",
  userDetailsData: {},
};

export const userDetailsApi = createAsyncThunk(
  "users/user-details",
  (dataToPost) => {
    return Axios("users/user-details", "post", dataToPost);
  }
);

export const userManageSlice = createSlice({
  name: "UserManagement",
  initialState,
  reducers: {
    changeError(state, action) {
      state.isError = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(userDetailsApi.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(userDetailsApi.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = "";
        state.userDetailsData = action.payload.data;
      })
      .addCase(userDetailsApi.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export const { changeError } = userManageSlice.actions;

export default userManageSlice.reducer;
