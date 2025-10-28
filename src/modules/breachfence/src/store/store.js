// src/store/store.js
import { configureStore } from '@reduxjs/toolkit';
import dashboardReducer from './slices/dashboardSlice';
import threatIntelligenceReducer from './slices/threatIntelligenceSlice';

export const store = configureStore({
  reducer: {
    dashboard: dashboardReducer,
    threatIntelligence: threatIntelligenceReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export default store;