import { combineReducers } from '@reduxjs/toolkit';
import { persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import {
  allVendorReducer,
  attackDistributionStatReducer,
  loginDataReducer,
  riskyVendorStatReducer,
  threatDistributionStatReducer,
  VendorDetailsReducer,
  vendorHeatmapReducer,
  VendorListStatReducer,
  vendorStatReducer,
} from './dashboard/reducer';
import {
  reportGenerateReducer,
  reportDownloadReducer,
  reportHistoryReducer,
} from './report/reducer';

const persistConfig = {
  key: 'root',
  storage: storage,
  whitelist: [],
};

const rootReducer = combineReducers({
  vendorStat: vendorStatReducer,
  riskyVendorStat: riskyVendorStatReducer,
  threatDistributionStat: threatDistributionStatReducer,
  attackDistributionStat: attackDistributionStatReducer,
  vendorListStat: VendorListStatReducer,
  VendorDetails: VendorDetailsReducer,
  allVendors: allVendorReducer,
  vendorHeatmap: vendorHeatmapReducer,
  loginData: loginDataReducer,
  reportGenerate: reportGenerateReducer,
  reportDownload: reportDownloadReducer,
  reportHistory: reportHistoryReducer,
});

export const persistedReducer = persistReducer(persistConfig, rootReducer);
