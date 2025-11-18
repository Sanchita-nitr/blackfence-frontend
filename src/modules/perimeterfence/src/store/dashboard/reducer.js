/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { createSlice } from '@reduxjs/toolkit';
import { tokenStorage, userStorage } from '../../lib/utils/authStorage';

const INITIAL_VENDOR_STAT = {
  isLoading: false,
  data: null,
  error: null,
};

const vendorStatSlice = createSlice({
  name: 'vendorStat',
  initialState: INITIAL_VENDOR_STAT,
  reducers: {
    fetchVendorStat(state) {
      state.isLoading = true;
    },
    fetchVendorStatSuccess(state, action) {
      state.isLoading = false;
      state.data = action.payload;
      state.error = null;
    },
    fetchVendorStatFailure(state, action) {
      state.isLoading = false;
      state.data = null;
      state.error = action.payload;
    },
  },
});

export const {
  fetchVendorStat,
  fetchVendorStatSuccess,
  fetchVendorStatFailure,
} = vendorStatSlice.actions;
export const vendorStatReducer = vendorStatSlice.reducer;

const INITIAL_RISKY_VENDOR_STAT = {
  isLoading: false,
  data: null,
  error: null,
};

const riskyVendorStatSlice = createSlice({
  name: 'RiskyvendorStat',
  initialState: INITIAL_RISKY_VENDOR_STAT,
  reducers: {
    fetchRiskyVendorStat(state) {
      state.isLoading = true;
    },
    fetchRiskyVendorStatSuccess(state, action) {
      state.isLoading = false;
      state.data = action.payload;
      state.error = null;
    },
    fetchRiskyVendorStatFailure(state, action) {
      state.isLoading = false;
      state.data = null;
      state.error = action.payload;
    },
  },
});

export const {
  fetchRiskyVendorStat,
  fetchRiskyVendorStatSuccess,
  fetchRiskyVendorStatFailure,
} = riskyVendorStatSlice.actions;
export const riskyVendorStatReducer = riskyVendorStatSlice.reducer;

const INITIAL_THREAT_DISTRIBUTION_STAT = {
  isLoading: false,
  data: null,
  error: null,
};

const threatDistributionStatSlice = createSlice({
  name: 'ThreatDistributionStat',
  initialState: INITIAL_THREAT_DISTRIBUTION_STAT,
  reducers: {
    fetchThreatDistributionStat(state) {
      state.isLoading = true;
    },
    fetchThreatDistributionStatSuccess(state, action) {
      state.isLoading = false;
      state.data = action.payload;
      state.error = null;
    },
    fetchThreatDistributionStatFailure(state, action) {
      state.isLoading = false;
      state.data = null;
      state.error = action.payload;
    },
  },
});

export const {
  fetchThreatDistributionStat,
  fetchThreatDistributionStatSuccess,
  fetchThreatDistributionStatFailure,
} = threatDistributionStatSlice.actions;
export const threatDistributionStatReducer =
  threatDistributionStatSlice.reducer;

const INITIAL_ATTACK_DISTRIBUTION_STAT = {
  isLoading: false,
  data: null,
  error: null,
};

const attackDistributionStatSlice = createSlice({
  name: 'AttackDistributionStat',
  initialState: INITIAL_ATTACK_DISTRIBUTION_STAT,
  reducers: {
    fetchAttackDistributionStat(state) {
      state.isLoading = true;
    },
    fetchAttackDistributionStatSuccess(state, action) {
      state.isLoading = false;
      state.data = action.payload;
      state.error = null;
    },
    fetchAttackDistributionStatFailure(state, action) {
      state.isLoading = false;
      state.data = null;
      state.error = action.payload;
    },
  },
});

export const {
  fetchAttackDistributionStat,
  fetchAttackDistributionStatSuccess,
  fetchAttackDistributionStatFailure,
} = attackDistributionStatSlice.actions;
export const attackDistributionStatReducer =
  attackDistributionStatSlice.reducer;

const INITIAL_VENDOR_LIST_STAT = {
  isLoading: false,
  data: null,
  error: null,
};

