import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Axios from "../../axiosConfig/axiosConfig";

// Async thunk for login
export const loginUser = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await Axios(
        "auth/login",
        "post",
        { email, password }
      );

      // Extract only serializable data from response
      const data = response.data;

      // Store token and user data in localStorage
      if (data.token) {
        localStorage.setItem("authToken", data.token);
        localStorage.setItem("isAuthenticated", "true");
      }
      
      if (data.user) {
        localStorage.setItem("userData", JSON.stringify(data.user));
      }

      // Store apiKey if provided (for x-access-token header in other requests)
      if (data.apiKey) {
        localStorage.setItem("apiKey", JSON.stringify(data.apiKey));
      }

      // Return only serializable data (not the entire axios response)
     // In loginUser thunk
return {
  access_token: data.access_token,
  refresh_token: data.refresh_token,
  role: data.role,
  // user: data.user, // if you have user object
};
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || "Login failed";
      return rejectWithValue(errorMessage);
    }
  }
);

// Async thunk for logout
export const logoutUser = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      const response = await Axios(
        "auth/logout",
        "post",
        {}
      );

      // Clear localStorage
      localStorage.removeItem("authToken");
      localStorage.removeItem("isAuthenticated");
      localStorage.removeItem("userData");
      localStorage.removeItem("rememberMe");
      localStorage.removeItem("apiKey");

      // Return only serializable data
      return {
        message: response.data?.message || "Logout successful",
      };
    } catch (error) {
      // Even if API fails, clear local storage
      localStorage.removeItem("authToken");
      localStorage.removeItem("isAuthenticated");
      localStorage.removeItem("userData");
      localStorage.removeItem("rememberMe");
      localStorage.removeItem("apiKey");
      
      const errorMessage = error.response?.data?.message || error.message || "Logout failed";
      return rejectWithValue(errorMessage);
    }
  }
);

// Initial state
const initialState = {
  user: JSON.parse(localStorage.getItem("userData")) || null,
  token: localStorage.getItem("authToken") || null,
  isAuthenticated: localStorage.getItem("isAuthenticated") === "true",
  isLoading: false,
  error: null,
};

// Create slice
const loginSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // Clear error
    clearError: (state) => {
      state.error = null;
    },
    // Set remember me
    setRememberMe: (state, action) => {
      if (action.payload) {
        localStorage.setItem("rememberMe", "true");
      } else {
        localStorage.removeItem("rememberMe");
      }
    },
    // Manual logout (without API call)
    clearAuth: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.error = null;
      localStorage.removeItem("authToken");
      localStorage.removeItem("isAuthenticated");
      localStorage.removeItem("userData");
      localStorage.removeItem("rememberMe");
      localStorage.removeItem("apiKey");
    },
  },
  extraReducers: (builder) => {
    builder
      // Login cases
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      // In your loginSlice.js
.addCase(loginUser.fulfilled, (state, action) => {
  state.isLoading = false;
  state.isAuthenticated = true;           // ← THIS MUST BE TRUE
  state.token = action.payload.access_token;  // or action.payload.token
  state.user = action.payload.user || { role: action.payload.role };
  state.error = null;

  // Also update localStorage (optional, but safe)
  localStorage.setItem("authToken", action.payload.access_token);
  localStorage.setItem("isAuthenticated", "true");
  if (action.payload.refresh_token) {
    localStorage.setItem("refreshToken", action.payload.refresh_token);
  }
})
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.token = null;
        state.error = action.payload || "Login failed";
      })
      // Logout cases
      .addCase(logoutUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.token = null;
        state.error = null;
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.token = null;
        state.error = action.payload || "Logout failed";
      });
  },
});

export const { clearError, setRememberMe, clearAuth } = loginSlice.actions;
export default loginSlice.reducer;