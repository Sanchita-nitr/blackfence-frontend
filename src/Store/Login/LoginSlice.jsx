import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Axios from "../../axiosConfig/axiosConfig";

/* ============================
   LOGIN THUNK
============================ */
export const loginUser = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await Axios("auth/login", "post", { email, password });
      const data = response.data;

      // Save tokens
      localStorage.setItem("authToken", data.access_token);
      localStorage.setItem("isAuthenticated", "true");

      if (data.refresh_token) {
        localStorage.setItem("refreshToken", data.refresh_token);
      }

      // ✅ SAVE USER + MODULES (CRITICAL)
      const userData = {
        user_id: data.user_id,
        role: data.role,
        onboarding: data.onboarding,
        modules: data.modules || [],
      };

      localStorage.setItem("userData", JSON.stringify(userData));

      return {
        access_token: data.access_token,
        refresh_token: data.refresh_token,
        user_id: data.user_id,
        role: data.role,
        onboarding: data.onboarding,
        modules: data.modules || [],
      };
    } catch (error) {
      let message = "Login failed. Please try again.";

      if (error.response?.status === 422 && error.response.data?.detail) {
        const details = error.response.data.detail;
        message = Array.isArray(details) ? details[0]?.msg : details;
      } else if (error.response?.data?.message) {
        message = error.response.data.message;
      } else if (error.response?.data?.error) {
        message = error.response.data.error;
      }

      return rejectWithValue(message);
    }
  }
);

/* ============================
   LOGOUT THUNK
============================ */
export const logoutUser = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      await Axios("auth/logout", "post", {});
      localStorage.clear();
      return { success: true };
    } catch (error) {
      localStorage.clear();
      return rejectWithValue(error.response?.data?.message || "Logout failed");
    }
  }
);

/* ============================
   RESTORE USER FROM STORAGE
============================ */
const getSavedUser = () => {
  try {
    const saved = localStorage.getItem("userData");
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
};

const savedUser = getSavedUser();

/* ============================
   INITIAL STATE (FIXED)
============================ */
const initialState = {
  user: savedUser,
  token: localStorage.getItem("authToken") || null,
  isAuthenticated: localStorage.getItem("isAuthenticated") === "true",
  isLoading: false,
  error: null,

  // RESTORED ON REFRESH
  roles: savedUser?.role || null,
  modulesData: savedUser?.modules || [],
};

/* ============================
   SLICE
============================ */
const loginSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },

    setRememberMe: (_, action) => {
      action.payload
        ? localStorage.setItem("rememberMe", "true")
        : localStorage.removeItem("rememberMe");
    },

    clearAuth: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.roles = null;
      state.modulesData = [];
      state.error = null;
      localStorage.clear();
    },

    updateOnboarding: (state, action) => {
      if (state.user) {
        state.user.onboarding = action.payload.onboarding;
      }
    },
  },

  extraReducers: (builder) => {
    builder
      /* LOGIN */
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.token = action.payload.access_token;

        state.user = {
          user_id: action.payload.user_id,
          role: action.payload.role,
          onboarding: action.payload.onboarding,
        };

        // ✅ SET & PERSIST
        state.roles = action.payload.role;
        state.modulesData = action.payload.modules;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.token = null;
        state.roles = null;
        state.modulesData = [];
        state.error = action.payload || "Login failed";
      })

      /* LOGOUT */
      .addCase(logoutUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.token = null;
        state.roles = null;
        state.modulesData = [];
        state.error = null;
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.token = null;
        state.roles = null;
        state.modulesData = [];
        state.error = action.payload;
      });
  },
});

export const { clearError, setRememberMe, clearAuth, updateOnboarding } =
  loginSlice.actions;

export default loginSlice.reducer;
