import { configureStore } from "@reduxjs/toolkit";
import OverviewDashboardReducer from "./Brandfence/API/DashboardSlice";
import ThreatsReducer from "./Brandfence/API/ThreatsSlice";
import BreachOverviewDashboardReducer from "./Breachfence/BreachDashboardSlice";

export const Store = configureStore({
  reducer: {
    OverviewDashboard: OverviewDashboardReducer,
    ThreatsIntelligence: ThreatsReducer,
    BreachOverviewDashboard: BreachOverviewDashboardReducer,
  },
  // middleware: (getDefaultMiddleware) =>
  //   getDefaultMiddleware({
  //     serializableCheck: false,
  //   }),
});

export default Store;
