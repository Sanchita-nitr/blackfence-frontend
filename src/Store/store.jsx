import { configureStore } from "@reduxjs/toolkit";
import OverviewDashboardReducer from "./Brandfence/API/DashboardSlice";

export const Store = configureStore({
  reducer: {
    OverviewDashboard: OverviewDashboardReducer,
  },
  // middleware: (getDefaultMiddleware) =>
  //   getDefaultMiddleware({
  //     serializableCheck: false,
  //   }),
});

export default Store;
