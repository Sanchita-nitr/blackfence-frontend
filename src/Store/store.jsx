import { configureStore } from "@reduxjs/toolkit";
import OverviewDashboardReducer from "./Brandfence/API/DashboardSlice";
import ThreatsReducer from "./Brandfence/API/ThreatsSlice";

export const Store = configureStore({
  reducer: {
    OverviewDashboard: OverviewDashboardReducer,
    ThreatsIntelligence: ThreatsReducer,
  },
  // middleware: (getDefaultMiddleware) =>
  //   getDefaultMiddleware({
  //     serializableCheck: false,
  //   }),
});

export default Store;
