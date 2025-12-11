import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Axios from "../../axiosConfig/axiosConfig";

const initialState = {
  isLoading: false,
  isError: "",
  userDetailsData: {},
  registerUserData: {},
  activeLogData: {},
};

export const userDetailsApi = createAsyncThunk(
  "users/user-details",
  (dataToPost) => {
    return Axios("users/user-details", "post", dataToPost);
  }
);

export const editUserApi = createAsyncThunk(
  "users/update-user",
  ({ user_id, ...dataToPost }) => {
    return Axios(`users/update-user/${user_id}`, "put", dataToPost);
  }
);

export const deleteUserApi = createAsyncThunk(
  "users/delete-user",
  ({ user_id, ...dataToPost }) => {
    return Axios(`users/delete-user/${user_id}`, "delete", dataToPost);
  }
);

export const filterUserApi = createAsyncThunk(
  "users/filter-user",
  (dataToPost) => {
    return Axios("users/user-filters", "get", dataToPost);
  }
);

export const registerNewUserApi = createAsyncThunk(
  "users/register",
  (dataToPost) => {
    return Axios("auth/register", "post", dataToPost);
  }
);

export const activityLogApi = createAsyncThunk(
  "users/activity-log",
  async ({ user_id, skip = 0, limit = 20, sort_order = -1 }) => {
    return Axios(`users/activity-log/${user_id}`, "get", {
      params: {
        skip,
        limit,
        sort_order,
      },
    });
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
      })
      .addCase(editUserApi.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(editUserApi.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = "";
      })
      .addCase(editUserApi.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(deleteUserApi.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteUserApi.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = "";
      })
      .addCase(deleteUserApi.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(filterUserApi.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(filterUserApi.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = "";
      })
      .addCase(filterUserApi.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(registerNewUserApi.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(registerNewUserApi.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = "";
      })
      .addCase(registerNewUserApi.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(activityLogApi.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(activityLogApi.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = "";
      })
      .addCase(activityLogApi.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export const { changeError } = userManageSlice.actions;

export default userManageSlice.reducer;