const VendorListStatSlice = createSlice({
  name: 'VendorListStat',
  initialState: INITIAL_VENDOR_LIST_STAT,
  reducers: {
    fetchVendorListStat(state, _action) {
      state.isLoading = true;
    },
    fetchVendorListStatSuccess(state, action) {
      state.isLoading = false;
      state.data = action.payload;
      state.error = null;
    },
    fetchVendorListStatFailure(state, action) {
      state.isLoading = false;
      state.data = null;
      state.error = action.payload;
    },
  },
});

export const {
  fetchVendorListStat,
  fetchVendorListStatSuccess,
  fetchVendorListStatFailure,
} = VendorListStatSlice.actions;
export const VendorListStatReducer = VendorListStatSlice.reducer;

const INITIAL_VENDOR_DETAILS = {
  isLoading: false,
  data: null,
  error: null,
};

const VendorDetailsSlice = createSlice({
  name: 'VendorDetails',
  initialState: INITIAL_VENDOR_DETAILS,
  reducers: {
    fetchVendorDetails(state, _action) {
      state.isLoading = true;
    },
    fetchVendorDetailsSuccess(state, action) {
      state.isLoading = false;
      state.data = action.payload;
      state.error = null;
    },
    fetchVendorDetailsFailure(state, action) {
      state.isLoading = false;
      state.data = null;
      state.error = action.payload;
    },
  },
});

export const {
  fetchVendorDetails,
  fetchVendorDetailsSuccess,
  fetchVendorDetailsFailure,
} = VendorDetailsSlice.actions;
export const VendorDetailsReducer = VendorDetailsSlice.reducer;

const INITIAL_ALL_VENDOR = {
  isLoading: false,
  data: null,
  error: null,
};

const allVendorSlice = createSlice({
  name: 'allVendor',
  initialState: INITIAL_ALL_VENDOR,
  reducers: {
    fetchAllVendor(state, _action) {
      state.isLoading = true;
    },
    fetchAllVendorSuccess(state, action) {
      state.isLoading = false;
      state.data = action.payload;
      state.error = null;
    },
    fetchAllVendorFailure(state, action) {
      state.isLoading = false;
      state.data = null;
      state.error = action.payload;
    },
  },
});

export const { fetchAllVendor, fetchAllVendorSuccess, fetchAllVendorFailure } =
  allVendorSlice.actions;
export const allVendorReducer = allVendorSlice.reducer;

const INITIAL_HEATMAP = {
  isLoading: false,
  data: null,
  error: null,
};

const vendorHeatmapSlice = createSlice({
  name: 'vendorHeatmap',
  initialState: INITIAL_HEATMAP,
  reducers: {
    fetchVendorHeatmap(state, _action) {
      state.isLoading = true;
    },
    fetchVendorHeatmapSuccess(state, action) {
      state.isLoading = false;
      state.data = action.payload;
      state.error = null;
    },
    fetchVendorHeatmapFailure(state, action) {
      state.isLoading = false;
      state.data = null;
      state.error = action.payload;
    },
  },
});

export const {
  fetchVendorHeatmap,
  fetchVendorHeatmapSuccess,
  fetchVendorHeatmapFailure,
} = vendorHeatmapSlice.actions;
export const vendorHeatmapReducer = vendorHeatmapSlice.reducer;

const INITIAL_LOGIN_INFO = {
  isLoading: false,
  data: null,
  error: null,
};

const loginDataSlice = createSlice({
  name: 'loginData',
  initialState: INITIAL_LOGIN_INFO,
  reducers: {
    fetchloginData(state, _action) {
      state.isLoading = true;
      state.error = null;
    },
    fetchloginDataSuccess(state, action) {
      state.isLoading = false;
      state.data = action.payload;
      state.error = null;

      if (action.payload?.accessToken) {
        tokenStorage.setTokens(
          action.payload.accessToken,
          action.payload.refreshToken
        );
      }

      if (action.payload?.user) {
        userStorage.setUser(action.payload.user);
      }
    },
    fetchloginDataFailure(state, action) {
      state.isLoading = false;
      state.data = null;
      state.error = action.payload;
    },
    logout(state) {
      state.isLoading = false;
      state.data = null;
      state.error = null;

      tokenStorage.clearTokens();
      userStorage.clearUser();
    },
  },
});

export const {
  fetchloginData,
  fetchloginDataSuccess,
  fetchloginDataFailure,
  logout,
} = loginDataSlice.actions;
export const loginDataReducer = loginDataSlice.reducer;
